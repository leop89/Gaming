// Two things a cryptid does without a fight: follow you quietly from tree to tree, and die where it is shot.
#include "BWCryptid.h"
#include "BWPoseMesh.h"
#include "BWPlayer.h"
#include "BWWorld.h"
#include "BWAudio.h"
#include "BWFx.h"
#include "BWGameMode.h"
#include "BWTuning.h"

FVector ABWCryptid::HeadAt() const
{
	return Body->NumBones() ? GetActorTransform().TransformPosition(Body->At(B.Head)) + FVector(0, 0, BodyHeight() * .03f)
	                        : GetActorLocation() + FVector(0, 0, BodyHeight() * .9f);
}

// ---------------------------------------------------------------- creeping
/** is the walker looking this way, with nothing in between? */
bool ABWCryptid::Watched(float Dt, const FSense& S)
{
	GlanceAt -= Dt;
	if (GlanceAt > 0.f) return bWatched;
	GlanceAt = .12f;
	const FVector E = Prey->EyeLocation(), To = Chest() - E;
	bWatched = false;
	if ((To.GetSafeNormal() | Prey->AimDirection()) > .80f)
	{
		FHitResult H;
		FCollisionQueryParams Q;
		Q.AddIgnoredActor(Prey);
		bWatched = !GetWorld()->LineTraceSingleByChannel(H, E, HeadAt(), ECC_Visibility, Q);
	}
	return bWatched;
}

/** gone, and standing somewhere else: behind another tree, out of your sight. Only ever done while nobody is looking */
bool ABWCryptid::Relocate()
{
	const FVector P = Prey->GetActorLocation(), F = Prey->AimDirection().GetSafeNormal2D();
	for (int32 i = 0; i < 24; ++i)
	{
		const float A = 180.f + FMath::FRandRange(-1.f, 1.f) * (i < 14 ? 75.f : 118.f);
		const FVector Goal = P + F.RotateAngleAxis(A, FVector::UpVector) * Keep * FMath::FRandRange(.9f, 1.2f);
		FVector C;
		float R = 0.f;
		if (!World->Cover(Goal, 700.f, C, R)) continue;
		const FVector Hide = (C - P).GetSafeNormal2D();
		const float Way = FMath::RandBool() ? 1.f : -1.f;
		const FVector At = World->Ground(C + Hide * (R + Rad * 1.05f) +
		                                 FVector::CrossProduct(FVector::UpVector, Hide) * Way * (R * .55f + 16.f));
		if (FVector::Dist2D(At, P) < 700.f || (Hide | F) > .45f || World->InSafeRoom(At) || World->Blocked(At, Rad * .6f))
			continue;
		SideSign = Way;
		Spot = At;
		SetActorLocationAndRotation(At, (P - At).GetSafeNormal2D().Rotation());
		Vel = FVector::ZeroVector;
		Speed = Peek = 0.f;
		bAtTree = true;
		MoodTime = 0.f;
		return true;
	}
	return false;
}

/** what gives him away: a knock on a trunk far off, a call, muttering, and at the last his breath */
void ABWCryptid::Sign(float Dist)
{
	UBWAudio* A = UBWAudio::Get(this);
	if (!A) return;
	const FVector P = Prey->GetActorLocation(), Me = GetActorLocation();
	const float Pick = FMath::FRand();
	if (Dist < 720.f)
	{
		A->PlayAt(*FString::Printf(TEXT("Sasq_Breath_%d"), FMath::RandRange(0, 1)), HeadAt(), .85f,
		          FMath::FRandRange(.92f, 1.02f), 1100.f);
		return;
	}
	if (Dist < 1500.f && Pick < .45f)
		A->PlayAt(TEXT("Sasq_Mutter"), HeadAt(), .5f, FMath::FRandRange(.88f, 1.02f), 2400.f);
	else if (Pick < .75f)
	{
		// now and then it comes from the other side of you, and there is nothing there
		const FVector At = FMath::FRand() < .3f ? P + (P - Me) * .9f : Me;
		A->PlayAt(*FString::Printf(TEXT("Sasq_Knock_%d"), FMath::RandRange(0, 2)), World->Ground(At, 150.f), .8f,
		          FMath::FRandRange(.9f, 1.08f), 6500.f);
	}
	else
		A->PlayAt(*FString::Printf(TEXT("Snap_%d"), FMath::RandRange(0, 2)), Me, bShy ? .5f : .85f, FMath::FRandRange(.8f, .95f),
		          4200.f);
}

void ABWCryptid::ThinkCreep(float Dt, const FSense& S)
{
	ABWGameMode* GM = ABWGameMode::Get(this);
	const FVector Me = GetActorLocation(), P = Prey->GetActorLocation();
	const bool bSeen = Watched(Dt, S);
	SeenFor = bSeen ? SeenFor + Dt : FMath::Max(0.f, SeenFor - Dt * .7f);
	HiddenFor = bSeen ? 0.f : HiddenFor + Dt;
	const float Walk = T(TEXT("Walk")), Run = T(TEXT("Run"));
	const bool bCould = !bShy && !S.bPreySafe && Cooldown <= 0.f;
	// he takes his time. Only after he has been and gone a few times does he mean it
	const bool bReady = bCould && Visits >= (Diff == 0 ? 4 : Diff == 1 ? 3 : 2);
	const float Closest = bShy ? 2700.f : S.bPreySafe ? 1100.f : bReady ? 330.f : 950.f;
	if (!bSeen && !bSlip) Keep = FMath::Max(Closest, Keep - Dt * TD(TEXT("Creep")) * (bReady ? 2.2f : 1.f));
	if (S.bPreySafe) Keep = FMath::Max(Keep, Closest);

	// right behind you, breathing. Turn round and there he is; or do not, and he loses patience
	const bool bBehind = bReady && !bSeen && S.Dist < 700.f;
	if (bBehind && BehindFor <= 0.f) Sign(S.Dist);
	BehindFor = bBehind ? BehindFor + Dt : FMath::Max(0.f, BehindFor - Dt * .25f);
	const bool bTurned = bReady && bSeen && SeenFor > (S.Dist < 900.f ? .55f : 1.5f) && S.Dist < 1700.f;
	if ((bTurned || BehindFor > 5.5f || (bCould && S.Dist < 340.f)) && GM && GM->MayAttack(this))
	{
		SetMood(EBWMood::Charge);
		ChargeDir = S.Dir;
		ChaseLeft = T(TEXT("Chase"));
		SeenFor = BehindFor = 0.f;
		Visits = 0;
		bSlip = false;
		return;
	}

	// noticed: he holds quite still, then goes. By the time you reach that tree there is nobody behind it
	if (!bSlip && !bReady && bSeen && SeenFor > (bAtTree ? .85f : .40f))
	{
		bSlip = true;
		SlipFor = 0.f;
		if (S.Dist < 2400.f && FMath::RandBool())
			if (UBWAudio* A = UBWAudio::Get(this))
				A->PlayAt(*FString::Printf(TEXT("Sasq_Huff_%d"), FMath::RandRange(0, 1)), HeadAt(), .75f,
				          FMath::FRandRange(.9f, 1.05f), 2600.f);
	}
	if (bSlip)
	{
		SlipFor += Dt;
		const FVector Away = (Me - P).GetSafeNormal2D().RotateAngleAxis(SideSign * 38.f, FVector::UpVector);
		Move(Dt, Away, FMath::Lerp(Walk * 1.3f, Run * .60f, FMath::Clamp(SlipFor / 1.6f, 0.f, 1.f)), 5.f);
		if (HiddenFor > .7f && SlipFor > 1.1f)
		{
			Keep = FMath::Clamp(FMath::FRandRange(1700.f, 2700.f) - 220.f * Visits, 1100.f, 2700.f) * (bShy ? 1.6f : 1.f);
			if (Relocate())
			{
				bSlip = false;
				++Visits;
				SignAt = FMath::FRandRange(3.f, 8.f);
				SeenFor = 0.f;
			}
		}
		return;
	}
	// nobody has looked his way for a while: he moves round to where they might
	if (!bReady && bAtTree && HiddenFor > RestlessAt && S.Dist > 800.f)
	{
		RestlessAt = FMath::FRandRange(12.f, 22.f);
		HiddenFor = 0.f;
		if (Relocate()) ++Visits;
	}

	// where to be: behind you, at the end of its patience, with a trunk to stand behind
	if (MoodTime > (bAtTree ? 3.4f : 1.1f) || FVector::Dist2D(Me, P) < Keep * .55f)
	{
		MoodTime = 0.f;
		const FVector Out = (Me - P).GetSafeNormal2D(), Behind = -Prey->GetActorForwardVector().GetSafeNormal2D();
		const FVector Way = (Out * .8f + Behind * (bSeen ? 0.f : .75f)).GetSafeNormal2D();
		const FVector Goal = P + Way.RotateAngleAxis(SideSign * FMath::FRandRange(4.f, 24.f), FVector::UpVector) * Keep;
		FVector C;
		float R = 0.f;
		if (Keep > 700.f && World->Cover(Goal, 750.f, C, R))
		{
			const FVector Hide = (C - P).GetSafeNormal2D(), Side = FVector::CrossProduct(FVector::UpVector, Hide) * SideSign;
			Spot = World->Ground(C + Hide * (R + Rad * 1.05f) + Side * (R * .55f + 16.f)); // one eye past the bark
		}
		else
			Spot = World->Ground(World->Resolve(Goal, Rad));
		if (FMath::RandRange(0, 5) == 0) SideSign *= -1.f;
	}
	const float Gap = FVector::Dist2D(Me, Spot);
	bAtTree = Gap < 85.f && Keep > 700.f;
	const float Lag = S.Dist - Keep;
	float Pace = bAtTree ? 0.f : FMath::Lerp(Walk * .85f, Run * .66f, FMath::Clamp((Lag - 250.f) / 1100.f, 0.f, 1.f));
	if (bSeen) Pace = 0.f; // caught: stone still, looking back at you
	if (Gap < 60.f) Pace = 0.f;
	Move(Dt, (Spot - Me).GetSafeNormal2D(), Pace, 4.5f);
	SignAt -= Dt;
	if (SignAt <= 0.f && !bSeen)
	{
		SignAt = S.Dist < 720.f ? FMath::FRandRange(3.2f, 5.f) : FMath::FRandRange(8.f, 17.f);
		Sign(S.Dist);
	}
}

// ---------------------------------------------------------------- dying
void ABWCryptid::Die(const FVector& From, const FVector& At)
{
	const FVector Shot = (GetActorLocation() - From).GetSafeNormal2D(), Fwd = GetActorForwardVector();
	const bool bRushing = Speed > 260.f && (Vel | Fwd) > 0.f;
	Voice(TEXT("Hurt"));
	if (Rock && bRockUp) Rock->SetVisibility(false);
	bRockUp = false;
	Mood = EBWMood::Dead;
	MoodTime = 0.f;
	bStatue = false;
	bBack = !bRushing && (Shot | Fwd) < .25f; // standing and hit from the front: over backwards. Running: down on its face
	if (Kind == EBWKind::Mothman) bBack = false;
	FallDir = bBack ? -Fwd : Fwd;
	Sag = FMath::FRandRange(-1.f, 1.f);
	Loll = FMath::RandBool() ? 1.f : -1.f;
	Vel = Vel * (bRushing ? .75f : .2f) + Shot * (bRushing ? 0.f : 60.f);
	Drop = 0.f;
	bDown = bPooled = false;
	Shock = 0.f;
	if (UBWAudio* A = UBWAudio::Get(this)) A->PlayAt(TEXT("Banish"), At, .45f, .7f, 3500.f);
}

void ABWCryptid::ThinkDead(float Dt)
{
	const FVector Me = GetActorLocation();
	FVector New = Me + Vel * Dt;
	Vel *= FMath::Exp(-(Fly > 20.f ? .3f : 3.4f) * Dt);
	New = World->Resolve(New, Rad * .7f);
	if (Fly > 0.f) // shot out of the air
	{
		Drop += 980.f * Dt;
		Fly = FMath::Max(0.f, Fly - Drop * Dt);
		if (Fly > 0.f) MoodTime = FMath::Min(MoodTime, .12f);
	}
	New.Z = World->Height(New.X, New.Y) + Fly;
	SetActorLocation(New);
	Speed = 0.f;
	const float Fall = Kind == EBWKind::Sasquatch      ? 1.15f
	                   : Kind == EBWKind::Wendigo      ? 1.05f
	                   : Kind == EBWKind::Nightcrawler ? .85f
	                   : Kind == EBWKind::Mothman      ? .45f
	                                                   : .5f;
	UBWFx* Fx = UBWFx::Get(this);
	if (!bDown && MoodTime > Fall + .12f)
	{
		bDown = true;
		const bool bBig = Kind == EBWKind::Sasquatch || Kind == EBWKind::Mothman || Kind == EBWKind::Wendigo;
		const FVector C = World->Ground(GetActorLocation() + FallDir * BodyHeight() * .3f);
		if (Fx) Fx->Dust(C, bBig ? 12 : 5, bBig ? 1.6f : .8f);
		if (UBWAudio* A = UBWAudio::Get(this)) A->PlayAt(TEXT("JumpLand"), C, bBig ? 1.6f : 1.f, bBig ? .55f : .8f, 4000.f);
		if (Prey && bBig)
			Prey->Shake(.5f * FMath::Clamp(1.f - FVector::Dist(GetActorLocation(), Prey->GetActorLocation()) / 1600.f, 0.f, 1.f));
	}
	if (bDown && !bPooled && MoodTime > Fall + .7f)
	{
		bPooled = true;
		const FVector C = GetActorTransform().TransformPosition(Body->At(B.Spine2 >= 0 ? B.Spine2 : B.Spine1));
		if (Fx)
			Fx->Stain(World->Ground(C), BodyHeight() * (Kind == EBWKind::Crawler ? .62f : .40f), 9.f, 1.f,
			          FMath::FRand() * 360.f);
	}
	// it lies there until you have moved on
	const float Far = FVector::Dist(GetActorLocation(), Prey->GetActorLocation());
	const bool bAway = ((GetActorLocation() - Prey->GetActorLocation()).GetSafeNormal() | Prey->GetActorForwardVector()) < .2f;
	if ((MoodTime > 20.f && Far > 4500.f) || (MoodTime > 40.f && Far > 900.f && bAway))
	{
		Mood = EBWMood::Gone;
		SetActorHiddenInGame(true);
		SetLifeSpan(.5f);
	}
}

/** Knees go, the weight topples, the body meets the slope it falls on, limbs settle where they land. */
void ABWCryptid::PoseDead(float Dt)
{
	const float t = MoodTime, H = BodyHeight();
	const float Fall = Kind == EBWKind::Sasquatch      ? 1.15f
	                   : Kind == EBWKind::Wendigo      ? 1.05f
	                   : Kind == EBWKind::Nightcrawler ? .85f
	                   : Kind == EBWKind::Mothman      ? .45f
	                                                   : .5f;
	const float Raw = FMath::Clamp((t - .10f) / Fall, 0.f, 1.f), K = FMath::Pow(Raw, 2.3f); // slow at first, then all at once
	const float Knees = FMath::SmoothStep(0.f, .55f, Raw), After = FMath::Max(0.f, t - Fall - .1f);
	const float Bounce = K >= 1.f ? FMath::Exp(-After * 7.f) * FMath::Abs(FMath::Sin(After * 13.f)) : 0.f;
	const float Twitch = After > .5f && After < 4.f
	                         ? FMath::Exp(-(After - .5f) * 1.1f) * FMath::Max(0.f, FMath::Sin(After * 23.f)) *
	                               FMath::Max(0.f, FMath::Sin(After * 3.1f))
	                         : 0.f;
	const FTransform X = GetActorTransform();
	auto Floor = [&](const FVector& L)
	{
		const FVector W = X.TransformPosition(L);
		return World->Height(W.X, W.Y) - GetActorLocation().Z;
	};
	const float Dir = bBack ? -1.f : 1.f;
	const FVector P0 = Body->RefAt(B.Pelvis);
	const bool bCrawl = Kind == EBWKind::Crawler;
	const float Thick = bCrawl                       ? 15.f
	                    : Kind == EBWKind::Sasquatch ? 40.f
	                    : Kind == EBWKind::Mothman   ? 20.f
	                    : Kind == EBWKind::Wendigo   ? 17.f
	                                                 : 13.f;
	const FVector Hip(bCrawl ? 0.f : Dir * P0.Z * .34f * K, bCrawl ? Loll * 14.f * K : 0.f, 0.f);
	const float Lie = Floor(P0 + Hip) + Thick + Bounce * (Kind == EBWKind::Sasquatch ? 7.f : 4.f);
	Body->Shift(B.Pelvis, Hip + FVector(0, 0, (Lie - P0.Z) * FMath::Max(K, Knees * (bCrawl ? .5f : .34f))));
	if (bCrawl)
	{
		Body->Turn(B.Pelvis, FVector(1, 0, 0), Loll * (72.f + 6.f * Sag) * K);
		Body->Turn(B.Spine1, FVector(0, 0, 1), Loll * 16.f * K);
	}
	else
	{
		// tilt with the slope under the head, so nothing sinks in or hangs in the air
		const float Up = H * .45f, Rise = Floor(P0 + Hip + FVector(Dir * Up, 0, 0)) - Floor(P0 + Hip);
		const float Slope = FMath::RadiansToDegrees(FMath::Atan2(Rise, Up));
		Body->Turn(B.Pelvis, FVector(0, 0, 1), Loll * 11.f * K);
		Body->Turn(B.Pelvis, FVector(1, 0, 0), Loll * (bBack ? 7.f : 12.f) * K);
		Body->Turn(B.Pelvis, FVector(0, 1, 0),
		           Dir * ((bBack ? 87.f : 86.f) - Slope) * K + (bBack ? 10.f : 16.f) * Knees * (1.f - K));
		Body->Turn(B.Spine1, FVector(0, 1, 0), (1.f - K) * Knees * 24.f + Dir * 3.f * K);
		Body->Turn(B.Spine1, FVector(0, 0, 1), Sag * 9.f * K);
	}
	Body->Turn(B.Spine2, FVector(0, 0, 1), -Sag * 8.f * K);
	Body->Turn(B.Neck, FVector(0, 1, 0), (1.f - K) * Knees * 20.f - (bBack ? 4.f : 10.f) * K);
	if (bCrawl) Body->Turn(B.Neck, FVector(1, 0, 0), Loll * 20.f * K);
	const bool bHorned = Kind == EBWKind::Wendigo; // the antlers hold the skull up off the ground
	if (bHorned) Body->Turn(B.Neck, FVector(0, 1, 0), (bBack ? 26.f : -30.f) * K);
	if (bHorned) Body->Turn(B.Head, FVector(0, 1, 0), (bBack ? 34.f : -34.f) * K);
	Body->Turn(B.Head, FVector(0, 0, 1), Loll * (bHorned ? 14.f : bCrawl ? 24.f : 58.f) * K + Twitch * 6.f);
	Body->Turn(B.Head, FVector(1, 0, 0), Sag * 14.f * K);
	Body->Turn(B.Jaw, FVector(0, 1, 0), 19.f * Knees);
	if (Kind == EBWKind::Sasquatch)
	{
		Body->Turn(B.Lid, FVector(0, 1, 0), 24.f * K); // half shut
		Body->Shift(B.Lip, FVector(.2f, 0, 1.f) * Knees);
		for (int32 s = 0; s < 2; ++s)
		{
			Body->Turn(B.FingA[s], FVector(1, 0, 0), (s ? -1.f : 1.f) * (14.f + 16.f * Sag));
			Body->Turn(B.FingB[s], FVector(1, 0, 0), (s ? -1.f : 1.f) * 34.f);
		}
	}
	if (Kind == EBWKind::Mothman)
		for (int32 s = 0; s < 2; ++s)
		{
			const float Sg = s ? 1.f : -1.f, Flail = (1.f - K) * FMath::Sin(Life * 21.f + s) * 30.f;
			Body->Turn(B.Wing1[s], FVector(1, 0, 0), Sg * (Flail + 5.f * K) + Twitch * Sg * 14.f);
			Body->Turn(B.Wing1[s], FVector(0, 0, 1), -Sg * (17.f + 6.f * Sag) * K); // pressed flat, not swept up
			Body->Turn(B.Wing2[s], FVector(1, 0, 0), Sg * (6.f * K - Flail * .4f));
			Body->Turn(B.Wing2[s], FVector(0, 0, 1), -Sg * (7.f - 5.f * Sag * Sg) * K);
		}
	Body->Solve();
	const FVector Pel = Body->At(B.Pelvis);
	for (int32 s = 0; s < 2; ++s)
	{
		const float Sg = s ? 1.f : -1.f, Odd = FMath::Frac(FMath::Abs(Sag) * 7.3f + s * .47f); // no two bodies fall alike
		// legs: folding under it, then flung out the other way from the head
		const FVector Hipj = Body->At(B.Leg1[s]), Foot0 = Body->RefAt(B.Leg3[s]);
		const float Leg =
		    FVector::Dist(Body->RefAt(B.Leg1[s]), Body->RefAt(B.Leg2[s])) + FVector::Dist(Body->RefAt(B.Leg2[s]), Foot0);
		FVector Rest = bCrawl ? Hipj + FVector(-Leg * (.35f + .3f * Odd), -Loll * Leg * .45f, 0)
		                      : Hipj + FVector(-Dir * Leg * (.70f + .24f * Odd), Sg * Leg * (.08f + .20f * (1.f - Odd)), 0);
		Rest.Z = Floor(Rest) + (Kind == EBWKind::Sasquatch ? 13.f : 6.f);
		FVector Stand = Foot0;
		Stand.Z += Floor(Foot0);
		Body->Reach(B.Leg1[s], B.Leg2[s], B.Leg3[s], FMath::Lerp(Stand, Rest, K) + FVector(0, 0, Twitch * 5.f),
		            FVector(bCrawl ? .3f : Dir * .15f, Sg * (.35f + .9f * K), 1.f - .55f * K), false);
		if (B.Arm1[s] < 0) continue;
		const FVector Sh = Body->At(B.Arm1[s]), Hand = Body->At(B.Arm3[s]);
		const float Arm = FVector::Dist(Body->RefAt(B.Arm1[s]), Body->RefAt(B.Arm2[s])) +
		                  FVector::Dist(Body->RefAt(B.Arm2[s]), Body->RefAt(B.Arm3[s]));
		FVector Lay = bCrawl ? Sh + FVector(Arm * (.25f + .5f * Odd), -Loll * Arm * .55f, 0)
		                     : Sh + FVector(Dir * Arm * (-.30f + .85f * Odd), Sg * Arm * (.52f + .22f * (1.f - Odd)), 0);
		Lay.Z = Floor(Lay) + (Kind == EBWKind::Sasquatch ? 11.f : 4.f);
		Body->Reach(B.Arm1[s], B.Arm2[s], B.Arm3[s], FMath::Lerp(Hand, Lay, FMath::Clamp(K * 1.25f, 0.f, 1.f)),
		            FVector(-Dir * .3f, Sg, .35f), false);
	}
}
