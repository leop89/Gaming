// How the morning ends: the open field, the storm that takes it, the strike, and waking up after dark.
#include "BWGameMode.h"
#include "BWAudio.h"
#include "BWBird.h"
#include "BWController.h"
#include "BWCryptid.h"
#include "BWFx.h"
#include "BWSky.h"
#include "BWStorm.h"
#include "BWTuning.h"
#include "BWWorld.h"
#include "Camera/CameraComponent.h"

void ABWGameMode::BeginStorm()
{
	Save(EBWPhase::Storm, true);
	Storm->WetGoal = .85f;
	Storm->Set(.45f, 0.f, 5.f);
	Sky->Glide(.14f, 15.f);
}

/** Fifteen seconds in which it all goes wrong and you can still run. */
void ABWGameMode::StormWalk(float Dt)
{
	const ABWPlayer* P = ABWPlayer::Get(this);
	UBWAudio* A = UBWAudio::Get(this);
	const float T = PhaseTime, Old = T - Dt;
	auto Now = [&](float t) { return Old < t && T >= t; };
	if (Now(1.4f)) Storm->Far(700.f, P->GetActorRotation().Yaw + 12.f);
	if (Now(2.2f))
	{
		for (auto& B : Birds)
			if (IsValid(B)) B->Vanish();
		if (A)
			for (int32 i = 0; i < 4; ++i) A->Play(TEXT("Bird_Fly"), .8f, .75f + .14f * i);
		Say(TEXT("You"), TEXT("They all went up at once."), 3.f, .7f);
	}
	if (Now(4.5f)) Storm->Set(1.f, .55f, 5.f);
	if (Now(6.f)) Storm->Often = 2.6f;
	if (Now(7.f))
	{
		Say(TEXT("You"), TEXT("Where did that come from? The hide. Get to the hide."), 3.8f);
		Tell(TEXT("Run! Hold [{Sprint}]."), 5.f);
	}
	if (Now(9.f)) Storm->Set(1.f, 1.f, 3.f);
	if (Now(11.f)) Storm->Far(300.f, P->GetActorRotation().Yaw - 20.f);
	const bool bOut = !World->InField(P->GetActorLocation(), .93f);
	if (T > 14.5f || (T > 6.5f && bOut)) BeginKnockout();
}

struct FBWKey
{
	float T, Back, H, Pitch, Yaw, Roll; // Yaw: 0 the way you were looking, 1 the way you end up looking
};

/** where the eyes are, moment by moment: struck, thrown, the ground; later over on your back, up on your hands, on your feet */
static const FBWKey Fallen[] = {{0.f, 0, 168, 4, 0, 0},         {.95f, 6, 169, 17, 0, 0},        {1.02f, 9, 170, 22, .02f, -2},
                                {1.20f, 70, 186, 47, .12f, -9}, {1.55f, 205, 126, 60, .35f, 22}, {1.86f, 296, 22, 30, .75f, 64},
                                {1.99f, 309, 35, 20, .86f, 73}, {2.20f, 317, 20, 7, .96f, 82},   {2.60f, 318, 21, 4, 1.f, 79},
                                {5.0f, 318, 20, 3, 1.02f, 80},  {8.6f, 318, 19, 4, .98f, 82}};
static const FBWKey Woken[] = {{0.f, 318, 19, 4, 1.f, 80},     {2.9f, 318, 20, 5, 1.f, 78},      {4.4f, 318, 24, 62, .98f, 22},
                               {6.1f, 318, 24, 66, 1.02f, 12}, {7.5f, 312, 52, 8, 1.f, 4},       {8.6f, 304, 74, -44, 1.f, -3},
                               {9.7f, 302, 78, -52, .99f, 2},  {10.7f, 290, 122, -26, 1.02f, 6}, {11.6f, 286, 160, -7, .98f, -3},
                               {12.4f, 286, 166, 2, 1.01f, 2}, {13.2f, 286, 168, 0, 1.f, 0}};

/** smooth through every key, however unevenly they are spaced */
static FBWKey Track(TConstArrayView<FBWKey> K, float t)
{
	int32 i = 0;
	while (i < K.Num() - 2 && K[i + 1].T < t) ++i;
	const FBWKey &A = K[FMath::Max(i - 1, 0)], &B = K[i], &C = K[i + 1], &D = K[FMath::Min(i + 2, K.Num() - 1)];
	const float L = C.T - B.T, u = FMath::Clamp((t - B.T) / L, 0.f, 1.f);
	auto G = [&](float FBWKey::* M)
	{
		const float m0 = i > 0 ? (C.*M - A.*M) / (C.T - A.T) * L : 0.f,
		            m1 = i + 2 < K.Num() ? (D.*M - B.*M) / (D.T - B.T) * L : 0.f;
		return FMath::CubicInterp(B.*M, m0, C.*M, m1, u);
	};
	return {t, G(&FBWKey::Back), G(&FBWKey::H), G(&FBWKey::Pitch), G(&FBWKey::Yaw), G(&FBWKey::Roll)};
}

/** eyelids: 0 open, 1 shut */
static float Lid(TConstArrayView<FVector2f> K, float t)
{
	if (t <= K[0].X) return K[0].Y;
	for (int32 i = 1; i < K.Num(); ++i)
		if (t <= K[i].X)
			return FMath::SmoothStep(0.f, 1.f, (t - K[i - 1].X) / (K[i].X - K[i - 1].X)) * (K[i].Y - K[i - 1].Y) + K[i - 1].Y;
	return K.Last().Y;
}

static constexpr float BlackAt = 8.6f, WakeAt = 13.4f, StandAt = WakeAt + 13.2f;

void ABWGameMode::BeginKnockout()
{
	ABWPlayer* P = ABWPlayer::Get(this);
	if (!P || Cine >= 0.f) return;
	Cine = 0.f;
	Queue.Reset();
	Lines.Reset();
	HintTime = ToastTime = 0.f;
	CineFrom = P->GetActorLocation();
	CineYaw = P->Eye->GetComponentRotation().Yaw;
	CinePitch = P->Eye->GetComponentRotation().Pitch;
	const FVector F = FRotator(0, CineYaw, 0).Vector();
	// fall where there is room to fall
	CineReach = 1.f;
	for (float K : {1.f, .7f, .4f, .15f})
	{
		CineReach = K;
		if (!World->Blocked(CineFrom - F * 318.f * K, 55.f)) break;
	}
	const FVector Lie = World->Ground(CineFrom - F * 318.f * CineReach);
	// and look, once you are down, wherever the view is long enough for something to stand in it
	CineTurn = 28.f;
	for (float A : {28.f, -30.f, 52.f, -55.f, 80.f, -84.f, 5.f, 120.f, -120.f})
	{
		const FVector D = FRotator(0, CineYaw + A, 0).Vector();
		bool bClear = true;
		for (float M : {400.f, 800.f, 1200.f, 1600.f, 2000.f, 2500.f, 3000.f})
			bClear &= !World->Blocked(Lie + D * M, 70.f) && World->Ground(Lie + D * M).Z - Lie.Z < 40.f + M * .05f;
		if (!bClear) continue;
		CineTurn = A;
		break;
	}
	World->Flatten(Lie, FRotator(0, CineYaw + CineTurn, 0).Vector());
	P->BeginCine();
	if (UBWAudio* A = UBWAudio::Get(this)) A->Play(TEXT("Storm_Charge"), .9f);
}

void ABWGameMode::ShowShape(float Metres)
{
	if (Shape) Shape->Destroy();
	Shape = nullptr;
	if (Metres <= 0.f) return;
	const FVector F = FRotator(0, CineYaw, 0).Vector(), D = FRotator(0, CineYaw + CineTurn - 3.f, 0).Vector();
	const FVector Lie = CineFrom - F * 318.f * CineReach, At = World->Ground(Lie + D * Metres * 100.f);
	Shape = GetWorld()->SpawnActor<ABWCryptid>(At, FRotator(0, (Lie - At).Rotation().Yaw, 0));
	Shape->Setup(EBWKind::Sasquatch, Difficulty);
	Shape->bStatue = true;
}

void ABWGameMode::Knockout(float Dt)
{
	ABWPlayer* P = ABWPlayer::Get(this);
	UBWAudio* A = UBWAudio::Get(this);
	if (!P) return;
	const float Old = Cine;
	Cine += Dt;
	const float T = Cine;
	auto Now = [&](float t) { return Old < t && T >= t; };
	const FVector F = FRotator(0, CineYaw, 0).Vector();
	const bool bAwake = T >= WakeAt;
	const FBWKey K = bAwake ? Track(Woken, T - WakeAt) : Track(Fallen, FMath::Min(T, BlackAt));
	const float Out = FMath::Lerp(0.f, 1.f, FMath::Clamp(T / .9f, 0.f, 1.f));
	const FVector G = World->Ground(CineFrom - F * K.Back * CineReach);
	float Pitch = T < .95f ? FMath::Lerp(CinePitch, K.Pitch, Out) : K.Pitch;
	// alive, even lying still: breath, and a tremor that fades
	const float Shake = T > 1.f && T < 2.8f ? (2.8f - T) / 1.8f : 0.f;
	auto N = [&](float a, float f) { return FMath::PerlinNoise1D(T * f + a); };
	Pitch += FMath::Sin(T * 1.7f) * .5f + N(3, 17) * 5.f * Shake + N(8, .7f) * 1.2f;
	const FRotator R(Pitch, CineYaw + CineTurn * K.Yaw + N(21, 15) * 4.f * Shake + N(31, .6f) * 1.4f,
	                 K.Roll + N(55, 14) * 5.f * Shake + N(71, .5f) * 1.2f);
	P->CineAt = G + FVector(0, 0, FMath::Max(K.H + FMath::Sin(T * 1.7f) * .5f, 12.f));
	P->CineLook = R;
	const FVector Lie = World->Ground(CineFrom - F * 318.f * CineReach), D = FRotator(0, CineYaw + CineTurn, 0).Vector(),
	              Side(-D.Y, D.X, 0);
	// what the eyes manage to do
	static const FVector2f Shut[] = {{1.9f, 0.f},  {2.05f, .75f}, {2.35f, .15f}, {3.0f, .30f}, {3.35f, 1.f},
	                                 {3.7f, .95f}, {4.3f, .28f},  {5.7f, .36f},  {6.05f, 1.f}, {6.4f, .96f},
	                                 {6.9f, .34f}, {7.9f, .50f},  {BlackAt, 1.f}};
	static const FVector2f Open[] = {{.3f, 1.f},   {1.1f, .62f},  {1.6f, .78f},  {1.9f, 1.f},  {2.2f, 1.f},
	                                 {3.0f, .30f}, {3.25f, .95f}, {3.6f, .12f},  {5.1f, .04f}, {5.25f, 1.f},
	                                 {5.5f, .0f},  {8.9f, 0.f},   {9.02f, .85f}, {9.2f, 0.f}};
	Lids = bAwake ? Lid(Open, T - WakeAt) : Lid(Shut, T);
	White = T > 1.05f ? FMath::Exp(-(T - 1.05f) * 3.6f) : 0.f;
	Later = FMath::Clamp(FMath::Min(T - (BlackAt + 1.3f), WakeAt - .5f - T) * 1.6f, 0.f, 1.f);
	Sky->Lens = T > 1.7f && T < WakeAt + 7.f ? 1.f : FMath::Clamp(1.f - (T - WakeAt - 7.f) * .5f, 0.f, T > WakeAt ? 1.f : 0.f);
	Sky->FocusCm = T < 4.6f      ? 55.f
	               : T < BlackAt ? 1800.f
	                             : FMath::GetMappedRangeValueClamped(FVector2f(3.f, 5.f), FVector2f(48.f, 900.f), T - WakeAt);
	Storm->Muffle = T < 1.8f ? 1.f : T < BlackAt ? .30f : FMath::Clamp(.15f + (T - WakeAt) * .08f, .15f, 1.f);
	if (Now(1.f))
	{
		Storm->Often = 0.f;
		Storm->Strike(World->Ground(World->Resolve(CineFrom + F * 780.f, 60.f)));
	}
	if (Now(1.86f) && A)
	{
		A->Play(TEXT("BodyFall"), 1.f);
		A->Play(TEXT("EarRing"), .95f);
	}
	if (Now(1.9f))
	{
		// an arm thrown out in front of the face, the camera lying where it landed
		Storm->Place(ABWStorm::FlatR, World->Ground(Lie + D * 37.f - Side * 17.f, .5f),
		             FRotator(0, (Side * .9f + D * .5f).Rotation().Yaw, 0));
		Storm->Place(ABWStorm::Dropped, World->Ground(Lie + D * 92.f + Side * 20.f, 4.2f), FRotator(12, CineYaw + 140.f, 70));
		if (UBWFx* Fx = UBWFx::Get(this)) Fx->Dust(Lie + D * 40.f, 5, .5f);
	}
	if (Now(3.5f)) ShowShape(33.f);
	if (Now(4.75f)) Storm->Sheet(1.f);
	if (Now(4.95f) && A) A->Play(TEXT("Thunder_Near_1"), .35f, .8f);
	if (Now(6.2f)) ShowShape(13.f);
	if (Now(7.15f))
	{
		Storm->Sheet(1.2f);
		if (A) A->Play(TEXT("Sting"), .35f, .7f);
	}
	if (Now(7.4f) && A) A->Play(TEXT("Thunder_Near_0"), .3f, .75f);
	if (Now(BlackAt + .1f))
	{
		ShowShape(0.f);
		Sky->Set(1.f);
		Storm->Jump(.34f, .22f, .9f);
	}
	if (Now(WakeAt + .9f) && A) A->Play(TEXT("Groan"), .7f);
	if (Now(WakeAt + 3.3f))
	{
		Storm->Hide(ABWStorm::FlatR);
		if (A) A->PlayAt(TEXT("Step_Leaf_1"), Lie, .5f, .7f);
	}
	if (Now(WakeAt + 6.9f))
	{
		for (int32 s : {-1, 1})
			Storm->Place(s < 0 ? ABWStorm::PushL : ABWStorm::PushR, World->Ground(Lie + D * 58.f + Side * s * 18.f, -1.f),
			             FRotator(0, D.Rotation().Yaw - s * 5.f, 0));
		if (A) A->PlayAt(TEXT("Step_Leaf_3"), Lie, .6f, .8f);
	}
	if (Now(WakeAt + 5.22f)) World->Spring(150.f); // while the eyes are shut
	if (Now(WakeAt + 5.6f)) Storm->Far(620.f, CineYaw + CineTurn + 25.f);
	if (Now(WakeAt + 8.75f)) Storm->Far(380.f, CineYaw + CineTurn - 40.f);
	if (Now(WakeAt + 10.f))
	{
		Storm->Hide(ABWStorm::PushL);
		Storm->Hide(ABWStorm::PushR);
		Storm->Hide(ABWStorm::Dropped);
		if (A) A->Play(TEXT("Pickup"), .5f, .8f);
	}
	if (Now(WakeAt + 11.2f) && A) A->PlayAt(TEXT("Step_Leaf_0"), Lie, .6f, .9f);
	if (A)
	{
		A->Loop(TEXT("Heartbeat"),
		        T > 2.f && T < BlackAt + 2.5f ? .85f
		        : bAwake                      ? FMath::Clamp(.6f - (T - WakeAt) * .05f, 0.f, 1.f)
		                                      : 0.f,
		        .8f, false, bAwake ? .85f : 1.05f);
		A->Loop(TEXT("Breath"), T > 2.6f && T < BlackAt ? .4f : bAwake ? .35f : 0.f, .8f);
	}
	const bool bSkip = P->bCineSkip && T > 2.4f;
	P->bCineSkip = false;
	if (T >= StandAt || bSkip) EndKnockout();
}

void ABWGameMode::EndKnockout()
{
	ABWPlayer* P = ABWPlayer::Get(this);
	const FVector F = FRotator(0, CineYaw, 0).Vector();
	Cine = -1.f;
	Lids = White = Later = 0.f;
	ShowShape(0.f);
	Sky->Set(1.f);
	Sky->Lens = 0.f;
	Storm->Jump(.34f, .22f, .9f);
	Storm->Muffle = 1.f;
	for (int32 i = 0; i < ABWStorm::NumProps; ++i) Storm->Hide((ABWStorm::EProp)i);
	World->Spring(150.f);
	P->EndCine(World->Resolve(World->Ground(CineFrom - F * 286.f * CineReach), 36.f), CineYaw + CineTurn);
	Enter(EBWPhase::Omen);
}
