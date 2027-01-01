#include "BWCryptid.h"
#include "Birdwatch.h"
#include "BWPoseMesh.h"
#include "BWWorld.h"
#include "BWPlayer.h"
#include "BWAudio.h"
#include "BWFx.h"
#include "BWGameMode.h"
#include "BWTuning.h"
#include "EngineUtils.h"

ABWCryptid::ABWCryptid()
{
	PrimaryActorTick.bCanEverTick = true;
	RootComponent = CreateDefaultSubobject<USceneComponent>(TEXT("Root"));
	Body = CreateDefaultSubobject<UBWPoseMesh>(TEXT("Body"));
	Body->SetupAttachment(RootComponent);
}

float ABWCryptid::T(const TCHAR* N) const { return BWT::F(*FString::Printf(TEXT("%s.%s"), BW::KindKey(Kind), N)); }

float ABWCryptid::TD(const TCHAR* N) const { return BWT::D(*FString::Printf(TEXT("%s.%s"), BW::KindKey(Kind), N), Diff); }

float ABWCryptid::BodyHeight() const
{
	static const float Ht[] = {95.f, 182.f, 210.f, 284.f, 252.f};
	return Ht[(int32)Kind];
}

FVector ABWCryptid::Chest() const { return GetActorLocation() + FVector(0, 0, BodyHeight() * .68f); }

void ABWCryptid::Voice(const TCHAR* What, float Vol)
{
	if (UBWAudio* A = UBWAudio::Get(this))
		A->PlayAt(*FString::Printf(TEXT("%s_%s"), BW::KindSound(Kind), What), Chest(), Vol, FMath::FRandRange(.94f, 1.06f),
		          Kind == EBWKind::Nightcrawler ? 3000.f : 5000.f);
}

void ABWCryptid::Setup(EBWKind K, int32 D)
{
	Kind = K;
	Diff = D;
	Rad = T(TEXT("Radius"));
	MaxNerve = Nerve = TD(TEXT("Nerve"));
	SideSign = FMath::RandBool() ? 1.f : -1.f;
	Cooldown = FMath::FRandRange(1.f, 2.5f);
	VoiceAt = FMath::FRandRange(1.f, 4.f);
	World = ABWWorld::Get(this);
	Prey = ABWPlayer::Get(this);
	LastGood = GetActorLocation();
	Fly = FlyGoal = Kind == EBWKind::Mothman ? 900.f : 0.f;
	if (!Body->Use(FString(TEXT("SK_")) + BW::KindKey(K))) return;
	auto Two = [&](int32* Out, const TCHAR* N)
	{
		Out[0] = Body->Bone(*(FString(N) + TEXT("L")));
		Out[1] = Body->Bone(*(FString(N) + TEXT("R")));
	};
	B.Pelvis = Body->Bone(TEXT("pelvis"));
	B.Spine1 = Body->Bone(TEXT("spine1"));
	B.Head = Body->Bone(TEXT("head"));
	Two(B.Leg1, TEXT("leg1"));
	Two(B.Leg2, TEXT("leg2"));
	Two(B.Leg3, TEXT("leg3"));
	B.Spine2 = B.Neck = B.Jaw = -1;
	for (int32* Q : {B.Arm1, B.Arm2, B.Arm3, B.Wing1, B.Wing2}) Q[0] = Q[1] = -1;
	if (K != EBWKind::Nightcrawler) B.Spine2 = Body->Bone(TEXT("spine2"));
	if (K == EBWKind::Nightcrawler)
	{
		Two(B.Arm1, TEXT("arm1"));
		Two(B.Arm2, TEXT("arm2"));
		Two(B.Arm3, TEXT("arm3"));
	}
	if (K == EBWKind::Crawler || K == EBWKind::Sasquatch || K == EBWKind::Wendigo)
	{
		B.Neck = Body->Bone(TEXT("neck"));
		B.Jaw = Body->Bone(TEXT("jaw"));
		Two(B.Arm1, TEXT("arm1"));
		Two(B.Arm2, TEXT("arm2"));
		Two(B.Arm3, TEXT("arm3"));
	}
	if (K == EBWKind::Mothman)
	{
		Two(B.Wing1, TEXT("wing1"));
		Two(B.Wing2, TEXT("wing2"));
	}
	B.Lid = B.Brow = B.Lip = B.Eye[0] = B.Eye[1] = B.FingA[0] = B.FingA[1] = B.FingB[0] = B.FingB[1] = -1;
	if (K == EBWKind::Sasquatch)
	{
		Two(B.FingA, TEXT("fingA"));
		Two(B.FingB, TEXT("fingB"));
		Two(B.Eye, TEXT("eye"));
		B.Lid = Body->Bone(TEXT("lid"));
		B.Brow = Body->Bone(TEXT("brow"));
		B.Lip = Body->Bone(TEXT("lip"));
		RockAt = FMath::FRandRange(3.f, 8.f);
	}
	Spot = GetActorLocation();
	Pose(0.f);
}

void ABWCryptid::SetMood(EBWMood M)
{
	if (Mood == M) return;
	Mood = M;
	MoodTime = 0.f;
	if (M != EBWMood::Recover) bStruck = false;
	if (M == EBWMood::Charge) Voice(Kind == EBWKind::Crawler || Kind == EBWKind::Nightcrawler ? TEXT("Growl") : TEXT("Shriek"));
	if (M == EBWMood::Charge) Beats = 0;
	if (M == EBWMood::Strike)
	{
		Voice(TEXT("Attack"));
		Blow = FMath::RandRange(0, 2) == 0; // now and then both fists, straight down
	}
	if (M != EBWMood::Throw && bRockUp) // dropped it
	{
		bRockUp = false;
		if (Rock) Rock->SetVisibility(false);
	}
	if (M == EBWMood::Flee)
	{
		Voice(TEXT("Hurt"));
		if (UBWAudio* A = UBWAudio::Get(this)) A->PlayAt(TEXT("Banish"), Chest(), .8f, 1.f, 5000.f);
	}
}

bool ABWCryptid::Hit(EBWHit How, float Amount, const FVector& From, const FVector& At)
{
	if (!IsActive() || bStatue)
	{
		if (bStatue)
		{
			bStatue = false;
			SetMood(EBWMood::Flee);
			ScareFrom = From;
		}
		return false;
	}
	if (Kind == EBWKind::Wendigo && How == EBWHit::Flare) Amount *= 1.5f; // it has never once been warm
	Nerve -= Amount;
	Flinch = FMath::Min(1.f, Flinch + (How == EBWHit::Spray ? .12f : 1.f));
	ScareFrom = From;
	if (How == EBWHit::Flash || How == EBWHit::Flare) Shock = 1.f; // light makes them glow; a bullet does not
	const bool bWound = How == EBWHit::Gun || (How == EBWHit::Flare && Amount > 60.f);
	const FVector Where = At.IsZero() ? Chest() : At;
	if (bWound)
	{
		Body->Wound(GetActorTransform().InverseTransformPosition(Where),
		            Rad * (Kind == EBWKind::Crawler ? .24f : .38f) * (Amount > 100.f ? 1.f : .7f));
		if (UBWFx* Fx = UBWFx::Get(this))
			Fx->Blood(Where, Where - From,
			          (How == EBWHit::Flare ? .5f
			           : Amount > 100.f     ? 1.7f
			                                : 1.f) *
			              (Kind == EBWKind::Nightcrawler ? .45f : 1.f));
	}
	if (Nerve <= 0.f && bWound) // shot or burned: it dies where it stands
	{
		Die(From, Where);
		return true;
	}
	if (Nerve <= 0.f)
	{
		SetMood(EBWMood::Flee);
		return true;
	}
	// each creature shrugs off some things and hates others
	const bool bBig = Kind == EBWKind::Sasquatch, bMoth = Kind == EBWKind::Mothman;
	float Stun = T(TEXT("StunSeconds"));
	if (How == EBWHit::Flash)
	{
		if (bBig) Stun = IsAttacking() && Mood != EBWMood::Strike ? .45f : 0.f;
		if (bMoth) Stun = 0.f;
	}
	if (How == EBWHit::Spray) Stun = bBig || bMoth ? 0.f : .55f;
	if (Kind == EBWKind::Wendigo && How == EBWHit::Flash) Stun *= .5f;
	if (Kind == EBWKind::Wendigo && How == EBWHit::Gun && Amount < 90.f) Stun = 0.f;
	if (How == EBWHit::Gun) Stun *= (bBig || bMoth) && Amount < 90.f ? 0.f : FMath::Clamp(Amount / 130.f, .25f, 1.f);
	if (Stun > 0.f)
	{
		if (How == EBWHit::Flash)
		{
			// eyes adjust: the same trick works less well each time until it has had a rest from it
			Stun *= FMath::Pow(BWT::D(TEXT("Camera.StunFade"), Diff), Dazzled);
			Dazzled = FMath::Min(Dazzled + 1.f, 4.f);
		}
		StunLen = Stun;
		if (Mood != EBWMood::Stunned) Voice(TEXT("Hurt"));
		SetMood(EBWMood::Stunned);
		MoodTime = 0.f;
	}
	else if (How != EBWHit::Spray)
		Voice(TEXT("Growl"));
	return false;
}

void ABWCryptid::Scare(const FVector& From, float Seconds)
{
	if (!IsActive() || bStatue) return;
	ScareFrom = From;
	Cooldown = FMath::Max(Cooldown, Seconds);
	if (Mood == EBWMood::Charge && Kind != EBWKind::Sasquatch) SetMood(EBWMood::Stalk);
}

void ABWCryptid::Reel(const FVector& From, float Seconds)
{
	if (!IsActive() || bStatue) return;
	ScareFrom = From;
	Flinch = 1.f;
	StunLen = Seconds;
	if (Mood != EBWMood::Stunned) Voice(TEXT("Hurt"));
	SetMood(EBWMood::Stunned);
	MoodTime = 0.f;
	Cooldown = FMath::Max(Cooldown, Seconds + 6.f);
}

FVector ABWCryptid::StalkSpot()
{
	// circle at the edge of the light, preferring to be behind the player
	const FVector P = Prey->GetActorLocation(), Me = GetActorLocation();
	const float Ring = Kind == EBWKind::Sasquatch      ? 1500.f
	                   : Kind == EBWKind::Mothman      ? 1700.f
	                   : Kind == EBWKind::Nightcrawler ? 1050.f
	                                                   : 1200.f;
	const FVector Out = (Me - P).GetSafeNormal2D();
	const float Behind = (Prey->GetActorForwardVector() | Out);
	const float Swing = SideSign * (Behind > 0.f ? 46.f : 16.f);
	FVector Goal = P + Out.RotateAngleAxis(Swing, FVector::UpVector) * Ring;
	if (World->Blocked(Goal, Rad)) Goal = World->Resolve(Goal, Rad);
	return World->Ground(Goal);
}

// Rushing in. The big one commits to a line so stepping aside works; the moth dives; the small ones weave.
void ABWCryptid::ThinkCharge(float Dt, const FSense& S)
{
	const FVector& Dir = S.Dir;
	const float Dist = S.Dist, Run = T(TEXT("Run")), Reach = T(TEXT("Range"));
	if (S.bPreySafe)
	{
		SetMood(EBWMood::Stalk);
		Cooldown = 3.f;
		return;
	}
	if (Kind == EBWKind::Sasquatch) // commits to a line, so stepping aside works
	{
		const float Turn = FMath::Clamp((Dist - 350.f) / 900.f, .10f, 1.f);
		ChargeDir = FMath::Lerp(ChargeDir, Dir, FMath::Clamp(Dt * 3.2f * Turn, 0.f, 1.f)).GetSafeNormal2D();
		const float Up = FMath::Clamp((MoodTime - 1.15f) / .6f, 0.f, 1.f);
		Move(Dt, ChargeDir, Up * Run, 7.f);
		if (Dist < Reach * .9f)
			SetMood(EBWMood::Strike);
		else if ((ChargeDir | Dir) < -.1f || MoodTime > 7.f)
		{
			SetMood(EBWMood::Recover);
			Cooldown = TD(TEXT("Cooldown"));
		}
	}
	else if (Kind == EBWKind::Mothman)
	{
		const float K = FMath::Clamp(Dist / 1500.f, 0.f, 1.f);
		FlyGoal = 30.f + 720.f * K * K;
		if (Dist > 900.f) ChargeDir = Dir;
		Move(Dt, ChargeDir, Run * FMath::Clamp(MoodTime / .8f, .2f, 1.f), 6.f);
		if (Dist < Reach)
			SetMood(EBWMood::Strike);
		else if (MoodTime > 5.f || (ChargeDir | Dir) < -.1f)
		{
			SetMood(EBWMood::Recover);
			Cooldown = TD(TEXT("Cooldown"));
		}
	}
	else
	{
		const float Weave = Kind == EBWKind::Wendigo        ? 0.f
		                    : Kind == EBWKind::Nightcrawler ? FMath::Sin(Life * 5.f) * 34.f
		                                                    : FMath::Sin(Life * 2.3f) * 14.f;
		Move(Dt, Dir.RotateAngleAxis(Dist > 380.f ? Weave : 0.f, FVector::UpVector), Run, 9.f);
		if (Dist < Reach * 1.55f)
			SetMood(EBWMood::Windup);
		else if (MoodTime > 9.f)
			SetMood(EBWMood::Stalk);
	}
}

// The blow itself: one lunge, one moment of contact.
void ABWCryptid::ThinkStrike(float Dt, const FSense& S)
{
	const bool bMoth = Kind == EBWKind::Mothman;
	const float Dist = S.Dist, Run = T(TEXT("Run")), Reach = T(TEXT("Range"));
	const float Len = Kind == EBWKind::Sasquatch ? (Blow ? .95f : .70f)
	                  : bMoth                    ? .6f
	                                             : .42f,
	            Lunge = Kind == EBWKind::Sasquatch ? (Blow ? 200.f : 330.f)
				        : bMoth                    ? Run * .8f
				                                   : Reach / Len * 1.15f;
	Move(Dt, ChargeDir, MoodTime < Len * .7f && (Dist > 95.f + Rad || bMoth) ? Lunge : 0.f, 6.f);
	if (!bStruck && MoodTime > Len * (Kind == EBWKind::Sasquatch ? (Blow ? .62f : .48f) : .42f))
	{
		bStruck = true;
		Strike();
	}
	if (MoodTime > Len)
	{
		SetMood(EBWMood::Recover);
		Cooldown = TD(TEXT("Cooldown"));
		Stared = 0.f;
	}
}

// Blinded or choked, not wounded: it runs for the trees and fades out of sight.
void ABWCryptid::ThinkFlee(float Dt, const FSense& S)
{
	const FVector Me = GetActorLocation();
	const float Dist = S.Dist, Run = T(TEXT("Run"));
	FlyGoal = 1800.f;
	const FVector Away = (Me - ScareFrom).GetSafeNormal2D();
	Move(Dt, Away, Run * 1.15f, 8.f);
	FadeAway = FMath::Clamp((MoodTime - 1.2f) / 1.8f, 0.f, 1.f);
	if (MoodTime > 3.2f || Dist > 5200.f)
	{
		SetMood(EBWMood::Gone);
		if (UBWFx* Fx = UBWFx::Get(this)) Fx->Puff(Chest(), 14, 90.f, FLinearColor(.10f, .11f, .12f), .5f);
		SetActorHiddenInGame(true);
		SetLifeSpan(.5f);
	}
}

void ABWCryptid::Think(float Dt)
{
	const FVector Me = GetActorLocation(), P = Prey->GetActorLocation(), To = P - Me;
	const float Dist = To.Size2D();
	const FVector Dir = To.GetSafeNormal2D();
	const bool bPreySafe = World->InSafeRoom(P) || !Prey->IsAlive();
	const float Walk = T(TEXT("Walk")), Run = T(TEXT("Run"));
	const bool bMoth = Kind == EBWKind::Mothman;
	const FSense S{Dir, Dist, bPreySafe};
	ABWGameMode* GM = ABWGameMode::Get(this);
	Cooldown -= Dt;
	if (IsAttacking() || Mood == EBWMood::Recover) ChaseLeft -= Dt;
	VoiceAt -= Dt;
	if (VoiceAt <= 0.f && IsActive() && !Creeping())
	{
		VoiceAt = FMath::FRandRange(3.5f, 8.f);
		Voice(TEXT("Growl"), .75f);
	}
	switch (Mood)
	{
	case EBWMood::Watch:
	case EBWMood::Stalk:
	{
		if (bStalker)
		{
			ThinkCreep(Dt, S);
			break;
		}
		FlyGoal = 780.f + 120.f * FMath::Sin(Life * .7f);
		if (FVector::Dist2D(Me, Spot) < 160.f || MoodTime > 5.f)
		{
			Spot = StalkSpot();
			MoodTime = 0.f;
			if (FMath::RandRange(0, 4) == 0) SideSign *= -1.f;
		}
		const float Far = Dist > 2600.f ? 1.f : 0.f;
		if (Kind == EBWKind::Wendigo)
		{
			// it does not move while you look at it. It is much closer each time you look back.
			const bool bHeld = Dist < 3800.f && Watched(Dt, S) && Stared < 5.f;
			Stared = bHeld ? Stared + Dt : FMath::Max(0.f, Stared - Dt * .8f);
			if (bHeld)
			{
				if (Stared >= 5.f) Stared = 12.f; // patience runs out: for a while your eyes do nothing
				MoodTime = 0.f;
				Move(Dt, Dir, 0.f, 1.5f);
				break;
			}
			if (!bPreySafe && Cooldown > 0.f && Dist > 1150.f) Spot = P;
		}
		Move(Dt, (Spot - Me).GetSafeNormal2D(), FMath::Lerp(Walk, Run * .8f, Far), 5.f);
		// a nightcrawler darts, a crawler creeps while it is being looked at
		if (!bPreySafe && Cooldown <= 0.f && Dist < 2700.f && GM && GM->MayAttack(this))
		{
			SetMood(EBWMood::Charge);
			ChargeDir = Dir;
			if (Kind == EBWKind::Sasquatch)
			{
				ChaseLeft = T(TEXT("Chase"));
				if (RockAt <= 0.f && Dist > 950.f) SetMood(EBWMood::Throw);
			}
		}
		break;
	}
	case EBWMood::Charge: ThinkCharge(Dt, S); break;
	case EBWMood::Windup:
		Move(Dt, Dir, 0.f, 10.f);
		if (MoodTime > T(TEXT("Windup")))
		{
			ChargeDir = Dir;
			SetMood(EBWMood::Strike);
		}
		break;
	case EBWMood::Throw: ThinkThrow(Dt, S); break;
	case EBWMood::Strike: ThinkStrike(Dt, S); break;
	case EBWMood::Recover:
		FlyGoal = 700.f;
		Move(Dt, bMoth ? ChargeDir : -Dir, bMoth ? Run * .6f : Walk, bMoth ? 3.f : 2.f);
		if (Kind == EBWKind::Sasquatch && ChaseLeft > 0.f && !bPreySafe)
		{
			// it skids round and comes again until it runs out of breath
			if (MoodTime > (bStruck ? 1.9f : .75f))
			{
				SetMood(EBWMood::Charge);
				MoodTime = 1.15f; // no more warnings
				ChargeDir = Dir;
			}
			break;
		}
		if (MoodTime > (bMoth ? 1.6f : 1.0f))
		{
			SetMood(EBWMood::Stalk);
			if (bStalker)
			{
				Cooldown = TD(TEXT("Rest"));
				Keep = 2600.f;
			}
		}
		break;
	case EBWMood::Stunned:
		Move(Dt, Dir, 0.f, 0.f);
		if (MoodTime > StunLen)
		{
			SetMood(EBWMood::Stalk);
			Cooldown = FMath::Max(Cooldown, .7f);
		}
		break;
	case EBWMood::Flee: ThinkFlee(Dt, S); break;
	case EBWMood::Dead: ThinkDead(Dt); break;
	default: break;
	}
}

// Look ahead and lean away from trunks before reaching them.
FVector ABWCryptid::Steer(const FVector& Me, const FVector& Want) const
{
	const float Look = 130.f + Speed * .32f;
	const float Thin = Kind == EBWKind::Sasquatch && Speed > 420.f ? 22.f : 0.f; // young trees do not turn him
	if (World->Blocked(Me + Want * Look, Rad * .9f, Thin))
		for (float A : {28.f, -28.f, 56.f, -56.f, 88.f, -88.f})
		{
			const FVector Try = Want.RotateAngleAxis(A * SideSign, FVector::UpVector);
			if (!World->Blocked(Me + Try * Look, Rad * .9f, Thin) && !World->Blocked(Me + Try * Look * .5f, Rad * .8f, Thin))
				return Try;
		}
	return Want;
}

// Keep clear of each other; the small quick ones scatter from the big one.
FVector ABWCryptid::Crowd(const FVector& Me) const
{
	FVector Push = FVector::ZeroVector;
	for (TActorIterator<ABWCryptid> It(GetWorld()); It; ++It)
		if (*It != this && It->Mood != EBWMood::Gone && !It->IsDead())
		{
			const FVector D = Me - It->GetActorLocation();
			const float Need = Rad + It->Rad + 45.f, L = D.Size2D();
			if (FMath::Abs(D.Z) < 200.f && L < Need && L > 1.f) Push += D.GetSafeNormal2D() * (1.f - L / Need) * 420.f;
			// small ones scatter from the big one
			if (Kind == EBWKind::Nightcrawler && It->Kind == EBWKind::Sasquatch && L < 700.f)
				Push += D.GetSafeNormal2D() * (1.f - L / 700.f) * 520.f;
		}
	return Push;
}

void ABWCryptid::Move(float Dt, const FVector& Want, float Goal, float TurnRate)
{
	const FVector Me = GetActorLocation();
	FVector Dir = Want;
	const bool bFlying = Kind == EBWKind::Mothman && Fly > 260.f;
	if (Goal > 10.f && !bFlying) Dir = Steer(Me, Dir);
	const FVector Push = Crowd(Me);
	const float K = Goal > Speed ? 3.2f : 6.f;
	Speed = BW::Ease(Speed, Goal, K, Dt);
	Vel = BW::Ease(Vel, Dir * Speed + Push, 9.f, Dt);
	FVector New = Me + Vel * Dt;
	if (Kind == EBWKind::Sasquatch && Speed > 420.f && World->Smash(New + Dir * 70.f, Rad * .95f, Dir))
	{
		if (UBWAudio* A = UBWAudio::Get(this)) A->PlayAt(TEXT("TreeBreak"), Me, 1.f, FMath::FRandRange(.85f, 1.1f), 6000.f);
		if (UBWFx* Fx = UBWFx::Get(this)) Fx->Dust(World->Ground(New + Dir * 90.f), 8, 1.2f);
		if (Prey) Prey->Shake(.35f * FMath::Clamp(1.f - FVector::Dist(Me, Prey->GetActorLocation()) / 2200.f, 0.f, 1.f));
	}
	if (!bFlying) New = World->Resolve(New, Rad * .85f);
	if (Prey && !bFlying)
	{
		const FVector D = New - Prey->GetActorLocation();
		const float Need = Rad + 38.f, L = D.Size2D();
		if (L < Need && L > .1f) New = Prey->GetActorLocation() + D.GetSafeNormal2D() * Need;
	}
	New.X = FMath::Clamp(New.X, -21000., 21000.);
	New.Y = FMath::Clamp(New.Y, -21000., 21000.);
	Fly = Kind == EBWKind::Mothman ? BW::Ease(Fly, FlyGoal, Mood == EBWMood::Charge ? 3.4f : 1.5f, Dt) : 0.f;
	New.Z = BW::Ease((float)Me.Z, World->Height(New.X, New.Y) + Fly, Kind == EBWKind::Mothman ? 12.f : 22.f, Dt);
	// being pushed clear of a trunk or a wall may never look like a jump
	const FVector2D Slide(New.X - Me.X, New.Y - Me.Y);
	const float Most = (FMath::Max(Speed, Goal) * 1.35f + 260.f) * Dt;
	if (Slide.Size() > Most)
	{
		const FVector2D Cut = Slide.GetSafeNormal() * Most;
		New.X = Me.X + Cut.X;
		New.Y = Me.Y + Cut.Y;
	}
	const FVector Step = New - Me;
	const float Gone = Step.Size2D();
	if (Dt > 0.f) MaxStep = FMath::Max(MaxStep, Gone / FMath::Max(Dt, .004f));
	// asked to move but going nowhere: pick another way round
	if (Goal > 60.f && Gone < Goal * Dt * .15f)
	{
		StuckTime += Dt;
		if (StuckTime > 1.2f)
		{
			++Stuck;
			StuckTime = 0.f;
			SideSign *= -1.f;
			Spot = World->Ground(World->Resolve(Me + FMath::VRand().GetSafeNormal2D() * 500.f, Rad));
			if (Mood == EBWMood::Charge) SetMood(EBWMood::Stalk);
		}
	}
	else
		StuckTime = FMath::Max(0.f, StuckTime - Dt);
	Gait += Gone;
	FRotator R = GetActorRotation();
	const FVector Face = Mood == EBWMood::Windup || Mood == EBWMood::Throw || (Creeping() && Speed < 60.f) ||
	                             Mood == EBWMood::Stunned || (Speed < 40.f && Mood != EBWMood::Flee)
	                         ? (Prey->GetActorLocation() - Me)
	                         : Vel;
	const float Old = R.Yaw;
	if (TurnRate > 0.f && Face.SizeSquared2D() > 25.f)
	{
		const float Delta = FMath::FindDeltaAngleDegrees(R.Yaw, Face.Rotation().Yaw);
		R.Yaw += Delta * (1.f - FMath::Exp(-TurnRate * Dt));
	}
	Bank = BW::Ease(Bank, FMath::Clamp(FMath::FindDeltaAngleDegrees(Old, R.Yaw) / FMath::Max(Dt, .001f) * .22f, -38.f, 38.f), 4.f,
	                Dt);
	SetActorLocationAndRotation(New, FRotator(0, R.Yaw, 0));
}

void ABWCryptid::Strike()
{
	if (!Prey) return;
	const FVector D = Prey->GetActorLocation() - GetActorLocation();
	const bool bSlam = Kind == EBWKind::Sasquatch && Blow;
	const float Reach = T(TEXT("Range")) * (bSlam ? 1.15f : 1.f);
	if (bSlam)
	{
		const FVector G = World->Ground(GetActorLocation() + GetActorForwardVector() * 150.f);
		if (UBWFx* Fx = UBWFx::Get(this)) Fx->Dust(G, 26, 2.4f);
		if (UBWAudio* A = UBWAudio::Get(this)) A->PlayAt(TEXT("Sasq_Slam"), G, 1.f, FMath::FRandRange(.92f, 1.05f), 7000.f);
		Prey->Shake(.9f * FMath::Clamp(1.f - D.Size() / 1800.f, 0.f, 1.f));
	}
	if (D.Size2D() < Reach * 1.12f && (GetActorForwardVector() | D.GetSafeNormal2D()) > (bSlam ? 0.f : .25f) &&
	    !World->InSafeRoom(Prey->GetActorLocation()))
		Prey->Hurt(TD(TEXT("Damage")), GetActorLocation(), Kind);
	else if (Kind == EBWKind::Sasquatch)
		if (UBWFx* Fx = UBWFx::Get(this)) Fx->Dust(World->Ground(GetActorLocation() + GetActorForwardVector() * 130.f), 12, 1.6f);
}

// Too far to reach you: he tears a rock out of the ground and throws it where you are standing.
void ABWCryptid::ThinkThrow(float Dt, const FSense& S)
{
	Move(Dt, S.Dir, 0.f, 6.f);
	if (S.bPreySafe && !bRockFlies)
	{
		SetMood(EBWMood::Stalk);
		Cooldown = 3.f;
		return;
	}
	if (!Rock)
	{
		Rock = NewObject<UStaticMeshComponent>(this);
		Rock->SetMobility(EComponentMobility::Movable);
		Rock->SetUsingAbsoluteLocation(true);
		Rock->SetUsingAbsoluteRotation(true);
		Rock->SetUsingAbsoluteScale(true);
		Rock->SetStaticMesh(LoadObject<UStaticMesh>(nullptr, TEXT("/Game/Mesh/SM_PRock_B.SM_PRock_B")));
		Rock->SetCollisionProfileName(TEXT("NoCollision"));
		Rock->SetupAttachment(RootComponent);
		Rock->RegisterComponent();
		Rock->SetVisibility(false);
	}
	if (!bRockUp && MoodTime > .55f && MoodTime < 1.4f)
	{
		bRockUp = true;
		bRockFlies = false;
		Rock->SetWorldScale3D(FVector(.34f));
		Rock->SetVisibility(true);
		if (UBWFx* Fx = UBWFx::Get(this)) Fx->Dust(World->Ground(GetActorLocation() + GetActorForwardVector() * 90.f), 9, 1.3f);
		Voice(TEXT("Growl"));
	}
	if (bRockUp && MoodTime > 1.62f)
	{
		bRockUp = false;
		bRockFlies = true;
		RockT = 0.f;
		RockFrom = Rock->GetComponentLocation();
		RockTo = Prey->GetActorLocation() + Prey->GetVelocity() * .25f - FVector(0, 0, 20.f);
		RockLen = FMath::Clamp(FVector::Dist(RockFrom, RockTo) / 2100.f, .45f, 1.5f);
		Voice(TEXT("Attack"));
		if (UBWAudio* A = UBWAudio::Get(this)) A->PlayAt(TEXT("RockThrow"), RockFrom, 1.f, 1.f, 5000.f);
	}
	if (MoodTime > 2.2f)
	{
		SetMood(EBWMood::Charge); // and he comes straight in behind it
		ChargeDir = S.Dir;
		RockAt = FMath::FRandRange(12.f, 22.f);
	}
}

void ABWCryptid::FlyRock(float Dt)
{
	RockAt -= Dt;
	if (!Rock) return;
	if (bRockUp) // between his hands
	{
		const FVector M = (Body->At(B.FingA[0]) + Body->At(B.FingA[1])) * .5f;
		const bool bOne = MoodTime < .8f;
		Rock->SetWorldLocationAndRotation(
		    GetActorTransform().TransformPosition((bOne ? Body->At(B.FingA[1]) : M) - FVector(0, 0, 12)),
		    FRotator(20, GetActorRotation().Yaw, 15));
		return;
	}
	if (!bRockFlies) return;
	RockT += Dt / RockLen;
	const float K = FMath::Min(RockT, 1.f), Arc = 70.f + 170.f * RockLen * RockLen;
	const FVector At = FMath::Lerp(RockFrom, RockTo, K) + FVector(0, 0, FMath::Sin(K * PI) * Arc);
	Rock->SetWorldLocationAndRotation(At, FRotator(RockT * 520.f, RockT * 130.f, 0));
	const bool bHit = Prey && FVector::Dist(At, Prey->GetActorLocation()) < 88.f;
	if (bHit) Prey->Hurt(TD(TEXT("Damage")) * .65f, RockFrom, Kind);
	if (bHit || RockT >= 1.f || At.Z < World->Height(At.X, At.Y))
	{
		bRockFlies = false;
		const FVector G = World->Ground(At);
		Rock->SetWorldLocation(G); // it stays where it fell
		if (UBWFx* Fx = UBWFx::Get(this)) Fx->Dust(G, 18, 1.8f);
		if (UBWAudio* A = UBWAudio::Get(this)) A->PlayAt(TEXT("Sasq_Slam"), G, .9f, 1.25f, 6000.f);
		if (Prey) Prey->Shake(.6f * FMath::Clamp(1.f - FVector::Dist(G, Prey->GetActorLocation()) / 1400.f, 0.f, 1.f));
	}
}

void ABWCryptid::Tick(float Dt)
{
	Super::Tick(Dt);
	if (!World || !Prey || Mood == EBWMood::Gone) return;
	Dt = FMath::Min(Dt, .1f);
	Life += Dt;
	MoodTime += Dt;
	Flinch = BW::Ease(Flinch, 0.f, 4.f, Dt);
	Shock = BW::Ease(Shock, 0.f, 7.f, Dt);
	Dazzled = FMath::Max(0.f, Dazzled - Dt * .22f);
	if (bStatue)
	{
		const FVector D = Prey->GetActorLocation() - GetActorLocation();
		SetActorRotation(FRotator(0, D.Rotation().Yaw, 0));
	}
	else
		Think(Dt);
	if (Mood != EBWMood::Gone)
	{
		Pose(Dt);
		if (Kind == EBWKind::Sasquatch) FlyRock(Dt);
		if (!IsDead()) Steps();
	}
}
