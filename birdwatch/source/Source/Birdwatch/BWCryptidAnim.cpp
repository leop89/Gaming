// Movement of each body plan. Gait advances with distance travelled, so a planted foot stays planted.
#include "BWCryptid.h"
#include "BWPoseMesh.h"
#include "BWPlayer.h"
#include "BWWorld.h"
#include "BWAudio.h"
#include "BWFx.h"
#include "BWGameMode.h"

static const FVector AX(1, 0, 0), AY(0, 1, 0), AZ(0, 0, 1);

static float Wave(float A) { return FMath::Sin(A * 2.f * PI); }

void ABWCryptid::Pose(float Dt)
{
	if (!Body->NumBones()) return;
	Blend = BW::Ease(Blend, FMath::Clamp(Speed / 90.f, 0.f, 1.f), 6.f, Dt);
	// head follows the player inside what a neck allows
	float Yaw = 0.f, Pitch = 0.f;
	if (Prey)
	{
		const FVector L = GetActorTransform().InverseTransformPosition(Prey->EyeLocation()) - FVector(0, 0, BodyHeight() * .9f);
		const FRotator R = L.Rotation();
		Yaw = FMath::Clamp(R.Yaw, -68.f, 68.f) * (FMath::Abs(R.Yaw) < 130.f);
		Pitch = FMath::Clamp(-R.Pitch, -35.f, 30.f);
	}
	if (Mood == EBWMood::Flee || Mood == EBWMood::Dead) Yaw = Pitch = 0.f;
	LookYaw = BW::Ease(LookYaw, Yaw, 5.f, Dt);
	LookPitch = BW::Ease(LookPitch, Pitch, 5.f, Dt);
	const float Want = Mood == EBWMood::Windup   ? -.35f * FMath::Clamp(MoodTime / .3f, 0.f, 1.f)
	                   : Mood == EBWMood::Strike ? 1.f
	                                             : 0.f;
	Attack = BW::Ease(Attack, Want, Mood == EBWMood::Strike ? 15.f : 8.f, Dt);
	// creeping: low, leaning out from behind the bark
	const bool bLurk = Creeping() && !bStatue;
	Crouch = BW::Ease(Crouch, bLurk ? (bAtTree ? .55f : 1.f) : 0.f, 3.f, Dt);
	Peek = BW::Ease(Peek, bLurk && bAtTree && !bWatched ? 1.f : 0.f, 2.2f, Dt);
	Body->Begin();
	if (Mood == EBWMood::Dead)
	{
		if (MoodTime < 8.f) // then it lies still and costs nothing
		{
			PoseDead(Dt);
			Body->Commit();
		}
		Body->Param(TEXT("Shine"), 0.f);
		Body->Param(TEXT("Shock"), 0.f);
		return;
	}
	switch (Kind)
	{
	case EBWKind::Crawler: PoseCrawler(Dt); break;
	case EBWKind::Nightcrawler: PoseNightcrawler(Dt); break;
	case EBWKind::Sasquatch: PoseSasquatch(Dt); break;
	case EBWKind::Wendigo: PoseWendigo(Dt); break;
	default: PoseMothman(Dt);
	}
	Body->Commit();
	Body->Param(TEXT("Fade"), FadeAway);
	Body->Param(TEXT("Shock"), Shock * 1.4f);
	// eyes catch the torch
	float Shine = Kind == EBWKind::Mothman ? 9.f : Kind == EBWKind::Wendigo ? .30f + (IsAttacking() ? .9f : 0.f) : 0.f;
	if (Prey)
	{
		const FVector D = (Chest() - Prey->EyeLocation());
		const float A = D.GetSafeNormal() | Prey->AimDirection();
		if (Prey->TorchOn())
			Shine += FMath::Clamp((A - .86f) * 9.f, 0.f, 1.f) * FMath::Clamp(1.f - D.Size() / 3500.f, 0.f, 1.f) *
			         (Kind == EBWKind::Crawler     ? 1.6f
			          : Kind == EBWKind::Sasquatch ? 1.1f
			          : Kind == EBWKind::Wendigo   ? 2.4f
			                                       : 0.f);
	}
	Body->Param(TEXT("Shine"), Shine * (1.f - FadeAway));
}

FVector ABWCryptid::FootAt(int32 End, float Phase, float Stride, float Lift, const FVector& Extra) const
{
	Phase = FMath::Frac(Phase);
	FVector P = Body->RefAt(End) + Extra;
	float X, Z;
	if (Phase < .55f)
	{
		X = FMath::Lerp(.5f, -.5f, Phase / .55f) * Stride;
		Z = 0.f;
	}
	else
	{
		const float s = (Phase - .55f) / .45f, e = s * s * (3 - 2 * s);
		X = FMath::Lerp(-.5f, .5f, e) * Stride;
		Z = FMath::Sin(s * PI) * Lift;
	}
	P.X += X * Blend;
	P.Z += Z * Blend;
	const FVector W = GetActorTransform().TransformPosition(P);
	P.Z += World->Height(W.X, W.Y) - GetActorLocation().Z; // feet find the slope
	return P;
}

void ABWCryptid::Foot(int32 Up, int32 Low, int32 End, float Phase, float Stride, float Lift, const FVector& Pole,
                      const FVector& Extra)
{ Body->Reach(Up, Low, End, FootAt(End, Phase, Stride, Lift, Extra), Pole); }

void ABWCryptid::PoseCrawler(float Dt)
{
	const float Run = FMath::Clamp((Speed - 200.f) / 350.f, 0.f, 1.f), Stride = FMath::Lerp(46.f, 105.f, Run),
	            Cyc = Gait / (Stride / .55f);
	const float Br = FMath::Sin(Life * 2.4f);
	const float Twitch = Mood == EBWMood::Stunned
	                         ? FMath::Sin(Life * 46.f) * 5.f
	                         : FMath::Sin(Life * 11.f) * FMath::Max(0.f, FMath::Sin(Life * .9f) - .86f) * 60.f;
	const float Bob = (FMath::Abs(Wave(Cyc)) - .5f) * (4.f + 9.f * Run) * Blend;
	Body->Shift(B.Pelvis, FVector(Attack * 34.f, 0, Bob - 7.f * (1 - Run) + Br * .8f + Attack * 24.f - Flinch * 12.f));
	Body->Turn(B.Pelvis, AY, -Attack * 26.f - Flinch * 16.f + Wave(Cyc) * 7.f * Run);
	Body->Turn(B.Pelvis, AZ, Wave(Cyc) * 7.f * Blend);
	Body->Turn(B.Spine1, AZ, -Wave(Cyc) * 8.f * Blend);
	Body->Turn(B.Spine1, AY, Wave(Cyc + .15f) * 8.f * Run);
	Body->Turn(B.Spine2, AZ, -Wave(Cyc) * 6.f * Blend);
	Body->Turn(B.Neck, AY, -14.f + LookPitch * .4f + Attack * 24.f + Flinch * 26.f);
	Body->Turn(B.Neck, AZ, LookYaw * .45f);
	Body->Turn(B.Head, AZ, LookYaw * .5f + Twitch);
	Body->Turn(B.Head, AY, LookPitch * .5f - Flinch * 22.f);
	Body->Turn(B.Head, AX, Twitch * .8f + FMath::Sin(Life * .8f) * 9.f);
	Body->Turn(B.Jaw, AY,
	           7.f + 4.f * Br + FMath::Max(0.f, Attack) * 34.f + (Mood == EBWMood::Charge ? 16.f : 0.f) + Flinch * 24.f);
	Body->Solve();
	const float A0 = FMath::Max(0.f, Attack);
	for (int32 s = 0; s < 2; ++s)
	{
		const float Sg = s ? 1.f : -1.f;
		Foot(B.Leg1[s], B.Leg2[s], B.Leg3[s], Cyc + (s ? .5f : 0.f) + .08f, Stride, 13.f + 10.f * Run,
		     FVector(.8f, Sg * .8f, .7f), FVector(-6.f, 0, 0));
		if (A0 > .25f || Mood == EBWMood::Stunned)
		{
			const FVector Goal = Mood == EBWMood::Stunned
			                         ? Body->At(B.Head) + FVector(16.f, Sg * 10.f, 4.f + Twitch)
			                         : Body->At(B.Arm1[s]) +
			                               FVector(66.f, Sg * (-6.f + 26.f * FMath::Cos(MoodTime * 9.f)), 14.f - MoodTime * 95.f);
			Body->Reach(B.Arm1[s], B.Arm2[s], B.Arm3[s], Goal, FVector(-.3f, Sg, .5f), false);
		}
		else
			Foot(B.Arm1[s], B.Arm2[s], B.Arm3[s], Cyc + (s ? 0.f : .5f), Stride, 15.f + 12.f * Run,
			     FVector(-.7f, Sg * 1.1f, .5f));
	}
}

void ABWCryptid::PoseNightcrawler(float Dt)
{
	// stands too still, then comes on in long quick steps with its arms trailing
	const float Run = FMath::Clamp((Speed - 220.f) / 420.f, 0.f, 1.f), Stride = FMath::Lerp(62.f, 150.f, Run),
	            Cyc = Gait / (Stride / .55f), A0 = FMath::Max(0.f, Attack);
	const float Sh = Mood == EBWMood::Stunned ? FMath::Sin(Life * 52.f) * 3.f : 0.f;
	// now and then the head snaps to one side
	const float Tic = FMath::Max(0.f, FMath::Sin(Life * .7f + 1.f) - .9f) * 10.f;
	Body->Shift(B.Pelvis, FVector(Attack * 10.f, Wave(Cyc) * 2.5f * Blend + Sh,
	                              -4.f - 13.f * Run + FMath::Abs(Wave(Cyc)) * (3.f + 6.f * Run) * Blend - Flinch * 12.f +
	                                  FMath::Sin(Life * 1.7f) * .6f));
	Body->Turn(B.Pelvis, AY, 3.f + 12.f * Run + A0 * 8.f - Flinch * 14.f);
	Body->Turn(B.Pelvis, AZ, Wave(Cyc) * 8.f * Blend);
	Body->Turn(B.Spine1, AY, 7.f + 16.f * Run + Attack * 16.f - Flinch * 18.f + FMath::Sin(Life * 1.3f) * 1.2f);
	Body->Turn(B.Spine1, AZ, -Wave(Cyc) * 13.f * Blend);
	Body->Turn(B.Head, AZ, LookYaw * .85f + Tic * 14.f);
	Body->Turn(B.Head, AX, 7.f + FMath::Sin(Life * .6f) * 9.f + Tic * 22.f + Sh * 4.f);
	Body->Turn(B.Head, AY, -8.f - 24.f * Run - A0 * 14.f + LookPitch * .4f);
	Body->Solve();
	for (int32 s = 0; s < 2; ++s)
	{
		const float Sg = s ? 1.f : -1.f, Sw = Wave(Cyc + (s ? .05f : .55f)) * Blend;
		Foot(B.Leg1[s], B.Leg2[s], B.Leg3[s], Cyc + (s ? .5f : 0.f), Stride, 15.f + 16.f * Run, FVector(1, Sg * .15f, 0));
		const FVector S = Body->At(B.Arm1[s]);
		// hanging by its thighs, dragging behind at a run, then both hands out for you
		const FVector Hang =
		    S + FVector(5.f + Sw * FMath::Lerp(12.f, 20.f, Run) - 40.f * Run, Sg * (7.f + 9.f * Run), -84.f + 16.f * Run);
		const FVector Grab = Mood == EBWMood::Stunned
		                         ? Body->At(B.Head) + FVector(13.f, Sg * 9.f, 6.f + Sh)
		                         : S + FVector(74.f, Sg * (-6.f + 10.f * FMath::Cos(MoodTime * 9.f)), 4.f - MoodTime * 40.f);
		const float G =
		    Mood == EBWMood::Stunned ? 1.f : FMath::Clamp(FMath::Max(A0, Mood == EBWMood::Windup ? .35f : 0.f), 0.f, 1.f);
		Body->Reach(B.Arm1[s], B.Arm2[s], B.Arm3[s], FMath::Lerp(Hang, Grab, G), FVector(-1.f, Sg * .5f, .1f), false);
	}
}

// What the face does: eyes hold you, lids blink, the brow drops and the lip climbs off the teeth.
void ABWCryptid::Face(float Dt, float HeadYaw, float HeadPitch)
{
	const bool bMad = Mood == EBWMood::Charge || Mood == EBWMood::Strike || Mood == EBWMood::Throw || Mood == EBWMood::Windup;
	Snarl = BW::Ease(Snarl,
	                 bMad                    ? 1.f
	                 : Creeping() || bStatue ? .08f
	                                         : .30f + .22f * FMath::Sin(Life * .8f),
	                 bMad ? 9.f : 2.f, Dt);
	// eyes move in jumps, not slides
	BlinkAt -= Dt;
	if (BlinkAt <= 0.f)
	{
		BlinkAt = FMath::FRandRange(1.8f, 6.f);
		BlinkT = 0.f;
	}
	BlinkT += Dt;
	const float Lid = FMath::Clamp(1.f - FMath::Abs(BlinkT - .09f) / .09f, 0.f, 1.f);
	if (FMath::Abs(HeadYaw - EyeYaw) > 2.5f || FMath::Abs(HeadPitch - EyePitch) > 2.5f)
	{
		EyeYaw = BW::Ease(EyeYaw, HeadYaw, 26.f, Dt);
		EyePitch = BW::Ease(EyePitch, HeadPitch, 26.f, Dt);
	}
	const float Shake = Snarl > .7f ? FMath::Sin(Life * 31.f) * .12f * Snarl : 0.f;
	Body->Turn(B.Lid, AY, 40.f * Lid + 7.f * Snarl * (1.f - Lid) + EyePitch * .35f);
	for (int32 s = 0; s < 2; ++s)
	{
		Body->Turn(B.Eye[s], AY, EyePitch);
		Body->Turn(B.Eye[s], AZ, EyeYaw);
	}
	Body->Shift(B.Brow, FVector(.35f, 0, -1.15f) * Snarl);
	Body->Shift(B.Lip, FVector(.55f, 0, 3.0f + Shake) * FMath::Pow(Snarl, 1.4f));
}

void ABWCryptid::PoseSasquatch(float Dt)
{
	const float Run = FMath::Clamp((Speed - 180.f) / 420.f, 0.f, 1.f);
	const float Far = Prey ? FVector::Dist2D(GetActorLocation(), Prey->GetActorLocation()) : 0.f;
	// flat out he drops on to his knuckles; close in he comes up on two legs to hit you
	const bool bDrop = (Mood == EBWMood::Charge && Speed > 330.f && Far > 470.f) || (Mood == EBWMood::Flee && Speed > 330.f);
	Gallop = BW::Ease(Gallop, bDrop ? 1.f : 0.f, bDrop ? 5.f : 8.f, Dt);
	const float G = Gallop * Gallop * (3.f - 2.f * Gallop), Up = 1.f - G;
	const float Stride = FMath::Lerp(FMath::Lerp(106.f, 228.f, Run), 340.f, G), Cyc = Gait / (Stride / .55f);
	const float Br = FMath::Sin(Life * (Mood == EBWMood::Stalk || bStatue ? 1.5f : 3.4f)), Sway = FMath::Sin(Life * .47f);
	const bool bRoar = Mood == EBWMood::Charge && MoodTime < 1.15f;
	const float Roar = bRoar ? FMath::Sin(FMath::Clamp(MoodTime / 1.15f, 0.f, 1.f) * PI) : 0.f;
	const float Drum = bRoar && MoodTime > .16f && MoodTime < 1.0f ? FMath::Clamp(Roar * 1.6f, 0.f, 1.f) : 0.f;
	if (bRoar && MoodTime > .2f + Beats * .125f && MoodTime < 1.0f) // fists on his chest, turn about
	{
		++Beats;
		if (UBWAudio* A = UBWAudio::Get(this)) A->PlayAt(TEXT("Sasq_Beat"), Chest(), .9f, FMath::FRandRange(.92f, 1.08f), 6000.f);
		if (Prey) Prey->Shake(.10f * FMath::Clamp(1.f - Far / 2600.f, 0.f, 1.f));
	}
	const float Pick =
	    Mood == EBWMood::Throw ? FMath::SmoothStep(0.f, .45f, MoodTime) * (1.f - FMath::SmoothStep(.65f, 1.0f, MoodTime)) : 0.f;
	const float Heave =
	    Mood == EBWMood::Throw ? FMath::SmoothStep(.7f, 1.15f, MoodTime) * (1.f - FMath::SmoothStep(1.5f, 1.72f, MoodTime)) : 0.f;
	const float Hurl = Mood == EBWMood::Throw
	                       ? FMath::SmoothStep(1.48f, 1.68f, MoodTime) * (1.f - FMath::SmoothStep(1.8f, 2.2f, MoodTime))
	                       : 0.f;
	const bool bSlam = Mood == EBWMood::Strike && Blow;
	const float Sl = bSlam ? FMath::Clamp(MoodTime / .95f, 0.f, 1.f) : 0.f;
	const float Raise = bSlam ? FMath::SmoothStep(0.f, .42f, Sl) * (1.f - FMath::SmoothStep(.46f, .62f, Sl)) : 0.f;
	const float Slam = bSlam ? FMath::SmoothStep(.46f, .62f, Sl) : 0.f;
	const float Bound = Wave(Cyc + .10f);
	Fist = BW::Ease(Fist,
	                FMath::Max3(G * .75f, Drum,
	                            Mood == EBWMood::Strike || Heave > .1f ? 1.f
	                            : Mood == EBWMood::Charge              ? .8f
	                                                                   : .12f),
	                9.f, Dt);
	Body->Shift(B.Pelvis, FVector(0, (Wave(Cyc) * -5.f * Blend + Sway * 1.6f * (1.f - Blend)) * Up,
	                              Up * (-5.f - 15.f * Run + FMath::Abs(Wave(Cyc)) * (4.f + 7.f * Run) * Blend) - Flinch * 8.f));
	Body->Shift(B.Pelvis, FVector(-18.f, 0, -44.f + Bound * 13.f) * G);
	Body->Shift(B.Pelvis, FVector(-8.f * Crouch, -SideSign * 6.f * Peek, -27.f * Crouch));
	Body->Shift(B.Pelvis, FVector(-14.f, 0, -46.f) * Pick + FVector(10.f, 0, -30.f) * Slam + FVector(0, 0, 5.f) * Raise);
	Body->Turn(B.Pelvis, AY,
	           (5.f + 17.f * Run) * Up + 15.f * Crouch + (47.f - Bound * 9.f) * G + 42.f * Pick + 30.f * Slam - 7.f * Raise +
	               14.f * Hurl);
	Body->Turn(B.Pelvis, AZ, Wave(Cyc) * 8.f * Blend * Up);
	Body->Turn(B.Pelvis, AX, (Wave(Cyc) * 3.f * Blend + Sway * 1.2f * (1.f - Blend)) * Up);
	Body->Turn(B.Spine1, AY, 11.f * Crouch);
	Body->Turn(B.Spine1, AX, -SideSign * 15.f * Peek);
	Body->Turn(B.Neck, AY, -17.f * Crouch);
	Body->Turn(B.Head, AX, SideSign * 9.f * Peek);
	const float A0 = bSlam ? 0.f : Attack;
	const float Tw = A0 > 0.f ? FMath::Lerp(-44.f, 50.f, FMath::Clamp(MoodTime / .46f, 0.f, 1.f)) * A0 : 0.f;
	Body->Turn(B.Spine1, AY,
	           (5.f + 9.f * Run) * Up + (9.f + Bound * 11.f) * G - Roar * 17.f - Flinch * 14.f + A0 * 12.f + 16.f * Pick +
	               20.f * Slam - 16.f * Raise - 13.f * Heave + 18.f * Hurl);
	Body->Turn(B.Spine2, AY,
	           (4.f + 5.f * Run) * Up + (5.f + Bound * 7.f) * G + Br * 1.6f - Roar * 15.f - Flinch * 9.f + 12.f * Pick +
	               12.f * Slam - 12.f * Raise - 11.f * Heave + 14.f * Hurl);
	Body->Turn(B.Spine2, AZ, (-Wave(Cyc) * 13.f * Blend) * Up - Tw);
	const float Low = 62.f * G + 44.f * Pick + 34.f * Slam; // the back is down but the eyes stay on you
	Body->Turn(B.Neck, AY, (-12.f - 20.f * Run) * Up - Low * .55f + LookPitch * .4f + Roar * 4.f);
	const float HeadYaw = LookYaw * .72f;
	Body->Turn(B.Head, AZ, HeadYaw + Tw * .8f);
	Body->Turn(B.Head, AY, -7.f * Run * Up - Low * .45f + LookPitch * .4f + Flinch * 14.f - Roar * 9.f);
	const float Open =
	    FMath::Max(Roar * 34.f, FMath::Max3(FMath::Max(0.f, Attack) * 28.f, Hurl * 28.f, G * (13.f + 6.f * Bound)));
	Body->Turn(B.Jaw, AY, 1.5f + 1.2f * Br + Open + Snarl * 5.f);
	Face(Dt, FMath::Clamp(LookYaw - HeadYaw, -24.f, 24.f), FMath::Clamp(LookPitch * .25f, -12.f, 12.f));
	const float Out = 9.f + Roar * 16.f;
	for (int32 s = 0; s < 2; ++s)
	{
		const float Sg = s ? 1.f : -1.f, Sw = Wave(Cyc + (s ? 0.f : .5f)) * FMath::Lerp(17.f, 46.f, Run) * Blend * Up;
		Body->Turn(B.Arm1[s], AX, Sg * Out * .5f);
		Body->Turn(B.Arm1[s], AY, -Sw - 8.f);
		Body->Turn(B.Arm2[s], AY, -14.f - 40.f * Run * Up - FMath::Max(0.f, -Sw) * .5f);
		Body->Turn(B.FingA[s], AX, -Sg * (6.f + 62.f * Fist));
		Body->Turn(B.FingB[s], AX, -Sg * (8.f + 84.f * Fist));
		if (s && A0 > .05f)
		{
			const float K = FMath::Clamp(MoodTime / .46f, 0.f, 1.f);
			Body->Turn(B.Arm1[s], AY, FMath::Lerp(-150.f, -38.f, K * K) * A0);
			Body->Turn(B.Arm1[s], AZ, FMath::Lerp(26.f, -46.f, K) * A0);
			Body->Turn(B.Arm2[s], AY, FMath::Lerp(-46.f, 6.f, K) * A0);
		}
	}
	Body->Solve();
	for (int32 s = 0; s < 2; ++s)
	{
		const float Sg = s ? 1.f : -1.f;
		// two feet turn about; four go in pairs, hind legs driving, fists reaching
		Foot(B.Leg1[s], B.Leg2[s], B.Leg3[s], Cyc + FMath::Lerp(s ? .5f : 0.f, s ? .56f : .46f, G), Stride,
		     FMath::Lerp(17.f + 22.f * Run, 44.f, G), FVector(1, Sg * FMath::Lerp(.18f, .5f, G), 0), FVector(-22.f * G, 0, 0));
		const FVector Hand = Body->At(B.Arm3[s]), Shoulder = Body->At(B.Arm1[s]), Ches = Body->At(B.Spine2);
		FVector Goal = Hand;
		FVector Pole(-.8f, Sg * .7f, .1f);
		auto Aim = [&](const FVector& To, float K) { Goal = FMath::Lerp(Goal, To, FMath::Clamp(K, 0.f, 1.f)); };
		if (G > .01f)
		{
			const FVector R = Body->RefAt(B.Arm3[s]);
			Aim(FootAt(B.Arm3[s], Cyc + (s ? .06f : -.04f), Stride, 52.f,
			           FVector(Shoulder.X + 14.f - R.X, -Sg * 16.f, 19.f - R.Z)),
			    G);
		}
		if (Drum > .01f)
		{
			const float H = FMath::Max(0.f, FMath::Sin((MoodTime * 4.f + (s ? 0.f : .5f)) * 2.f * PI));
			Aim(Ches + FVector(47.f + 40.f * (1.f - H), Sg * (15.f + 34.f * (1.f - H)), -6.f + 20.f * (1.f - H)), Drum);
			Pole = FVector(-.2f, Sg * 1.2f, -.2f);
		}
		if (Pick > .01f)
		{
			FVector Dn = GetActorTransform().TransformPosition(FVector(96.f, Sg * 22.f, 0));
			Aim(FVector(96.f, Sg * 22.f, World->Height(Dn.X, Dn.Y) - GetActorLocation().Z + 30.f), Pick);
		}
		const FVector Over = Shoulder + FVector(-16.f, -Sg * 36.f, 112.f), Down(Shoulder.X + 62.f, Sg * 20.f, Shoulder.Z - 92.f);
		if (Heave > .01f || Raise > .01f) Aim(Over, FMath::Max(Heave, Raise));
		if (Hurl > .01f) Aim(Shoulder + FVector(104.f, -Sg * 20.f, 14.f), Hurl);
		if (Slam > .01f) Aim(Down, Slam);
		if (!Goal.Equals(Hand, .5f)) Body->Reach(B.Arm1[s], B.Arm2[s], B.Arm3[s], Goal, Pole, false);
	}
	// breath in the cold
	BreathAt -= Dt * (Run > .3f ? 2.2f : 1.f);
	if (BreathAt <= 0.f && Dt > 0.f)
	{
		BreathAt = 2.1f;
		const ABWGameMode* GM = ABWGameMode::Get(this);
		UBWFx* Fx = UBWFx::Get(this);
		if (Fx && GM && Far < 1700.f && GM->Phase() > EBWPhase::Omen && GM->Phase() < EBWPhase::Daybreak)
			Fx->Puff(GetActorTransform().TransformPosition(Body->At(B.Lip) + FVector(8, 0, -3)), 3, 13.f,
			         FLinearColor(.34f, .37f, .42f), .16f, GetActorForwardVector() * 42.f + FVector(0, 0, 16), 1.3f);
	}
}

void ABWCryptid::PoseMothman(float Dt)
{
	const float Up = FMath::Clamp((FlyGoal - Fly) / 300.f, 0.f, 1.f),
	            Dive = Mood == EBWMood::Charge ? FMath::Clamp(Speed / 900.f, 0.f, 1.f) : 0.f;
	const float Freq = FMath::Lerp(1.55f, 2.7f, Up) * (1.f - .72f * Dive) + Flinch * 2.f;
	Flap += Dt * Freq;
	const float W = Wave(Flap), Amp = FMath::Lerp(34.f, 46.f, Up) * (1.f - .8f * Dive);
	const float Lean = FMath::Clamp(Speed / 1100.f, 0.f, 1.f) * 54.f;
	Body->Shift(B.Pelvis, FVector(0, 0, -W * 13.f + 20.f));
	Body->Turn(B.Pelvis, AX, -Bank);
	Body->Turn(B.Pelvis, AY, Lean - Attack * 66.f - Flinch * 30.f);
	Body->Turn(B.Spine1, AY, W * 3.f);
	Body->Turn(B.Head, AY, -Lean * .7f + LookPitch * .6f + Attack * 40.f);
	Body->Turn(B.Head, AZ, LookYaw * .8f);
	for (int32 s = 0; s < 2; ++s)
	{
		const float Sg = s ? 1.f : -1.f, W2 = Wave(Flap - .16f);
		Body->Turn(B.Wing1[s], AX, Sg * (W * Amp + 8.f + Dive * 14.f));
		Body->Turn(B.Wing1[s], AZ, Sg * (Dive * 42.f - Attack * 22.f));
		Body->Turn(B.Wing2[s], AX, Sg * (W2 * Amp * .75f - 6.f));
		Body->Turn(B.Wing2[s], AZ, Sg * Dive * 34.f);
		Body->Turn(B.Leg1[s], AY, 24.f + W * 6.f - FMath::Max(0.f, Attack) * 86.f);
		Body->Turn(B.Leg2[s], AY, 26.f - Attack * 20.f);
		Body->Turn(B.Leg3[s], AY, 40.f - Attack * 46.f);
	}
	Body->Solve();
}

/** Too tall, and far too still. The head tips slowly over while you look at it; when it comes, it comes in great springing
 * strides, and drops the antlers at the last moment. */
void ABWCryptid::PoseWendigo(float Dt)
{
	const float Run = FMath::Clamp((Speed - 200.f) / 480.f, 0.f, 1.f), Stride = FMath::Lerp(112.f, 300.f, Run),
	            Cyc = Gait / (Stride / .55f), A0 = FMath::Max(0.f, Attack), Low = FMath::Max(0.f, -Attack) / .35f;
	const float Still = Mood == EBWMood::Stalk && Speed < 30.f ? 1.f : 0.f;
	Peek = BW::Ease(Peek, FMath::Clamp(Stared / 4.f, 0.f, 1.f) * Still, 1.6f, Dt);
	const float Sh = Mood == EBWMood::Stunned ? FMath::Sin(Life * 44.f) * 3.f : 0.f;
	const float Br = FMath::Sin(Life * 1.1f), Spring = FMath::Abs(Wave(Cyc));
	// joints that catch and let go: now and then a shudder goes up it
	const float Tic = FMath::Max(0.f, FMath::Sin(Life * .53f + SideSign) - .93f) * 14.f;
	Body->Shift(B.Pelvis, FVector(Attack * 22.f, Wave(Cyc) * -4.f * Blend + Sh,
	                              -6.f - 24.f * Run + Spring * (5.f + 20.f * Run) * Blend - 26.f * Low - Flinch * 12.f));
	Body->Turn(B.Pelvis, AY, 3.f + 24.f * Run + 22.f * Low + A0 * 10.f - Flinch * 14.f);
	Body->Turn(B.Pelvis, AZ, Wave(Cyc) * 9.f * Blend);
	Body->Turn(B.Pelvis, AX, Wave(Cyc) * 3.f * Blend);
	Body->Turn(B.Spine1, AY, 4.f + 8.f * Run + 13.f * Low + A0 * 6.f - Flinch * 16.f + Br * .8f);
	Body->Turn(B.Spine1, AZ, -Wave(Cyc) * 10.f * Blend);
	Body->Turn(B.Spine2, AY, 3.f + 6.f * Run + 7.f * Low - A0 * 12.f + Br * 1.1f);
	Body->Turn(B.Spine2, AZ, -Wave(Cyc) * 7.f * Blend);
	// skull: level and fixed on you, then down between the shoulders, then up through whatever is in front of it
	Body->Turn(B.Neck, AY, -5.f - 22.f * Run + 5.f * Low - A0 * 20.f + LookPitch * .35f);
	Body->Turn(B.Neck, AZ, LookYaw * .45f);
	Body->Turn(B.Head, AZ, LookYaw * .45f + Tic * 6.f);
	Body->Turn(B.Head, AX, SideSign * (38.f * Peek + 6.f * FMath::Sin(Life * .31f) + Tic * 12.f) + Sh * 4.f);
	Body->Turn(B.Head, AY, -12.f * Run + 13.f * Low - A0 * 30.f + LookPitch * .4f + Flinch * 12.f);
	Body->Turn(B.Jaw, AY,
	           4.f + 2.f * Br + 12.f * Peek + (Mood == EBWMood::Charge ? 24.f + 6.f * FMath::Sin(Life * 27.f) : 0.f) + A0 * 26.f +
	               Flinch * 20.f + Tic * 10.f);
	Body->Solve();
	for (int32 s = 0; s < 2; ++s)
	{
		const float Sg = s ? 1.f : -1.f, Sw = Wave(Cyc + (s ? .05f : .55f)) * Blend;
		Foot(B.Leg1[s], B.Leg2[s], B.Leg3[s], Cyc + (s ? .5f : 0.f), Stride, 22.f + 34.f * Run, FVector(1, Sg * .12f, .1f),
		     FVector(-10.f * Run, 0, 0));
		const FVector S = Body->At(B.Arm1[s]);
		const FVector Hang = S + FVector(8.f + Sw * FMath::Lerp(16.f, 26.f, Run) + 34.f * Run, Sg * (15.f + 10.f * Run),
		                                 -101.f + 34.f * Run + 6.f * Peek);
		// one long arm rakes across after the antlers
		const FVector Grab =
		    Mood == EBWMood::Stunned
		        ? Body->At(B.Head) + FVector(20.f, Sg * 17.f, 2.f + Sh)
		        : S + FVector(82.f, Sg * (34.f - 60.f * FMath::Clamp(MoodTime / .4f, 0.f, 1.f)), 22.f - MoodTime * 120.f);
		const float G =
		    Mood == EBWMood::Stunned ? 1.f : FMath::Clamp(FMath::Max(A0, Mood == EBWMood::Windup ? .5f : 0.f), 0.f, 1.f);
		Body->Reach(B.Arm1[s], B.Arm2[s], B.Arm3[s], FMath::Lerp(Hang, Grab, G), FVector(-1.f, Sg * .45f, .1f), false);
	}
}

void ABWCryptid::Steps()
{
	UBWAudio* A = UBWAudio::Get(this);
	if (!A) return;
	const TCHAR* Snd = BW::KindSound(Kind);
	auto Beat = [&](float Len) { return FMath::FloorToInt(Gait / Len) != FMath::FloorToInt(LastGait / Len); };
	if (Kind == EBWKind::Mothman)
	{
		static const float Tau = 1.f;
		if (FMath::FloorToInt(Flap / Tau) != FMath::FloorToInt(LastGait / Tau))
			A->PlayAt(*FString::Printf(TEXT("%s_Step_%d"), Snd, FMath::RandRange(0, 2)), GetActorLocation(), .9f,
			          FMath::FRandRange(.9f, 1.1f), 4500.f);
		LastGait = Flap;
		return;
	}
	const float Len = Kind == EBWKind::Sasquatch
	                      ? Gallop > .5f ? 155.f : FMath::Lerp(96.f, 207.f, FMath::Clamp((Speed - 180.f) / 420.f, 0.f, 1.f))
	                  : Kind == EBWKind::Crawler ? 48.f + Speed * .06f
	                  : Kind == EBWKind::Wendigo ? 101.f + Speed * .19f
	                                             : 70.f + Speed * .1f;
	if (Beat(Len) && Blend > .3f)
	{
		A->PlayAt(*FString::Printf(TEXT("%s_Step_%d"), Snd, FMath::RandRange(0, 2)), GetActorLocation(),
		          Kind == EBWKind::Sasquatch ? (Creeping() ? .28f : 1.f) : .7f, FMath::FRandRange(.92f, 1.08f),
		          Kind == EBWKind::Sasquatch ? 4200.f : 2200.f);
		if (Kind == EBWKind::Sasquatch && Speed > 350.f)
		{
			if (UBWFx* Fx = UBWFx::Get(this)) Fx->Dust(World->Ground(GetActorLocation()), 4, 1.f);
			if (Prey)
				Prey->Shake(.42f *
				            FMath::Clamp(1.f - FVector::Dist(GetActorLocation(), Prey->GetActorLocation()) / 1900.f, 0.f, 1.f));
		}
	}
	LastGait = Gait;
}
