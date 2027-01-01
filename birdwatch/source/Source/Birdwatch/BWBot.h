#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "BWTypes.h"
#include "BWBot.generated.h"

/** The automatic player. -BWBot=100 plays whole games and reports; -BWShots photographs every screen; -BWPerf times a busy fight.
 */
UCLASS() class ABWBot : public AActor
{
	GENERATED_BODY()
public:
	ABWBot();
	static bool Wanted();
	virtual void BeginPlay() override;
	virtual void Tick(float Dt) override;

private:
	// playing (BWBot.cpp)
	void Play(float Dt);
	void StartGame();
	void Report(const TCHAR* Result);
	bool Fight(float Dt);
	void GoTo(const FVector& Goal, float Near, bool bRun);
	void Enter(const TCHAR* Place, const FVector& Inside);
	bool UseThing(EBWItem I);
	void LookAt(const FVector& At, float Rate = 12.f);
	int32 DrillMenus();
	void DrillWildly();
	int32 Wild = -1;
	float HurtSum = 0, LastHealth = 100;
	void PlayPhase(EBWPhase Ph, float Dt);
	void PlayBirds(float Dt);
	void LeaveHide();
	bool LeaveCabin();
	/** the part of the loop this chapter happens on, so both ends of the trail are never confused */
	FVector2f Range() const;
	void Fetch(EBWItem I);
	bool GrabSupplies();
	void Ahead();
	// pictures and timing (BWBotShots.cpp)
	void Shots(float Dt);
	void Perf(float Dt);
	void BuildShots();
	void Snap(const FString& Name, bool bUI);
	void Captured(int32 W, int32 H, const TArray<FColor>& Px);
	FString Pending;

	struct FShot
	{
		FString Name;
		TFunction<void()> Set;
		float Wait = 2.f;
		bool bUI = false;
		TFunction<void(float)> Each;
	};

	TArray<FShot> List;
	int32 At = -1;
	bool ShotFired = false;
	float Clock = 0;
	bool bTaken = false;
	void Cam(const FVector& From, const FVector& To, float Fov = 60.f);

	int32 Games = 0, Done = 0, Wins = 0, Falls = 0, Fails = 0, StuckTotal = 0, MenuProblems = 0, Deaths = 0;
	float GameTime = 0, Still = 0, Strafe = 1, StrafeAt = 0, PhaseStart = 0, WorstStep = 0, Skill = 1, FirePause = 0,
	      GunMood = 0.f, Realt = 0, Unstick = 0, Aimed = 0;
	EBWPhase LastPhase = EBWPhase::Lost;
	FVector LastPos = FVector::ZeroVector;
	TArray<FString> Rows;
	TMap<FString, int32> Seen;
	int32 DiedIn[(int32)EBWPhase::Lost + 1] = {};
	TArray<float> PhaseTimes[(int32)EBWPhase::Lost + 1];
	TArray<float> Frames;
	FString OutDir, Notes;
	TSet<int32> ItemsUsed, ReadIt;
	bool bShots = false, bPerf = false;
	UPROPERTY()
	TObjectPtr<class ABWGameMode> GM;
	UPROPERTY()
	TObjectPtr<class ABWPlayer> P;
	UPROPERTY()
	TObjectPtr<class ABWWorld> W;
	UPROPERTY()
	TObjectPtr<class ABWController> C;
	UPROPERTY()
	TObjectPtr<class ACameraActor> Rig;
};
