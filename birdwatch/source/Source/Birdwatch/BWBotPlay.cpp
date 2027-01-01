// How the automatic player plays: finding its way, using things, fighting, and what to do in each part of the story.
#include "BWGuns.h"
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

void ABWBot::LookAt(const FVector& To, float Rate)
{
	const FRotator R = (To - P->EyeLocation()).Rotation(), Cur = C->GetControlRotation();
	const float K = 1.f - FMath::Exp(-Rate * GetWorld()->GetDeltaSeconds());
	const float Lens = FMath::Max(P->Fov / 82.f, .05f);
	P->In.Look =
	    FVector2D(FMath::FindDeltaAngleDegrees(Cur.Yaw, R.Yaw), FMath::FindDeltaAngleDegrees(Cur.Pitch, R.Pitch)) * K / Lens;
}

void ABWBot::GoTo(const FVector& Goal, float Near, bool bRun)
{
	const FVector Me = P->GetActorLocation();
	if (FVector::Dist2D(Me, Goal) < Near)
	{
		P->In.Move = FVector2D::ZeroVector;
		return;
	}
	FVector Next = Goal;
	float Off;
	const EBWPhase Now = GM->Phase();
	const FVector2f In = Range();
	const bool bOut =
	    Now == EBWPhase::WalkBack || Now == EBWPhase::Daybreak || Now == EBWPhase::Escape; // the far end of the loop
	const float M = W->TrailMetres(Me, &Off, In.X, In.Y), G = bOut ? W->TrailLength() : W->TrailMetres(Goal, nullptr, In.X, In.Y);
	// off the trail, out in the field and on the path that leads there
	const bool bField =
	    (Now == EBWPhase::Field || Now == EBWPhase::Storm) && (W->InField(Me, 1.3f) || FVector::Dist2D(Me, Goal) < 1400.f);
	if (FMath::Abs(M - G) > 7.f && !bField && !((bOut || Now == EBWPhase::Ambush) && FVector::Dist2D(Me, Goal) < 2600.f))
	{
		const float Dir = G > M ? 1.f : -1.f;
		Next = W->TrailPoint(M + Dir * (Off > 250.f ? 1.5f : 5.f));
	}
	FVector D = (Next - Me).GetSafeNormal2D();
	if (Unstick > 0.f)
		D = D.RotateAngleAxis(80.f * Strafe, FVector::UpVector);
	else
		for (float A : {0.f, 30.f, -30.f, 60.f, -60.f, 90.f, -90.f})
		{
			const FVector T = D.RotateAngleAxis(A, FVector::UpVector);
			if (!W->Blocked(Me + T * 90.f, 34.f) || W->InSafeRoom(Goal) || W->InSafeRoom(Me))
			{
				D = T;
				break;
			}
		}
	const FRotator Y(0, C->GetControlRotation().Yaw, 0);
	P->In.Move = FVector2D(D | Y.Vector(), D | FRotationMatrix(Y).GetScaledAxis(EAxis::Y));
	P->In.bSprint = bRun && P->In.Move.X > .5f;
	// people jump for no reason, so the automatic player does too
	if (P->In.Move.X > .5f && FMath::FRand() < GetWorld()->GetDeltaSeconds() * .22f) P->In.bJump = true;
	if (FVector::Dist2D(Me, LastPos) < 12.f * GetWorld()->GetDeltaSeconds() * 4)
		Still += GetWorld()->GetDeltaSeconds();
	else
		Still = FMath::Max(0.f, Still - GetWorld()->GetDeltaSeconds());
	if (Still > 1.6f)
	{
		Unstick = .9f;
		Still = 0;
		Strafe *= -1;
	}
	LastPos = Me;
}

FVector2f ABWBot::Range() const
{
	switch (GM->Phase())
	{
	case EBWPhase::ToPond: return FVector2f(0, 300);
	case EBWPhase::ToTape: return FVector2f(150, 420);
	case EBWPhase::Return:
	case EBWPhase::Siege: return FVector2f(390, 560);
	case EBWPhase::Camp:
	case EBWPhase::WalkBack:
	case EBWPhase::Daybreak: return FVector2f(500, 1e9f);
	default: return FVector2f(0, 1e9f);
	}
}

/** walk to something far away, then use it */
void ABWBot::Fetch(EBWItem I)
{
	for (TActorIterator<ABWPickup> It(GetWorld()); It; ++It)
		if (It->Item == I && It->bLive && !It->IsHidden() && !W->InSafeRoom(It->Aim()) &&
		    FVector::Dist2D(It->Aim(), P->GetActorLocation()) > 800.f)
		{
			GoTo(It->Aim(), 500.f, P->Stamina > 3.f);
			Ahead();
			return;
		}
	UseThing(I);
}

/** true while still on the way out of the cabin */
bool ABWBot::LeaveCabin()
{
	const FVector L = FTransform(FRotator(0, W->PlaceYaw(TEXT("cabin")), 0), W->PlaceAt(TEXT("cabin")))
	                      .InverseTransformPosition(P->GetActorLocation());
	if (FMath::Abs(L.X) < 330 && FMath::Abs(L.Y) < 250)
		GoTo(W->In(TEXT("cabin"), FMath::Abs(L.Y) > 40 ? FVector(200, 0, 0) : FVector(660, 0, 0)), 5.f, false);
	else if (L.X > 0 && L.X < 660 && FMath::Abs(L.Y) < 260)
		GoTo(W->In(TEXT("cabin"), FVector(760, 0, 0)), 5.f, false);
	else
		return false;
	Ahead();
	return true;
}

void ABWBot::Enter(const TCHAR* Pl, const FVector& In)
{
	// through the doorway, then to the spot
	const bool bHide = FCString::Strcmp(Pl, TEXT("hide")) == 0;
	const FVector Out = W->In(Pl, bHide ? FVector(-300, 123, 0) : FVector(640, 0, 0)),
	              Mid = W->In(Pl, bHide ? FVector(-60, 118, 0) : FVector(210, 0, 0)), To = W->In(Pl, In),
	              Me = P->GetActorLocation();
	if (W->InSafeRoom(Me))
	{
		GoTo(To, 35.f, false);
		return;
	}
	const FVector L = FTransform(FRotator(0, W->PlaceYaw(Pl), 0), W->PlaceAt(Pl)).InverseTransformPosition(Me);
	const bool bLined = bHide ? L.X < -140 && FMath::Abs(L.Y - 123) < 45 : L.X > 320 && FMath::Abs(L.Y) < 45;
	if (bLined)
		GoTo(Mid, 5.f, false);
	else if (bHide && L.X > -200 && FVector::Dist2D(Me, W->PlaceAt(Pl)) < 700.f)
		GoTo(W->In(Pl, FVector(-330, L.Y > 0 ? 340 : -340, 0)), 5.f, false);
	else
		GoTo(Out, 5.f, FVector::Dist2D(Me, Out) > 900.f);
}

bool ABWBot::UseThing(EBWItem I)
{
	ABWPickup* T = nullptr;
	double Best = 1e12;
	for (TActorIterator<ABWPickup> It(GetWorld()); It; ++It)
		if (It->Item == I && It->bLive && !It->IsHidden())
		{
			const double D = FVector::DistSquared(It->GetActorLocation(), P->GetActorLocation());
			if (D < Best)
			{
				Best = D;
				T = *It;
			}
		}
	if (!T) return false;
	const FVector A = T->Aim();
	const bool bIn = W->InSafeRoom(A);
	if (FVector::Dist2D(P->GetActorLocation(), A) > (bIn ? 125.f : 135.f))
	{
		if (bIn && !W->InSafeRoom(P->GetActorLocation()))
		{
			const bool bH = FVector::Dist2D(A, W->PlaceAt(TEXT("hide"))) < 500;
			Enter(bH ? TEXT("hide") : TEXT("cabin"), bH ? FVector(-20, -60, 0) : FVector(60, 0, 0));
			LookAt(P->EyeLocation() + P->GetActorForwardVector() * 100 + FVector(P->In.Move.X, P->In.Move.Y, 0));
			if (P->GetVelocity().SizeSquared2D() > 400)
				LookAt(P->EyeLocation() + P->GetVelocity().GetSafeNormal2D() * 300.f, 7.f);
			return true;
		}
		GoTo(A, 60.f, false);
	}
	LookAt(A);
	P->In.bUse = P->Looking == T; // look first, then press, as a person does
	if (P->Looking == T && FMath::Fmod(GameTime, .3f) < .05f)
	{
		P->In.bUsePressed = true;
		ItemsUsed.Add((int32)I);
	}
	return true;
}

bool ABWBot::Fight(float Dt)
{
	ABWCryptid* T = nullptr;
	float Best = 1700.f;
	for (TActorIterator<ABWCryptid> It(GetWorld()); It; ++It)
		if (It->IsActive() && !It->bStatue && !It->bShy)
		{
			const float D = FVector::Dist(It->GetActorLocation(), P->GetActorLocation()) * (It->IsAttacking() ? .5f : 1.3f);
			if (D < Best)
			{
				Best = D;
				T = *It;
			}
			StuckTotal += It->Stuck;
			It->Stuck = 0;
			if (It->Mood != EBWMood::Gone) WorstStep = FMath::Max(WorstStep, It->MaxStep);
		}
	if (!T || W->InSafeRoom(P->GetActorLocation()))
	{
		Aimed = 0;
		return false;
	}
	const float D = FVector::Dist(T->GetActorLocation(), P->GetActorLocation());
	const FBWCarry& K = P->Carry;
	const bool bFl = K.bFlareGun && K.Loaded + K.Flares > 0;
	const bool bSmall = T->Kind == EBWKind::Crawler || T->Kind == EBWKind::Nightcrawler;
	// the gun a sensible person would pick at this distance
	auto Has = [&](int32 g) { return K.HasGun(g) && K.GunLoad[g] + K.GunAmmo[BW::Gun(g).Pool] > 0; };
	int32 Gun = -1;
	static const int32 Close[] = {1, 7, 8, 4, 5, 6, 3, 0}, Away[] = {6, 2, 5, 7, 4, 3, 0};
	for (int32 g : D < 750.f ? MakeArrayView(Close) : MakeArrayView(Away))
		if (Gun < 0 && Has(g) && !(g == 0 && D > 1800.f)) Gun = g;
	const bool bGun = Gun >= 0 && (GunMood += FMath::FRandRange(0.f, .02f), FMath::Fmod(GunMood, 2.f) < 1.f);
	const EBWTool Use = bGun                                                ? BW::GunTool(Gun)
	                    : K.Spray > .05f && D < 420.f && bSmall             ? EBWTool::Spray
	                    : bFl && (!bSmall || K.Battery < 25.f || D > 900.f) ? EBWTool::Flare
	                                                                        : EBWTool::Camera;
	if (P->Tool != Use) P->In.Tool = (int32)Use;
	const FVector Miss = FMath::VRand() * (1.f - Skill) * 70.f;
	LookAt(T->Chest() + Miss, 5.f + 6.f * Skill);
	const float Dot = (T->Chest() - P->EyeLocation()).GetSafeNormal() | P->AimDirection();
	FirePause -= Dt;
	Aimed += Dt;
	if (K.bRecorder && GM->SongWait <= 0.f && GM->Phase() < EBWPhase::Siege && D < 900.f && T->IsAttacking() &&
	    FMath::FRand() < Dt * 1.2f)
		P->In.bSong = true;
	if (Use == EBWTool::Flare && K.Loaded == 0) P->In.bReload = true;
	if (bGun)
	{
		P->In.bAim = D > 500.f;
		if (K.GunLoad[Gun] == 0) P->In.bReload = true;
	}
	if (Dot > (Use == EBWTool::Camera ? .93f : bGun && D > 500.f ? .9985f : .995f) && Aimed > .55f - .3f * Skill)
	{
		P->In.bFire = true;
		if (FirePause <= 0.f && (Use != EBWTool::Camera || D < 1100.f))
		{
			P->In.bFirePressed = true;
			FirePause = FMath::FRandRange(.5f, 1.2f) * (1.6f - Skill);
		}
	}
	StrafeAt -= Dt;
	if (StrafeAt <= 0.f)
	{
		StrafeAt = FMath::FRandRange(.8f, 2.f);
		Strafe = FMath::RandBool() ? 1.f : -1.f;
	}
	const bool bDodge = (T->Kind == EBWKind::Sasquatch || T->Kind == EBWKind::Mothman) && T->Mood == EBWMood::Charge && D < 900.f;
	P->In.Move = FVector2D(bDodge ? .2f : D < 500.f ? -1.f : .1f, bDodge ? Strafe : Strafe * .5f);
	return (T->IsAttacking() && D < 1500.f) || D < 550.f; // keep walking past things that only circle
}

void ABWBot::Ahead()
{
	const FBWInput& I = P->In;
	if (P->GetVelocity().SizeSquared2D() > 400.f)
		LookAt(P->EyeLocation() + P->GetVelocity().GetSafeNormal2D() * 400.f, 6.f);
	else if (!I.Move.IsNearlyZero())
	{
		const FRotator Y(0, C->GetControlRotation().Yaw, 0);
		LookAt(P->EyeLocation() + (Y.Vector() * I.Move.X + FRotationMatrix(Y).GetScaledAxis(EAxis::Y) * I.Move.Y) * 400.f, 6.f);
	}
}

void ABWBot::PlayBirds(float Dt)
{
	FBWInput& I = P->In;
	ABWBird* B = nullptr;
	double Best = 1e12;
	for (TActorIterator<ABWBird> It(GetWorld()); It; ++It)
		if (It->Perched() && (GM->Phase() == EBWPhase::Field ? W->InField(It->GetActorLocation()) && !GM->HasFielded(It->Species)
		                                                     : !GM->Run.Species.Contains(It->Species)))
		{
			const double D = FVector::DistSquared(It->GetActorLocation(), P->GetActorLocation());
			if (D < Best)
			{
				Best = D;
				B = *It;
			}
		}
	if (!B) return;
	const float D = FMath::Sqrt(Best);
	if (GM->SeedLeft > 0 && !P->IsAiming() && D < 2400.f && FMath::Fmod(GameTime, 21.f) < Dt) I.bFirePressed = true;
	FHitResult H;
	FCollisionQueryParams Q;
	Q.AddIgnoredActor(P);
	const bool bSee = !GetWorld()->LineTraceSingleByChannel(H, P->EyeLocation(), B->Centre(), ECC_Visibility, Q);
	if (D > 1150.f || (!bSee && D > 560.f))
	{
		GoTo(B->GetActorLocation(), 500.f, false);
		Ahead();
	}
	else
	{
		I.bAim = true;
		LookAt(B->Centre(), 14.f);
		if (P->IsAiming() && P->Focus.Quality < .72f && P->Fov > 8.f && FMath::Fmod(GameTime, .2f) < Dt) I.Zoom = 1.f;
		if (P->Focus.Quality > .55f && FMath::Fmod(GameTime, .8f) < Dt) I.bFirePressed = true;
		if (!bSee) I.Move.Y = .5f * Strafe;
	}
}

void ABWBot::LeaveHide()
{
	if (W->InSafeRoom(P->GetActorLocation()) && W->TrailMetres(P->GetActorLocation()) < 300.f)
	{
		const FVector L = FTransform(FRotator(0, W->PlaceYaw(TEXT("hide")), 0), W->PlaceAt(TEXT("hide")))
		                      .InverseTransformPosition(P->GetActorLocation());
		GoTo(W->In(TEXT("hide"), L.Y < 95 ? FVector(-50, 122, 0) : FVector(-320, 124, 0)), 5.f, false);
	}
	else
	{
		const FVector L = FTransform(FRotator(0, W->PlaceYaw(TEXT("hide")), 0), W->PlaceAt(TEXT("hide")))
		                      .InverseTransformPosition(P->GetActorLocation());
		if (FMath::Abs(L.X) < 420 && FMath::Abs(L.Y) < 330 && L.X < 0)
			GoTo(W->In(TEXT("hide"), FVector(-470, -380, 0)), 5.f, false);
		else
			Enter(TEXT("cabin"), FVector(60, 0, 0));
	}
	Ahead();
}

bool ABWBot::GrabSupplies()
{
	// pick up anything useful close to the path
	const EBWPhase Ph = GM->Phase();
	if (Ph >= EBWPhase::ToCabin && Ph < EBWPhase::Daybreak)
		for (EBWItem X :
		     {EBWItem::Flares, EBWItem::FirstAid, EBWItem::Spray, EBWItem::Battery, EBWItem::RevolverGun, EBWItem::ShotgunGun,
		      EBWItem::RifleGun, EBWItem::Rounds, EBWItem::Shells, EBWItem::RifleRounds, EBWItem::AutoRounds, EBWItem::PistolGun,
		      EBWItem::MagnumGun, EBWItem::LeverRifle, EBWItem::M14Rifle, EBWItem::AK47Gun, EBWItem::MP5Gun})
			for (TActorIterator<ABWPickup> It(GetWorld()); It; ++It)
				if (It->Item == X && It->bLive && !It->IsHidden() &&
				    FVector::Dist2D(It->GetActorLocation(), P->GetActorLocation()) < 420.f &&
				    W->InSafeRoom(It->GetActorLocation()) == W->InSafeRoom(P->GetActorLocation()))
				{
					UseThing(X);
					return true;
				}
	return false;
}

void ABWBot::PlayPhase(EBWPhase Ph, float Dt)
{
	FBWInput& I = P->In;
	switch (Ph)
	{
	case EBWPhase::FirstLight: PlayBirds(Dt); break;
	case EBWPhase::Field:
		if (W->InField(P->GetActorLocation(), .92f))
			PlayBirds(Dt);
		else
		{
			GoTo(W->ToField(P->GetActorLocation()), 60.f, false);
			Ahead();
		}
		break;
	case EBWPhase::Storm:
		if (GM->Cine >= 0.f) // half the players watch it, the rest press E
		{
			I.bUsePressed = Done % 2 == 0 && GM->Cine > 3.f;
			break;
		}
		GoTo(W->PlaceAt(TEXT("hide")), 900.f, true);
		Ahead();
		break;
	case EBWPhase::Omen:
		Enter(TEXT("hide"), FVector(-20, -40, 0));
		I.bSprint = I.Move.X > .5f;
		Ahead();
		break;
	case EBWPhase::Hide:
		if (!UseThing(P->Carry.bTorch ? EBWItem::Logbook : EBWItem::Torch)) UseThing(EBWItem::Logbook);
		break;
	case EBWPhase::ToCabin: LeaveHide(); break;
	case EBWPhase::Cabin:
		if (!P->Carry.bFlareGun)
			UseThing(EBWItem::FlareGun);
		else
			UseThing(EBWItem::Radio);
		break;
	case EBWPhase::ToMast:
		if (LeaveCabin()) break;
		GoTo(W->PlaceAt(TEXT("mast")), 900.f, true);
		Ahead();
		break;
	case EBWPhase::Camp: Fetch(EBWItem::Recorder); break;
	case EBWPhase::ToPond: Fetch(EBWItem::Tape); break;
	case EBWPhase::ToTape: UseThing(EBWItem::Tape); break;
	case EBWPhase::Return:
		if (!LeaveCabin()) Fetch(EBWItem::Deck);
		break;
	case EBWPhase::Daybreak:
		GoTo(W->PlaceAt(TEXT("gate")), 200.f, P->Stamina > 3.f && FMath::Fmod(GameTime, 20.f) < 9.f);
		Ahead();
		break;
	case EBWPhase::Siege:
		if (UseThing(EBWItem::Lever)) break;
		{
			const FVector S = W->In(TEXT("mast"), FVector(520, -30, 0));
			if (FVector::Dist2D(P->GetActorLocation(), S) > 380.f) GoTo(S, 160.f, false);
			C->SetControlRotation(C->GetControlRotation() + FRotator(0, 50.f * Dt, 0));
		}
		break;
	case EBWPhase::Mast:
		UseThing(P->Carry.bKey                                                 ? EBWItem::Lever
		         : (GM->Phase() == EBWPhase::Mast && UseThing(EBWItem::Lever)) ? EBWItem::Lever
		                                                                       : EBWItem::Key);
		break;
	case EBWPhase::WalkBack:
		if (FVector::Dist2D(P->GetActorLocation(), W->PlaceAt(TEXT("gate"))) < 420.f)
			UseThing(EBWItem::GateLock);
		else
		{
			GoTo(W->PlaceAt(TEXT("gate")), 200.f, P->Stamina > 3.f);
			Ahead();
		}
		break;
	case EBWPhase::Ambush:
	{
		const FVector G = W->PlaceAt(TEXT("gate")) + FRotator(0, W->PlaceYaw(TEXT("gate")), 0).Vector() * 700.f;
		if (FVector::Dist2D(P->GetActorLocation(), G) > 420.f) GoTo(G, 200.f, false);
		C->SetControlRotation(C->GetControlRotation() + FRotator(0, 50.f * Dt, 0));
		break;
	}
	case EBWPhase::Escape:
		if (!UseThing(EBWItem::Truck))
		{
			GoTo(W->PlaceAt(TEXT("gate")) + FRotator(0, W->PlaceYaw(TEXT("gate")), 0).Vector() * 300.f, 120.f, true);
			Ahead();
		}
		break;
	default: break;
	}
}

void ABWBot::Play(float Dt)
{
	if (Wild < 75)
	{
		if (Wild < 0)
		{
			MenuProblems = DrillMenus();
			Wild = 0;
		}
		else
			DrillWildly();
		return;
	}
	GameTime += Dt;
	if (P)
	{
		HurtSum += FMath::Max(0.f, LastHealth - P->Carry.Health);
		LastHealth = P->Carry.Health;
	}
	if (!P || !GM->Playing())
	{
		if (C->Page() != EBWPage::End) return;
		if (GM->bWon)
		{
			Report(TEXT("escaped"));
			return;
		}
		if (LastPhase < EBWPhase::Won) ++DiedIn[(int32)LastPhase];
		if (++Deaths >= 6)
		{
			Report(TEXT("gave up after 6 deaths"));
			return;
		}
		C->Menu ? C->Menu->Press(0) : (C->Open(EBWPage::None), GM->Continue());
		return;
	}
	if (GameTime > 3600.f || (GameTime - PhaseStart > 700.f && Deaths == 0))
	{
		Report(*FString::Printf(TEXT("STUCK phase %d trail %.0f m at %.0f,%.0f"), (int32)GM->Phase(),
		                        W->TrailMetres(P->GetActorLocation()), P->GetActorLocation().X, P->GetActorLocation().Y));
		return;
	}
	if (GM->bWon || !P->IsAlive()) return;
	const EBWPhase Ph = GM->Phase();
	if (Ph != LastPhase)
	{
		if (LastPhase != EBWPhase::Lost && (int32)LastPhase <= (int32)EBWPhase::Lost && Deaths == 0)
			PhaseTimes[(int32)LastPhase].Add(GameTime - PhaseStart);
		LastPhase = Ph;
		PhaseStart = GameTime;
	}
	Unstick = FMath::Max(0.f, Unstick - Dt);
	FBWInput& I = P->In;
	I.bAim = I.bUse = I.bFire = I.bSprint = false;
	I.Move = FVector2D::ZeroVector;
	// read a page for a few seconds, then put it away
	if (GM->Note >= 0)
	{
		I.bUsePressed = GM->NoteTime > 3.f && FMath::Fmod(GameTime, .4f) < Dt;
		return;
	}
	if (P->Carry.Health < 48.f && P->Carry.FirstAid > 0 && P->HealT <= 0.f) I.bHeal = true;
	if (Ph > EBWPhase::Omen && Ph != EBWPhase::Daybreak && Ph != EBWPhase::Escape && Fight(Dt)) return;
	if (GrabSupplies()) return;
	if (!ReadIt.Contains((int32)Ph) && (Ph == EBWPhase::Hide || Ph == EBWPhase::Cabin))
	{
		if (GameTime - PhaseStart > 12.f || (UseThing(EBWItem::Note) && P->In.bUsePressed)) ReadIt.Add((int32)Ph);
		if (!ReadIt.Contains((int32)Ph)) return;
	}
	PlayPhase(Ph, Dt);
}
