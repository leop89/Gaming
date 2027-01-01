#include "BWSave.h"
#include "BWStream.h"
#include "Kismet/GameplayStatics.h"
#include "GameFramework/GameUserSettings.h"
#include "HAL/IConsoleManager.h"
#include "Engine/Engine.h"
#include "Misc/Paths.h"
#include "HAL/FileManager.h"

bool FBWStore::bTestSlots = false;
static TStrongObjectPtr<UBWSettings> GSettings;
static TStrongObjectPtr<UBWRecords> GRecords;
static TStrongObjectPtr<UBWCheckpoint> GCheckpoint;

// checks, and a friend playing over the stream, keep their own saves
static const TCHAR* Whose() { return FBWStore::bTestSlots ? TEXT("Test_") : FBWStream::Guest() ? TEXT("Guest_") : TEXT(""); }

static FString Slot(const TCHAR* Name) { return FString(Whose()) + Name; }

template <class T> static T& Get(TStrongObjectPtr<T>& Ptr, const TCHAR* Name)
{
	if (!Ptr.IsValid())
	{
		T* Loaded = UGameplayStatics::DoesSaveGameExist(Slot(Name), 0)
		                ? Cast<T>(UGameplayStatics::LoadGameFromSlot(Slot(Name), 0))
		                : nullptr;
		Ptr.Reset(Loaded ? Loaded : NewObject<T>());
	}
	return *Ptr;
}

UBWSettings& FBWStore::Settings()
{
	const bool bNew = !GSettings.IsValid();
	UBWSettings& S = Get(GSettings, TEXT("Settings"));
	if (bNew && FBWStream::Guest()) // quick and steady matters most over the internet
	{
		if (!UGameplayStatics::DoesSaveGameExist(Slot(TEXT("Settings")), 0)) S.Quality = 1;
		S.VSync = 0;
		S.FrameCap = 1;
	}
	return S;
}

UBWRecords& FBWStore::Records() { return Get(GRecords, TEXT("Records")); }

UBWCheckpoint& FBWStore::Checkpoint() { return Get(GCheckpoint, TEXT("Checkpoint")); }

void FBWStore::SaveSettings() { UGameplayStatics::SaveGameToSlot(&Settings(), Slot(TEXT("Settings")), 0); }

void FBWStore::SaveRecords() { UGameplayStatics::SaveGameToSlot(&Records(), Slot(TEXT("Records")), 0); }

void FBWStore::SaveCheckpoint() { UGameplayStatics::SaveGameToSlot(&Checkpoint(), Slot(TEXT("Checkpoint")), 0); }

void FBWStore::ResetSettings()
{
	const TArray<FName> Keys = Settings().Keys; // keys have their own page and their own reset
	GSettings.Reset(NewObject<UBWSettings>());
	Settings().Keys = Keys;
	SaveSettings();
}

void FBWStore::ClearCheckpoint()
{
	GCheckpoint.Reset(NewObject<UBWCheckpoint>());
	SaveCheckpoint();
}

FString FBWStore::PhotoFile(const FString& Name)
{ return FPaths::ProjectSavedDir() / (FString(Whose()) + TEXT("Album")) / Name.Replace(TEXT(" "), TEXT("_")) + TEXT(".jpg"); }

void FBWStore::WipeTests()
{
	if (!bTestSlots) return;
	for (const TCHAR* N : {TEXT("Test_Settings"), TEXT("Test_Records"), TEXT("Test_Checkpoint")})
		if (UGameplayStatics::DoesSaveGameExist(N, 0)) UGameplayStatics::DeleteGameInSlot(N, 0);
	IFileManager::Get().DeleteDirectory(*(FPaths::ProjectSavedDir() / TEXT("Test_Album")), false, true);
	Forget();
}

void FBWStore::Forget()
{
	GSettings.Reset();
	GRecords.Reset();
	GCheckpoint.Reset();
}

static void CVar(const TCHAR* Name, float V)
{
	if (IConsoleVariable* C = IConsoleManager::Get().FindConsoleVariable(Name)) C->Set(V, ECVF_SetByGameOverride);
}

void FBWStore::Apply(UWorld* World)
{
	UGameUserSettings* G = GEngine ? GEngine->GetGameUserSettings() : nullptr;
	if (!G) return;
	const UBWSettings& S = Settings();
	const int32 Q = FMath::Clamp(S.Quality, 0, 3);
	// each of these is slow or makes the picture blink, so only touch what has really changed
	static int32 LastQ = -1, LastCap = -1, LastFull = -1, LastSync = -1;
	const bool bWindow = !FParse::Param(FCommandLine::Get(), TEXT("windowed")) && !GIsEditor;
	const int32 Full = S.Fullscreen ? 1 : 0;
	const bool bQ = Q != LastQ, bCap = S.FrameCap != LastCap, bFull = bWindow && Full != LastFull;
	const int32 Sync = S.VSync && !bTestSlots ? 1 : 0; // speed is measured without waiting for the screen
	const bool bSync = Sync != LastSync;
	LastSync = Sync;
	LastQ = Q;
	LastCap = S.FrameCap;
	LastFull = Full;
	static const float Caps[] = {0.f, 60.f, 30.f, 120.f};
	if (bCap) G->SetFrameRateLimit(Caps[FMath::Clamp(S.FrameCap, 0, 3)]);
	if (bFull)
	{
		G->SetFullscreenMode(S.Fullscreen ? EWindowMode::WindowedFullscreen : EWindowMode::Windowed);
		G->SetScreenResolution(S.Fullscreen ? G->GetDesktopResolution() : FIntPoint(1600, 900));
		G->ApplyResolutionSettings(false);
	}
	if (bSync) G->SetVSyncEnabled(Sync != 0);
	if (bQ)
	{
		// Low keeps cheap shadows and Medium keeps bounced light: the wood falls apart without them
		static const int32 Level[] = {1, 2, 2, 3};
		G->SetOverallScalabilityLevel(Level[Q]);
		if (Q == 1)
		{
			G->SetShadowQuality(1);
			G->SetPostProcessingQuality(1);
			G->SetFoliageQuality(1);
		}
		if (Q == 0) G->SetFoliageQuality(0);
	}
	if (bQ || bCap || bFull || bSync) G->ApplyNonResolutionSettings();
	if (!bQ) return;
	// render scale and the few heavy features that decide the frame rate in a forest
	static const float Scale[] = {55.f, 60.f, 62.f, 75.f};
	CVar(TEXT("r.ScreenPercentage"), Scale[Q]);
	static const float Fog[] = {24.f, 16.f, 12.f, 8.f};
	CVar(TEXT("r.VolumetricFog.GridPixelSize"), Fog[Q]);
	CVar(TEXT("r.Shadow.Virtual.ResolutionLodBiasDirectional"), Q == 3 ? -.5f : Q == 2 ? 0.f : Q == 1 ? .7f : 1.4f);
	CVar(TEXT("r.MotionBlurQuality"), 0.f);
	CVar(TEXT("r.TSR.History.ScreenPercentage"), Q >= 2 ? 200.f : 100.f); // keeps thin blades sharp while you move
}
