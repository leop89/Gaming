// The automatic player: start-up, the menu drill, and the report.
#include "BWBot.h"
#include "Birdwatch.h"
#include "BWGameMode.h"
#include "BWController.h"
#include "BWMenu.h"
#include "BWPlayer.h"
#include "BWWorld.h"
#include "BWBird.h"
#include "BWCryptid.h"
#include "BWItems.h"
#include "BWAudio.h"
#include "BWSave.h"
#include "EngineUtils.h"
#include "Misc/FileHelper.h"
#include "Misc/Paths.h"

static bool Flag(const TCHAR* N) { return FParse::Param(FCommandLine::Get(), N); }

bool ABWBot::Wanted()
{
	int32 N = 0;
	return FParse::Value(FCommandLine::Get(), TEXT("BWBot="), N) || Flag(TEXT("BWShots")) || Flag(TEXT("BWPerf"));
}

ABWBot::ABWBot()
{
	PrimaryActorTick.bCanEverTick = true;
	PrimaryActorTick.bTickEvenWhenPaused = true;
	PrimaryActorTick.TickGroup = TG_PrePhysics;
	RootComponent = CreateDefaultSubobject<USceneComponent>(TEXT("Root"));
}

void ABWBot::BeginPlay()
{
	Super::BeginPlay();
	FParse::Value(FCommandLine::Get(), TEXT("BWBot="), Games);
	bShots = Flag(TEXT("BWShots"));
	bPerf = Flag(TEXT("BWPerf"));
	if (!FParse::Value(FCommandLine::Get(), TEXT("BWOut="), OutDir)) OutDir = FPaths::ProjectSavedDir();
	FPaths::NormalizeDirectoryName(OutDir);
	FMath::RandInit(7);
	GM = ABWGameMode::Get(this);
	W = ABWWorld::Get(this);
	C = Cast<ABWController>(GetWorld()->GetFirstPlayerController());
	if (C) C->bBot = true;
}

void ABWBot::Tick(float Dt)
{
	Super::Tick(Dt);
	if (!GM || !C) return;
	P = ABWPlayer::Get(this);
	Realt += FApp::GetDeltaTime();
	if (Realt < 1.f) return;
	if (bShots)
		Shots(Dt);
	else if (bPerf)
		Perf(Dt);
	else
		Play(Dt);
}

// ---------------------------------------------------------------- menus: press everything, twice, quickly, and in silly orders
int32 ABWBot::DrillMenus()
{
	int32 Bad = 0;
	if (!C->Menu) return 0;
	const EBWPage Pages[] = {EBWPage::Title, EBWPage::Main,    EBWPage::Difficulty, EBWPage::Settings, EBWPage::Controls,
	                         EBWPage::Notes, EBWPage::Credits, EBWPage::Pause,      EBWPage::End};
	for (EBWPage Pg : Pages)
	{
		C->Open(Pg);
		const int32 N = C->Menu->Rows.Num();
		if (N == 0)
		{
			++Bad;
			Notes += FString::Printf(TEXT("page %d has no buttons; "), (int32)Pg);
		}
		for (int32 i = 0; i < N; ++i)
		{
			C->Open(Pg);
			if (!C->Menu->Rows.IsValidIndex(i)) continue;
			const FString L = C->Menu->Rows[i].Label;
			if (C->Menu->Rows[i].Step)
			{
				const FString A = C->Menu->Rows[i].Value();
				C->Menu->Step(i, 1);
				const FString B = C->Menu->Rows[i].Value();
				C->Menu->Step(i, -1);
				if (A == B)
				{
					C->Menu->Step(i, -1);
					if (C->Menu->Rows[i].Value() == A)
					{
						++Bad;
						Notes += L + TEXT(" does not change; ");
					}
				}
			}
			else if (!C->Menu->Rows[i].Press)
			{
				++Bad;
				Notes += L + TEXT(" does nothing; ");
			}
			else
			{
				C->Menu->Press(i);
				C->Menu->Press(i);
			}
		}
	}
	return Bad;
}

void ABWBot::DrillWildly()
{
	// a fast, careless player: 600 random presses, eight a frame. Quitting itself is left out.
	for (int32 k = 0; k < 8; ++k)
	{
		if (C->Page() == EBWPage::None) C->Open(FMath::RandBool() ? EBWPage::Pause : EBWPage::Main);
		if (C->Page() == EBWPage::Confirm && C->YesText == TEXT("Quit"))
		{
			C->Back();
			continue;
		}
		switch (FMath::RandRange(0, 3))
		{
		case 0: C->Menu->Move(FMath::RandBool() ? 1 : -1); break;
		case 1: C->Menu->Step(C->Menu->Sel, FMath::RandBool() ? 1 : -1); break;
		case 2: C->Back(); break;
		default: C->Menu->Press(C->Menu->Sel);
		}
	}
	if (++Wild < 75) return;
	FBWStore::ResetSettings();
	GM->ToMenu();
	C->Open(EBWPage::Main);
	if (C->Page() != EBWPage::Main)
	{
		++MenuProblems;
		Notes += TEXT("cannot reach main menu; ");
	}
	StartGame();
}

// ---------------------------------------------------------------- games
void ABWBot::StartGame()
{
	GameTime = Still = Unstick = 0;
	LastPhase = EBWPhase::Lost;
	Deaths = 0;
	HurtSum = 0.f;
	ReadIt.Reset();
	LastHealth = 100.f;
	Skill = FMath::FRandRange(.45f, 1.f);
	C->Open(EBWPage::None);
	GM->NewGame(Done % 3);
	LastPos = FVector::ZeroVector;
}

void ABWBot::Report(const TCHAR* Res)
{
	const bool bWon = FCString::Strcmp(Res, TEXT("escaped")) == 0;
	if (bWon)
		++Wins;
	else if (FCString::Strcmp(Res, TEXT("gave up after 6 deaths")) == 0)
		++Falls;
	else
		++Fails;
	++Done;
	for (const auto& S : GM->Seen) Seen.FindOrAdd(S.Key) += S.Value;
	GM->Seen.Reset();
	Rows.Add(FString::Printf(
	    TEXT("%3d  %-6s  %-24s  %5.0f s  deaths %d  score %5d  species %d  cryptids %d  driven off %2d  hurt %4.0f  phase %d"),
	    Done,
	    Done % 3 == 1   ? TEXT("easy")
		: Done % 3 == 2 ? TEXT("normal")
		                : TEXT("hard"),
	    Res, GameTime, Deaths, GM->FinalScore, GM->Run.Species.Num(), GM->Run.Cryptids.Num(), GM->Run.DrivenOff, HurtSum,
	    (int32)GM->Phase()));
	FString T = FString::Printf(
	    TEXT("Games %d of %d\nEscaped %d\nGave up after 6 deaths %d\nFailed to finish %d\nMenu problems %d  %s\nCryptids that "
		     "had to free themselves %d\nFastest creature move %.0f cm/s\nSounds missing %d\nItems picked up %d kinds\n"),
	    Done, Games, Wins, Falls, Fails, MenuProblems, *Notes, StuckTotal, WorstStep,
	    UBWAudio::Get(this) ? UBWAudio::Get(this)->Missing.Num() : 0, ItemsUsed.Num());
	for (const auto& S : Seen) T += FString::Printf(TEXT("Seen: %s x%d\n"), *S.Key, S.Value);
	static const TCHAR* PN[] = {TEXT("FirstLight"), TEXT("Field"),    TEXT("Storm"),  TEXT("Omen"),   TEXT("Hide"),
	                            TEXT("ToCabin"),    TEXT("Cabin"),    TEXT("ToMast"), TEXT("Mast"),   TEXT("Camp"),
	                            TEXT("WalkBack"),   TEXT("Ambush"),   TEXT("ToPond"), TEXT("ToTape"), TEXT("Return"),
	                            TEXT("Siege"),      TEXT("Daybreak"), TEXT("Escape")};
	for (int32 i = 0; i < UE_ARRAY_COUNT(PN); ++i)
		if (PhaseTimes[i].Num())
		{
			float S = 0;
			for (float X : PhaseTimes[i]) S += X;
			T += FString::Printf(TEXT("Phase %-10s average %4.0f s   deaths here %d\n"), PN[i], S / PhaseTimes[i].Num(),
			                     DiedIn[i]);
		}
	T += TEXT("\n") + FString::Join(Rows, TEXT("\n")) + (Done >= Games ? TEXT("\nDONE\n") : TEXT("\n"));
	FFileHelper::SaveStringToFile(T, *(OutDir / TEXT("bots.txt")));
	if (Done < Games)
	{
		StartGame();
		return;
	}
	FBWStore::WipeTests();
	FPlatformMisc::RequestExit(false);
}
