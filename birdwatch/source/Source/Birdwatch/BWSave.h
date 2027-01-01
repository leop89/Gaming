#pragma once
#include "CoreMinimal.h"
#include "GameFramework/SaveGame.h"
#include "BWTypes.h"
#include "BWSave.generated.h"

UCLASS() class UBWSettings : public USaveGame
{
	GENERATED_BODY()
public:
	UPROPERTY()
	int32 Difficulty = 0; // 0 easy, 1 normal, 2 hard
	UPROPERTY()
	int32 Quality = 2; // 0 low .. 3 ultra
	UPROPERTY()
	int32 FrameCap = 1; // 0 none, 1 = 60, 2 = 30, 3 = 120
	UPROPERTY()
	int32 Fullscreen = 1; // 0 window, 1 borderless
	UPROPERTY()
	int32 VSync = 1;
	UPROPERTY()
	TArray<FName> Keys; // the player's own keys, in the order of EBWAct; empty means the defaults
	UPROPERTY()
	float Fov = 82.f;
	UPROPERTY()
	float LookSpeed = 1.f;
	UPROPERTY()
	bool bInvert = false;
	UPROPERTY()
	float Volume = .8f;
	UPROPERTY()
	float Music = .7f;
	UPROPERTY()
	float Brightness = .5f;
	UPROPERTY()
	bool bShake = true;
	UPROPERTY()
	bool bSubtitles = true;
};

UCLASS() class UBWRecords : public USaveGame
{
	GENERATED_BODY()
public:
	UPROPERTY()
	int32 BestScore = 0;
	UPROPERTY()
	float BestTime = 0.f; // fastest escape in seconds, 0 = none
	UPROPERTY()
	int32 Escapes = 0;
	UPROPERTY()
	TArray<FString> Seen; // everything ever photographed
	UPROPERTY()
	TMap<FString, int32> BestPhoto; // what the kept picture of each subject was worth
};

UCLASS() class UBWCheckpoint : public USaveGame
{
	GENERATED_BODY()
public:
	UPROPERTY()
	bool bValid = false;
	UPROPERTY()
	EBWPhase Phase = EBWPhase::FirstLight;
	UPROPERTY()
	FVector Location = FVector::ZeroVector;
	UPROPERTY()
	float Yaw = 0.f;
	UPROPERTY()
	int32 Difficulty = 0;
	UPROPERTY()
	FBWCarry Carry;
	UPROPERTY()
	FBWRun Run;
};

/** Loads once, keeps in memory, writes when told. Test runs use their own slots so they never touch the player's records. */
class FBWStore
{
public:
	static UBWSettings& Settings();
	static UBWRecords& Records();
	static UBWCheckpoint& Checkpoint();
	static void SaveSettings();
	static void SaveRecords();
	static void SaveCheckpoint();
	static void ResetSettings();
	static void ClearCheckpoint();
	static void Forget();             // drop the in-memory copies (used by the checks)
	static void Apply(UWorld* World); // push graphics settings to the engine
	/** where the best picture of a subject is kept */
	static FString PhotoFile(const FString& Name);
	/** removes the scores, settings and pictures left by automatic runs; never touches the player's own */
	static void WipeTests();
	static bool bTestSlots;
};
