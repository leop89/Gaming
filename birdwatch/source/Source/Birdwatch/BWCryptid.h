#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "BWTypes.h"
#include "BWCryptid.generated.h"

class UBWPoseMesh;

UENUM() enum class EBWMood : uint8
{
	Watch,
	Stalk,
	Charge,
	Windup,
	Throw,
	Strike,
	Recover,
	Stunned,
	Flee,
	Dead,
	Gone
};

/** A hunting cryptid. It moves on the height map, steers round trees and other cryptids, and is posed by code so feet never
 * slide. */
UCLASS() class ABWCryptid : public AActor
{
	GENERATED_BODY()
public:
	ABWCryptid();
	void Setup(EBWKind InKind, int32 Difficulty);
	virtual void Tick(float Dt) override;

	/** birdsong: whatever it was doing, it stops */
	void Reel(const FVector& From, float Seconds);
	/** returns true if this blow drove it off */
	bool Hit(EBWHit How, float Nerve, const FVector& From, const FVector& At = FVector::ZeroVector);
	void Scare(const FVector& From, float Seconds);

	void Leave()
	{
		if (IsActive()) SetMood(EBWMood::Flee);
	}

	void StandAndStare() { bStatue = true; }

	void Cooldown0() { Cooldown = 60.f; } // for pictures: it only looks

	bool IsActive() const { return Mood != EBWMood::Flee && Mood != EBWMood::Dead && Mood != EBWMood::Gone; }

	bool IsAttacking() const
	{ return Mood == EBWMood::Charge || Mood == EBWMood::Windup || Mood == EBWMood::Strike || Mood == EBWMood::Throw; }

	bool OnAllFours() const { return Gallop > .5f; }

	/** for pictures: hold one moment of one action */
	void Hold(EBWMood M, float At, int32 InBlow = 0)
	{
		SetMood(M);
		MoodTime = At;
		Blow = InBlow;
		ChaseLeft = 9.f;
	}

	FVector Chest() const;
	float BodyHeight() const;

	float Radius() const { return Rad; }

	EBWKind Kind = EBWKind::Crawler;
	EBWMood Mood = EBWMood::Stalk;
	float Nerve = 100.f, MaxNerve = 100.f;
	bool bStatue = false;
	bool bStalker = false; // follows from tree to tree and only then comes for you
	bool bShy = false;     // by daylight it only ever watches

	bool IsDead() const { return Mood == EBWMood::Dead; }

	bool Creeping() const { return bStalker && (Mood == EBWMood::Stalk || Mood == EBWMood::Watch); }

	FVector HeadAt() const;
	bool bPhotographed = false;
	int32 Stuck = 0;     // times it had to free itself; watched by the automatic player
	float MaxStep = 0.f; // largest single-frame move, watched for snapping

	UPROPERTY()
	TObjectPtr<UBWPoseMesh> Body;

private:
	void SetMood(EBWMood M);

	/** what it knows about the walker this frame */
	struct FSense
	{
		FVector Dir;
		float Dist;
		bool bPreySafe;
	};

	void Think(float Dt);
	void ThinkCharge(float Dt, const FSense& S);
	void ThinkStrike(float Dt, const FSense& S);
	void ThinkFlee(float Dt, const FSense& S);
	void ThinkThrow(float Dt, const FSense& S);
	void FlyRock(float Dt);
	void Face(float Dt, float HeadYaw, float HeadPitch);
	FVector FootAt(int32 End, float Phase, float Stride, float Lift, const FVector& Extra) const;
	void ThinkCreep(float Dt, const FSense& S);
	bool Relocate();
	void Sign(float Dist);
	void ThinkDead(float Dt);
	void Die(const FVector& From, const FVector& At);
	bool Watched(float Dt, const FSense& S);
	void PoseDead(float Dt);
	FVector Steer(const FVector& Me, const FVector& Want) const;
	FVector Crowd(const FVector& Me) const;
	void Move(float Dt, const FVector& Want, float Speed, float TurnRate);
	void Strike();
	void Voice(const TCHAR* What, float Vol = 1.f);
	float T(const TCHAR* Name) const;
	float TD(const TCHAR* Name) const;
	FVector StalkSpot();
	// posing, one per body plan (BWCryptidAnim.cpp)
	void Pose(float Dt);
	void PoseCrawler(float Dt);
	void PoseNightcrawler(float Dt);
	void PoseSasquatch(float Dt);
	void PoseMothman(float Dt);
	void PoseWendigo(float Dt);
	void Foot(int32 Up, int32 Low, int32 End, float Phase, float Stride, float Lift, const FVector& Pole,
	          const FVector& Extra = FVector::ZeroVector);
	void Steps();

	struct FBones
	{
		int32 Pelvis, Spine1, Spine2, Neck, Head, Jaw, Arm1[2], Arm2[2], Arm3[2], Leg1[2], Leg2[2], Leg3[2], Wing1[2], Wing2[2],
		    FingA[2], FingB[2], Eye[2], Lid, Brow, Lip;
	} B;

	int32 Diff = 0;
	float Rad = 50.f, MoodTime = 0.f, Cooldown = 0.f, Gait = 0.f, LastGait = 0.f, Speed = 0.f, Life = 0.f, VoiceAt = 0.f,
	      StuckTime = 0.f, FadeAway = 0.f, SideSign = 1.f, Fly = 0.f, FlyGoal = 0.f, StunLen = 0.f;
	float Dazzled = 0.f, Flinch = 0.f, LookYaw = 0.f, LookPitch = 0.f, Blend = 0.f, Attack = 0.f, Flap = 0.f, Bank = 0.f,
	      Shock = 0.f;
	bool bStruck = false;
	// the big one
	float Gallop = 0.f, Snarl = 0.f, Fist = 0.f, BlinkAt = 2.f, BlinkT = 1.f, EyeYaw = 0.f, EyePitch = 0.f, RockAt = 6.f,
	      BreathAt = 1.f, Lookout = 0.f;
	int32 Blow = 0, Beats = 0;
	bool bRockUp = false, bRockFlies = false;
	float RockT = 0.f, RockLen = 1.f;
	FVector RockFrom = FVector::ZeroVector, RockTo = FVector::ZeroVector;
	UPROPERTY()
	TObjectPtr<class UStaticMeshComponent> Rock;
	// creeping
	float Keep = 2400.f, SeenFor = 0.f, HiddenFor = 0.f, GlanceAt = 0.f, Crouch = 0.f, Peek = 0.f, ChaseLeft = 0.f;
	float Stared = 0.f; // how long you have held it with your eyes
	float SlipFor = 0.f, BehindFor = 0.f, SignAt = 5.f, RestlessAt = 16.f;
	int32 Visits = 0; // times he has been and gone since he last attacked
	bool bWatched = false, bAtTree = false, bSlip = false;
	// dying
	FVector FallDir = FVector::ForwardVector;
	float Sag = 0.f, Loll = 0.f, Drop = 0.f;
	bool bBack = false, bDown = false, bPooled = false;
	FVector Vel = FVector::ZeroVector, Spot = FVector::ZeroVector, ScareFrom = FVector::ZeroVector,
	        ChargeDir = FVector::ForwardVector, LastGood = FVector::ZeroVector;
	UPROPERTY()
	TObjectPtr<class ABWPlayer> Prey;
	UPROPERTY()
	TObjectPtr<class ABWWorld> World;
};
