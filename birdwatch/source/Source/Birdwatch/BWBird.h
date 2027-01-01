#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "BWTypes.h"
#include "BWBird.generated.h"

/** A living bird: sings, looks about, hops round, flies off if startled and comes back to its perch. It can never be harmed. */
UCLASS() class ABWBird : public AActor
{
	GENERATED_BODY()
public:
	ABWBird();
	void Setup(const FString& InSpecies, const FVector& Perch, float Yaw, EBWOn InOn = EBWOn::Perch);
	virtual void Tick(float Dt) override;
	void Startle(const FVector& From);

	void Vanish()
	{
		bLeaving = true;
		if (State == 6) State = 0;
		Startle(GetActorLocation() + FMath::VRand() * 100.f);
	}

	/** come down and eat, if it can be tempted */
	bool Lure(const FVector& Bait);
	EBWDoing Doing() const;

	bool Perched() const { return State == 0 || State == 5; }

	FVector Centre() const
	{
		return GetActorLocation() + FVector(0, 0,
		                                    On == EBWOn::Shallows ? Size * .60f
		                                    : On == EBWOn::Water  ? Size * .16f
		                                                          : Size * .28f);
	}

	static TArray<FString> All();
	static FString Nice(const FString& Key);
	static float LengthCm(const FString& Key);
	FString Species;
	float Size = 20.f;
	UPROPERTY()
	TObjectPtr<class UBWPoseMesh> Body;

private:
	void Pose(float Dt);
	void Song(float Dt);
	void Hawk(float Dt); // swallows, after flies
	EBWOn On = EBWOn::Perch;
	int32 State = 0; // 0 perched, 1 leaving, 2 waiting out of sight, 3 returning, 4 flying to seed, 5 eating it, 6 on the wing
	bool bLeaving = false, bGround = false;
	float Time = 0, SongAt = 0, Life = 0, HeadYaw = 0, HeadGoal = 0, HeadAt = 0, Turn = 0, TurnGoal = 0, Fold = 1, Flap = 0,
	      Hop = 0, SongT = 0, Seed = 0;
	FVector Home, From, To, Mid;
	float Late = 0, Bank = 0, Glide = 0, HomeYaw = 0, Stretch = 0, StretchAt = 0, StretchT = 0, Pecks = 0, Peck = 0;
	FVector Den; // a ground bird potters about near here
	int32 bBody = -1, bHead = -1, bTail = -1, bLegs = -1, Skip = 0, bW1[2], bW2[2], bFold[2];
};
