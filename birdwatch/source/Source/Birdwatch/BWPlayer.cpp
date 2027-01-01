#include "BWPlayer.h"
#include "BWGuns.h"
#include "BWWorld.h"
#include "BWSky.h"
#include "BWItems.h"
#include "BWAudio.h"
#include "BWSave.h"
#include "BWTuning.h"
#include "BWGameMode.h"
#include "Camera/CameraComponent.h"
#include "Components/CapsuleComponent.h"
#include "GameFramework/CharacterMovementComponent.h"
#include "GameFramework/PlayerController.h"
#include "EngineUtils.h"

ABWPlayer::ABWPlayer()
{
	PrimaryActorTick.bCanEverTick = true;
	GetCapsuleComponent()->InitCapsuleSize(32.f, 88.f);
	bUseControllerRotationYaw = true;
	Eye = CreateDefaultSubobject<UCameraComponent>(TEXT("Eye"));
	Eye->SetupAttachment(GetCapsuleComponent());
	Eye->bUsePawnControlRotation = false;
	Eye->SetRelativeLocation(FVector(0, 0, 80));
	UCharacterMovementComponent* M = GetCharacterMovement();
	M->bUseSeparateBrakingFriction = true;
	M->BrakingFriction = 5.f;
	M->GroundFriction = 7.f;
	M->SetWalkableFloorAngle(50.f);
	M->MaxStepHeight = 38.f;
	M->bMaintainHorizontalGroundVelocity = true;
	M->AirControl = .22f;
	M->GravityScale = 1.15f;
	M->NavAgentProps.bCanCrouch = false;
}

ABWPlayer* ABWPlayer::Get(const UObject* O)
{
	UWorld* W = O ? O->GetWorld() : nullptr;
	APlayerController* PC = W ? W->GetFirstPlayerController() : nullptr;
	return PC ? Cast<ABWPlayer>(PC->GetPawn()) : nullptr;
}

FVector ABWPlayer::EyeLocation() const { return Eye->GetComponentLocation(); }

FVector ABWPlayer::AimDirection() const
{ return Controller ? Controller->GetControlRotation().Vector() : GetActorForwardVector(); }

void ABWPlayer::BeginPlay()
{
	Super::BeginPlay();
	World = ABWWorld::Get(this);
	BuildHands();
}

void ABWPlayer::Reset(const FBWCarry& C, const FVector& At, float Yaw)
{
	if (!World) World = ABWWorld::Get(this);
	Carry = C;
	In = FBWInput();
	Tool = Next = EBWTool::Camera;
	Trauma = HurtFlash = ReloadT = HealT = UseHold = Recoil = FlashT = 0.f;
	Switch = 1.f;
	SinceHurt = 99.f;
	Stamina = BWT::F(TEXT("Player.Stamina"));
	bTorch = true;
	bFrozen = false;
	bAiming = bSprinting = bCrouching = false;
	LensGoal = BWT::F(TEXT("Camera.WideFov"));
	Looking = nullptr;
	Raise = 0.f;
	bCaughtBreath = true;
	Spraying(0.f, false);
	GetCharacterMovement()->StopMovementImmediately();
	SetActorLocation(World->Ground(At, 90.f) + (World->InSafeRoom(At) ? FVector(0, 0, 16) : FVector::ZeroVector), false, nullptr,
	                 ETeleportType::TeleportPhysics);
	if (Controller) Controller->SetControlRotation(FRotator(0, Yaw, 0));
}

void ABWPlayer::BeginCine()
{
	bCine = true;
	bCineSkip = false;
	bAiming = bSprinting = bCrouching = false;
	Raise = 0.f;
	Looking = nullptr;
	CineAt = EyeLocation();
	CineLook = Eye->GetComponentRotation();
	GetCharacterMovement()->StopMovementImmediately();
	if (Hands) Hands->SetHiddenInGame(true, true);
}

void ABWPlayer::EndCine(const FVector& At, float Yaw)
{
	bCine = false;
	if (Hands) Hands->SetHiddenInGame(false, true);
	SetActorLocation(World->Ground(At, 90.f), false, nullptr, ETeleportType::TeleportPhysics);
	if (Controller) Controller->SetControlRotation(FRotator(0, Yaw, 0));
	Eye->SetRelativeLocation(FVector(0, 0, 80));
	EyeZ = 168.f;
	Lean = Bob = StepAt = 0.f;
	Switch = 0.f; // the camera comes back up into view
	Next = Tool = EBWTool::Camera;
}

void ABWPlayer::Tick(float Dt)
{
	Super::Tick(Dt);
	if (!World) return;
	if (bCine)
	{
		bCineSkip |= In.bUsePressed;
		In = FBWInput();
		Fov = BW::Ease(Fov, FBWStore::Settings().Fov, 6.f, Dt);
		Eye->SetFieldOfView(Fov);
		Eye->SetWorldLocationAndRotation(CineAt, CineLook);
		Lights(Dt);
		return;
	}
	if (bFrozen || !IsAlive()) In = FBWInput();
	Look(Dt);
	Walk(Dt);
	Body(Dt);
	if (IsAlive() && !bFrozen) Use(Dt);
	Tools(Dt);
	PoseHands(Dt);
	Lights(Dt);
	In.Look = FVector2D::ZeroVector;
	In.bJump = In.bFirePressed = In.bUsePressed = In.bReload = In.bTorch = In.bHeal = In.bSong = false;
	In.Tool = -1;
	In.Zoom = 0.f;
}

void ABWPlayer::Look(float Dt)
{
	if (!Controller) return;
	const float Lens = Fov / BWT::F(TEXT("Camera.BaseFov")); // slower through a long lens, so aiming feels the same at any zoom
	FRotator R = Controller->GetControlRotation();
	R.Yaw += In.Look.X * Lens;
	R.Pitch = FMath::ClampAngle(FRotator::NormalizeAxis(R.Pitch) + In.Look.Y * Lens, -86.f, 86.f);
	R.Roll = 0;
	Controller->SetControlRotation(R);
	Sway = FMath::Lerp(Sway, FVector2D(FMath::Clamp(In.Look.X, -6., 6.), FMath::Clamp(In.Look.Y, -6., 6.)),
	                   1.f - FMath::Exp(-12.f * Dt));
}

void ABWPlayer::Walk(float Dt)
{
	UCharacterMovementComponent* M = GetCharacterMovement();
	const bool bMoving = In.Move.SizeSquared() > .02f;
	bCrouching = In.bCrouch;
	bAiming = In.bAim && Switch >= 1.f && ReloadT <= 0.f && HealT <= 0.f;
	const float Max = BWT::F(TEXT("Player.Stamina"));
	const bool bWant = In.bSprint && In.Move.X > .3f && !bCrouching && !bAiming && HealT <= 0.f;
	bSprinting = bWant && bCaughtBreath && Stamina > 0.f;
	if (bSprinting)
	{
		Stamina -= Dt;
		if (Stamina <= 0.f) bCaughtBreath = false;
	}
	else
	{
		Stamina = FMath::Min(Max, Stamina + Dt * BWT::F(TEXT("Player.StaminaRecover")));
		if (Stamina > Max * .3f) bCaughtBreath = true;
	}
	M->MaxAcceleration = BWT::F(TEXT("Player.Accel"));
	M->BrakingDecelerationWalking = 1300.f;
	M->MaxWalkSpeed = bSprinting   ? BWT::F(TEXT("Player.SprintSpeed"))
	                  : bCrouching ? BWT::F(TEXT("Player.CrouchSpeed"))
	                  : bAiming    ? BWT::F(TEXT("Player.AimSpeed"))
	                               : BWT::F(TEXT("Player.WalkSpeed"));
	if (bMoving && Controller)
	{
		const FRotator Y(0, Controller->GetControlRotation().Yaw, 0);
		const FVector2D D = In.Move.SizeSquared() > 1 ? In.Move.GetSafeNormal() : In.Move;
		AddMovementInput(Y.Vector(), D.X * (D.X < 0 ? .75f : 1.f));
		AddMovementInput(FRotationMatrix(Y).GetScaledAxis(EAxis::Y), D.Y * .88f);
	}
	if (In.bJump && M->IsMovingOnGround() && !bCrouching && !IsAiming() && HealT <= 0.f && Stamina > .4f)
	{
		M->JumpZVelocity = BWT::F(TEXT("Player.JumpSpeed"));
		if (M->DoJump(false))
		{
			Stamina = FMath::Max(0.f, Stamina - BWT::F(TEXT("Player.JumpCost")));
			Dip = -2.5f;
			if (UBWAudio* A = UBWAudio::Get(this)) A->Play(TEXT("JumpUp"), .55f, FMath::FRandRange(.95f, 1.06f));
		}
	}
	SpeedPeak = FMath::Max(SpeedPeak, (float)GetVelocity().Size2D());
	// the valley's rim is the end of the world
	const FVector Me = GetActorLocation();
	const float Rim = 24500.f;
	if (FMath::Abs(Me.X) > Rim || FMath::Abs(Me.Y) > Rim)
		SetActorLocation(FVector(FMath::Clamp(Me.X, -Rim, Rim), FMath::Clamp(Me.Y, -Rim, Rim), Me.Z), false, nullptr,
		                 ETeleportType::TeleportPhysics);
	// nor does anyone go over the locked gate or its fence, jumping or thrown
	if (ABWGameMode* Gm = ABWGameMode::Get(this); Gm && Gm->Phase() < EBWPhase::Escape && !bCine)
	{
		const FVector Inward = FRotator(0, World->PlaceYaw(TEXT("gate")), 0).Vector(), At = GetActorLocation();
		const float Side = (At - World->PlaceAt(TEXT("gate"))) | Inward;
		if (Side < 36.f) SetActorLocation(At + Inward * (36.f - Side), false, nullptr, ETeleportType::TeleportPhysics);
	}
	// last line of defence: if the ground is ever missed, put the player back on it
	const float G = World->Height(GetActorLocation().X, GetActorLocation().Y);
	if (GetActorLocation().Z < G - 60.f)
		SetActorLocation(FVector(GetActorLocation().X, GetActorLocation().Y, G + 92.f), false, nullptr,
		                 ETeleportType::TeleportPhysics);
}

void ABWPlayer::Body(float Dt)
{
	const UBWSettings& S = FBWStore::Settings();
	const float V = GetVelocity().Size2D();
	const bool bGround = GetCharacterMovement()->IsMovingOnGround();
	UBWAudio* A = UBWAudio::Get(this);
	const float Stride = bSprinting ? 128.f : bCrouching ? 62.f : 78.f;
	if (bGround && V > 20.f)
	{
		Bob += V * Dt / Stride;
		if (Bob - StepAt >= 1.f)
		{
			StepAt = Bob;
			if (A)
				A->PlayAt(*FString::Printf(TEXT("Step_%s_%d"), *World->Surface(GetActorLocation()), FMath::RandRange(0, 4)),
				          GetActorLocation() - FVector(0, 0, 80),
				          bSprinting   ? .85f
				          : bCrouching ? .28f
				                       : .5f,
				          FMath::FRandRange(.93f, 1.07f), 1800.f);
		}
	}
	// feet leave the ground, feet meet the ground
	if (!bGround)
	{
		AirT += Dt;
		Fall = FMath::Max(Fall, -(float)GetVelocity().Z);
	}
	else if (AirT > 0.f)
	{
		if (AirT > .18f && A)
		{
			const float Hard = FMath::Clamp(Fall / 600.f, .35f, 1.f);
			Land = Hard;
			for (int32 i = 0; i < 2; ++i)
				A->PlayAt(*FString::Printf(TEXT("Step_%s_%d"), *World->Surface(GetActorLocation()), FMath::RandRange(0, 4)),
				          GetActorLocation() - FVector(0, 0, 80), .75f + .35f * Hard, i ? .82f : .92f, 1800.f);
			A->Play(TEXT("JumpLand"), .6f * Hard, FMath::FRandRange(.95f, 1.05f));
		}
		AirT = Fall = 0.f;
	}
	Dip = BW::Ease(Dip, Land > .02f ? 9.f * Land : 0.f, Land > .02f ? 26.f : 8.f, Dt);
	Land = FMath::Max(0.f, Land - Dt * 7.f);
	SinceHurt += Dt;
	const float RT = BWT::F(TEXT("Player.RegenTo"));
	if (IsAlive() && SinceHurt > 6.f && Carry.Health < RT)
		Carry.Health = FMath::Min(RT, Carry.Health + BWT::F(TEXT("Player.RegenPerSecond")) * Dt);
	HurtFlash = BW::Ease(HurtFlash, 0.f, 1.7f, Dt);
	Trauma = FMath::Max(0.f, Trauma - Dt * 1.5f);
	ShakeT += Dt;
	const float Low = IsAlive() ? FMath::Clamp((40.f - Carry.Health) / 40.f, 0.f, 1.f) : 0.f;
	if (A)
	{
		A->Loop(TEXT("Heartbeat"), Low > .05f ? .35f + .5f * Low : 0.f, .6f, false, 1.f + .35f * Low);
		A->Loop(TEXT("Breath"), !bCaughtBreath ? .55f : Stamina < 2.2f ? .32f : 0.f, .7f);
	}
	if (ABWSky* Sky = ABWSky::Get(this))
	{
		Sky->Hurt = FMath::Max(HurtFlash, Low * .55f);
		Sky->Lens = BW::Ease(Sky->Lens, IsAiming() ? 1.f : 0.f, 9.f, Dt);
		Sky->FocusCm = Focus.bAny ? FVector::Dist(Focus.At, EyeLocation()) : 0.f;
	}
	// camera: eased height, a small step bob, breathing, and shake that the player can switch off
	EyeZ = BW::Ease(EyeZ, !IsAlive() ? 26.f : bCrouching ? 98.f : BWT::F(TEXT("Player.EyeHeight")), IsAlive() ? 9.f : 3.2f, Dt);
	const float K = FMath::Clamp(V / 300.f, 0.f, 1.3f) * (IsAiming() ? .25f : 1.f), Ph = Bob * PI;
	const float Sh = S.bShake ? Trauma * Trauma : 0.f;
	const float Steady = IsAiming() ? (bCrouching ? .05f : .13f) : .20f;
	const FVector Off(0, FMath::Sin(Ph) * 1.1f * K,
	                  EyeZ - 88.f - Dip - FMath::Abs(FMath::Cos(Ph)) * 2.0f * K + FMath::Sin(ShakeT * 1.5f) * .35f);
	Eye->SetRelativeLocation(FMath::Lerp(Eye->GetRelativeLocation(), Off, 1.f - FMath::Exp(-22.f * Dt)));
	Lean = BW::Ease(Lean, IsAlive() ? In.Move.Y * .8f * (IsAiming() ? 0.f : 1.f) : 62.f, IsAlive() ? 5.f : 2.6f, Dt);
	const FRotator C = Controller ? Controller->GetControlRotation() : FRotator::ZeroRotator;
	auto N = [&](float a, float f) { return FMath::PerlinNoise1D(ShakeT * f + a); };
	const float Drift = Steady * (Fov / 82.f + .35f);
	Eye->SetWorldRotation(FRotator(C.Pitch + N(1, 14) * 5.f * Sh + N(9, .55f) * Drift * 2.2f + Recoil * 3.f,
	                               C.Yaw + N(33, 13) * 5.f * Sh + N(40, .5f) * Drift * 2.2f,
	                               Lean + N(70, 12) * 6.f * Sh + FMath::Sin(Ph) * .25f * K));
	const float Base = S.Fov, Goal = IsAiming() ? LensGoal
	                                 : bAiming && BW::GunIndex(Tool) >= 0
	                                     ? GunTune(TEXT("AimFov")) * Base / 82.f
	                                     : Base * (bSprinting ? 1.055f : 1.f) * (bAiming ? .86f : 1.f);
	Fov = BW::Ease(Fov, Goal, IsAiming() ? 13.f : 10.f, Dt);
	Eye->SetFieldOfView(Fov);
}

void ABWPlayer::Use(float Dt)
{
	if (In.bUsePressed)
		if (ABWGameMode* G = ABWGameMode::Get(this); G && G->CloseNote())
		{
			In.bUsePressed = false;
			bUsed = true;
		}
	const FVector E = EyeLocation(), D = AimDirection();
	const float Reach = BWT::F(TEXT("Player.UseReach"));
	ABWPickup* Best = nullptr;
	float Score = .80f;
	for (TActorIterator<ABWPickup> It(GetWorld()); It; ++It)
	{
		const FVector To = It->Aim() - E;
		const float L = To.Size();
		if (L > Reach || It->IsHidden()) continue;
		const float C = (To / FMath::Max(L, 1.f)) | D;
		if (C > Score)
		{
			Score = C;
			Best = *It;
		}
	}
	if (Best != Looking)
	{
		Looking = Best;
		UseHold = 0.f;
		bUsed = true;
	}
	if (!In.bUse) bUsed = false;
	if (!Looking || !Looking->bLive || IsAiming())
	{
		UseHold = 0.f;
		return;
	}
	const float Hold = BWItemDef(Looking->Item).Hold;
	ABWGameMode* GM = ABWGameMode::Get(this);
	if (Hold <= 0.f)
	{
		if (In.bUsePressed && GM)
		{
			bUsed = true;
			GM->UseItem(Looking);
		}
		return;
	}
	if (In.bUse && !bUsed)
	{
		UseHold += Dt / Hold;
		if (UseHold >= 1.f)
		{
			UseHold = 0.f;
			bUsed = true;
			if (GM) GM->UseItem(Looking);
		}
	}
	else
		UseHold = FMath::Max(0.f, UseHold - Dt * 3.f);
}

void ABWPlayer::Hurt(float Amount, const FVector& From, EBWKind By)
{
	if (!IsAlive() || bFrozen || SinceHurt < BWT::F(TEXT("Player.HurtGrace"))) return;
	Carry.Health = FMath::Max(0.f, Carry.Health - Amount);
	SinceHurt = 0.f;
	HurtFlash = 1.f;
	Shake(.45f + Amount * .012f);
	UseHold = 0.f;
	HealT = 0.f;
	const FVector D = (From - GetActorLocation()).GetSafeNormal2D();
	HurtSide = FMath::RadiansToDegrees(FMath::Atan2(D | GetActorRightVector(), D | GetActorForwardVector()));
	LaunchCharacter(-D * (By == EBWKind::Sasquatch ? 1020.f : 330.f) + FVector(0, 0, By == EBWKind::Sasquatch ? 290.f : 60.f),
	                true, true);
	if (UBWAudio* A = UBWAudio::Get(this)) A->Play(IsAlive() ? TEXT("Hurt") : TEXT("Death"));
	if (!IsAlive())
		if (ABWGameMode* GM = ABWGameMode::Get(this)) GM->PlayerDown(By);
}

bool ABWPlayer::Give(EBWItem I, int32 N)
{
	switch (I)
	{
	case EBWItem::Torch:
		Carry.bTorch = true;
		bTorch = true;
		break;
	case EBWItem::FlareGun:
		Carry.bFlareGun = true;
		Carry.Loaded = 1;
		Carry.Flares += N;
		Select(EBWTool::Flare);
		break;
	case EBWItem::Flares: Carry.Flares += N; break;
	case EBWItem::Spray:
	{
		const bool bFirst = Carry.Spray <= 0.f;
		Carry.Spray = FMath::Min(Carry.Spray + 1.f, 2.f);
		if (bFirst && !Carry.bFlareGun) Select(EBWTool::Spray);
		break;
	}
	case EBWItem::FirstAid: Carry.FirstAid = FMath::Min(Carry.FirstAid + N, 5); break;
	case EBWItem::Battery: Carry.Battery = FMath::Min(Carry.Battery + 60.f, 150.f); break;
	case EBWItem::Key: Carry.bKey = true; break;
	case EBWItem::Recorder:
		Carry.bRecorder = true;
		Carry.Tapes |= 1;
		break;
	case EBWItem::Tape: Carry.Tapes |= N; break;
	case EBWItem::RevolverGun:
	case EBWItem::ShotgunGun:
	case EBWItem::RifleGun:
	case EBWItem::PistolGun:
	case EBWItem::MagnumGun:
	case EBWItem::LeverRifle:
	case EBWItem::M14Rifle:
	case EBWItem::AK47Gun:
	case EBWItem::MP5Gun:
	{
		const int32 g = BW::GunOf(I);
		Carry.Guns |= 1 << g;
		Carry.GunLoad[g] = BWT::I(*(FString(BW::Gun(g).Key) + TEXT(".Mag")));
		Carry.GunAmmo[BW::Gun(g).Pool] += N;
		Select(BW::GunTool(g));
		break;
	}
	case EBWItem::Rounds:
	case EBWItem::Shells:
	case EBWItem::RifleRounds:
	case EBWItem::AutoRounds: Carry.GunAmmo[BW::PoolOf(I)] += N; break;
	default: return false;
	}
	return true;
}
