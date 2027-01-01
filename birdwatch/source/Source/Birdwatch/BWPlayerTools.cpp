// The camera, flare gun, bear spray and torch: how they are held, aimed and used.
#include "BWPlayer.h"
#include "BWWorld.h"
#include "BWSky.h"
#include "BWItems.h"
#include "BWBird.h"
#include "BWCryptid.h"
#include "BWAudio.h"
#include "BWFx.h"
#include "BWScore.h"
#include "BWTuning.h"
#include "BWGameMode.h"
#include "BWGuns.h"
#include "Camera/CameraComponent.h"
#include "Components/StaticMeshComponent.h"
#include "Components/SpotLightComponent.h"
#include "Components/PointLightComponent.h"
#include "EngineUtils.h"

static const FVector PumpAt(36, 0, 1.95f), BoltAt(7.f, 0, 4.f), WheelAt(0, 0, 3.3f), HammerAt(-2.6f, 0, 3.2f),
    HingeAt(6.6f, 0, -.6f);

static float Aspect(const UObject* O)
{
	FVector2D S(16, 9);
	if (O->GetWorld()->GetGameViewport()) O->GetWorld()->GetGameViewport()->GetViewportSize(S);
	return S.Y > 1 ? S.X / S.Y : 16.f / 9.f;
}

UStaticMeshComponent* ABWPlayer::Held(const TCHAR* M, USceneComponent* Parent, const FVector& L, const FRotator& R, float S)
{
	UStaticMeshComponent* C = NewObject<UStaticMeshComponent>(this);
	C->SetMobility(EComponentMobility::Movable);
	if (*M) C->SetStaticMesh(ABWWorld::Mesh(M));
	C->SetupAttachment(Parent);
	C->SetRelativeLocationAndRotation(L, R);
	C->SetRelativeScale3D(FVector(S));
	C->SetCollisionEnabled(ECollisionEnabled::NoCollision);
	C->SetCastShadow(false);
	C->bAffectDistanceFieldLighting = false;
	C->RegisterComponent();
	// the sleeve is a model of its own that moves with its hand
	if (FString(M).StartsWith(TEXT("SM_Hand")))
		Held(*FString(M).Replace(TEXT("SM_Hand"), TEXT("SM_Sleeve")), C, FVector::ZeroVector, FRotator::ZeroRotator);
	return C;
}

void ABWPlayer::BuildHands()
{
	auto Rig = [&]()
	{
		USceneComponent* C = NewObject<USceneComponent>(this);
		C->SetMobility(EComponentMobility::Movable);
		C->SetupAttachment(Hands ? Hands.Get() : (USceneComponent*)Eye.Get());
		C->RegisterComponent();
		return C;
	};
	Hands = Rig();
	CamRig = Rig();
	GunRig = Rig();
	SprayRig = Rig();
	TorchRig = Rig();
	// held at both ends: thumbs on the back, a finger on the shutter. These two hands were modelled in place on this camera
	CamMesh = Held(TEXT("SM_Camera"), CamRig, FVector::ZeroVector, FRotator::ZeroRotator);
	Held(TEXT("SM_HandCamR"), CamRig, FVector::ZeroVector, FRotator::ZeroRotator);
	Held(TEXT("SM_HandCamL"), CamRig, FVector::ZeroVector, FRotator::ZeroRotator);
	Held(TEXT("SM_FlareGun"), GunRig, FVector::ZeroVector, FRotator::ZeroRotator);
	Joint(Held(TEXT("SM_HandGunR"), GunRig, FVector(-2.3f, 0, -3.4f), FRotator(-15, 0, 0)), GunRig);
	Muzzle = Held(TEXT(""), GunRig, FVector(14, 0, 3.5f), FRotator::ZeroRotator);
	Held(TEXT("SM_Spray"), SprayRig, FVector(0, 0, -9), FRotator::ZeroRotator);
	Joint(Held(TEXT("SM_HandMidR"), SprayRig, FVector(0, 0, 2.5f), FRotator(-6, -8, 0)), SprayRig);
	Arms.Reset();
	// the arm under the barrel comes forward from the ribs, not straight up from below
	const FVector Under(5, -11, -29), Beside(-28, 16, -26);
	for (int32 g = 0; g < BW::NGuns; ++g)
	{
		const FBWGun& G = BW::Gun(g);
		FHeldGun A;
		USceneComponent* R = Rig();
		A.Rig = R;
		Held(G.Mesh, R, FVector::ZeroVector, FRotator::ZeroRotator);
		if (*G.Slide)
			A.Slide = Held(G.Slide, R,
			               BW::Gun(g).Work == EBWWork::Pump ? PumpAt
			               : G.Work == EBWWork::Bolt        ? BoltAt
			                                                : FVector::ZeroVector,
			               FRotator::ZeroRotator);
		if (*G.Other) A.Other = Held(G.Other, R, FVector::ZeroVector, FRotator::ZeroRotator);
		if (*G.Hammer) A.Hammer = Held(G.Hammer, R, FVector::ZeroVector, FRotator::ZeroRotator);
		A.Grip = Held(G.Grip, R, G.GripAt, FRotator(G.GripPitch, 0, 0));
		Joint(A.Grip.Get(), R);
		if (G.Work == EBWWork::Bolt)
		{
			A.Knob = Held(TEXT("SM_HandSmallR"), R, G.GripAt, FRotator(G.GripPitch, 0, 0));
			Joint(A.Knob.Get(), R, &Beside);
		}
		if (G.bLong)
		{
			const bool bPump = G.Work == EBWWork::Pump;
			Joint(Held(TEXT("SM_HandMidL"), bPump ? (USceneComponent*)A.Slide.Get() : R, bPump ? G.Fore - PumpAt : G.Fore,
			           FRotator(54, 28, 4)),
			      R, &Under);
			// both hands are busy with a long gun, so the torch rides beside the barrel
			Held(TEXT("SM_Torch"), R, G.Torch, FRotator::ZeroRotator, .8f);
		}
		A.Muzzle = Held(TEXT(""), R, G.Muzzle, FRotator::ZeroRotator);
		Arms.Add(A);
	}
	Held(TEXT("SM_Torch"), TorchRig, FVector::ZeroVector, FRotator::ZeroRotator);
	Joint(Held(TEXT("SM_HandSmallL"), TorchRig, FVector(-3.0f, 0, 0), FRotator(62, 16, 0)), TorchRig);
	auto Spot = [&](float In, float Out, float R, FLinearColor C, float Src)
	{
		USpotLightComponent* L = NewObject<USpotLightComponent>(this);
		L->SetMobility(EComponentMobility::Movable);
		L->SetupAttachment(Eye);
		L->SetIntensityUnits(ELightUnits::Candelas);
		L->SetIntensity(0.f);
		L->SetInnerConeAngle(In);
		L->SetOuterConeAngle(Out);
		L->SetAttenuationRadius(R);
		L->SetLightColor(C);
		L->SetSourceRadius(Src);
		L->SetVolumetricScatteringIntensity(.55f);
		L->RegisterComponent();
		return L;
	};
	Torch = Spot(7.f, 27.f, 4200.f, FLinearColor(1.f, .90f, .74f), 1.5f);
	Torch->SetRelativeLocation(FVector(47, -15, -13));
	Flash = Spot(30.f, 48.f, 3200.f, FLinearColor(.88f, .94f, 1.f), 2.f);
	Flash->SetRelativeLocation(FVector(66, 8, 10)); // ahead of the lens, or it bleaches the camera itself
	Fill = NewObject<UPointLightComponent>(this);
	Fill->SetMobility(EComponentMobility::Movable);
	Fill->SetupAttachment(Eye);
	Fill->SetIntensityUnits(ELightUnits::Candelas);
	Fill->SetIntensity(0.f);
	Fill->SetAttenuationRadius(900);
	Fill->SetCastShadows(false);
	Fill->SetLightColor(FLinearColor(1.f, .9f, .75f));
	Fill->SetVolumetricScatteringIntensity(0.f);
	Fill->RegisterComponent();
}

void ABWPlayer::Joint(UStaticMeshComponent* Hand, USceneComponent* Root, const FVector* Elbow)
{
	if (!Hand || !Hand->GetStaticMesh() || Hand->GetNumChildrenComponents() < 1) return;

	// wrist and elbow as each hand was modelled (Tools/gen/props.py)
	struct FPose
	{
		const TCHAR* N;
		FVector W, E;
	};

	static const FPose Poses[] = {{TEXT("Small"), {-7.76, 2.13, -.07}, {-31.26, -7.87, -7.57}},
	                              {TEXT("Mid"), {-8.25, 1.24, -.07}, {-31.75, -8.76, -7.57}},
	                              {TEXT("Gun"), {-7.68, 2.26, -.07}, {-29.18, -6.24, -12.57}},
	                              {TEXT("Long"), {-7.81, 2.04, -.07}, {-27.31, -6.46, -15.07}}};
	const FString Name = Hand->GetStaticMesh()->GetName();
	for (const FPose& P : Poses)
	{
		if (!Name.StartsWith(FString(TEXT("SM_Hand")) + P.N)) continue;
		const FVector Flip(1, Name.EndsWith(TEXT("R")) ? -1 : 1, 1);
		FArm A;
		A.Hand = Hand;
		A.Sleeve = Cast<UStaticMeshComponent>(Hand->GetChildComponent(0));
		A.Root = Root;
		A.Wrist = P.W * Flip;
		A.Native = P.E * Flip;
		A.Rest = Elbow ? *Elbow
		               : Root->GetComponentTransform().InverseTransformPosition(
		                     Hand->GetComponentTransform().TransformPosition(A.Native));
		if (A.Sleeve.IsValid()) Joints.Add(A);
		return;
	}
}

/** the hand goes with the gun; the elbow follows a moment later, and the wrist takes up the difference */
void ABWPlayer::PoseArms(float Dt)
{
	const FTransform Frame = Hands->GetComponentTransform();
	for (FArm& A : Joints)
	{
		UStaticMeshComponent *Hand = A.Hand.Get(), *Sleeve = A.Sleeve.Get();
		if (!Hand || !Sleeve || !A.Root.IsValid()) continue;
		if (!Hand->IsVisible())
		{
			A.bLive = false;
			continue;
		}
		const FTransform T = Hand->GetComponentTransform();
		const FVector W = Frame.InverseTransformPosition(T.TransformPosition(A.Wrist)),
		              N = Frame.InverseTransformPosition(T.TransformPosition(A.Native)),
		              E = Frame.InverseTransformPosition(A.Root->GetComponentTransform().TransformPosition(A.Rest));
		A.Soft = A.bLive ? FMath::Lerp(A.Soft, E, 1.f - FMath::Exp(-11.f * Dt)) : E;
		A.Soft = E + (A.Soft - E).GetClampedToMaxSize(7.f);
		A.bLive = true;
		const FQuat Bend = Frame.GetRotation() * FQuat::FindBetweenVectors(N - W, A.Soft - W) * Frame.GetRotation().Inverse(),
		            R = Bend * T.GetRotation();
		Sleeve->SetWorldLocationAndRotation(T.TransformPosition(A.Wrist) - R.RotateVector(A.Wrist * T.GetScale3D()), R);
	}
}

/** recoil: a blow, then two springs, one for being pushed back and a slower one for the muzzle climbing */
void ABWPlayer::KickSpring(float Dt)
{
	if (Recoil > LastRecoil + .05f)
	{
		const float J = Recoil - LastRecoil;
		KickPV += J * 46.f;
		KickRV += J * 30.f;
		KickSide = FMath::FRandRange(-1.f, 1.f);
	}
	LastRecoil = Recoil;
	for (float Left = FMath::Min(Dt, .1f); Left > 0.f; Left -= .005f)
	{
		const float h = FMath::Min(Left, .005f);
		KickPV += (-KickP * 620.f - KickPV * 34.f) * h;
		KickP += KickPV * h;
		KickRV += (-KickR * 230.f - KickRV * 20.f) * h;
		KickR += KickRV * h;
	}
}

bool ABWPlayer::HasTool(EBWTool T) const
{
	return T == EBWTool::Camera || (T == EBWTool::Flare && Carry.bFlareGun) || (T == EBWTool::Spray && Carry.Spray > 0.f) ||
	       (BW::GunIndex(T) >= 0 && Carry.HasGun(BW::GunIndex(T)));
}

void ABWPlayer::Select(EBWTool T)
{
	if (!HasTool(T) || T == Next || ReloadT > 0.f) return;
	Next = T;
	Switch = 0.f;
	if (UBWAudio* A = UBWAudio::Get(this)) A->Play(TEXT("CamRaise"), .6f);
}

void ABWPlayer::UpdateFocus()
{
	Focus = FBWFocus();
	const FVector E = EyeLocation();
	const FRotator VR = Eye->GetComponentRotation();
	const float Asp = Aspect(this), HH = FMath::Tan(FMath::DegreesToRadians(Fov * .5f)), HV = HH / Asp;
	float Best = 0.f;
	auto Try = [&](AActor* Who, const FVector& At, float Size, const FString& Name)
	{
		const FVector L = VR.UnrotateVector(At - E);
		if (L.X < 40.f) return;
		const float X = L.Y / L.X / HH, Y = L.Z / L.X / HV;
		if (FMath::Abs(X) > 1.f || FMath::Abs(Y) > 1.f) return;
		const float Q = BWScore::Quality(BWScore::Fraction(Size, L.Size(), Fov, Asp), FVector2D(X, Y).Size(),
		                                 BWT::F(TEXT("Camera.MinSize")), BWT::F(TEXT("Camera.GoodSize")));
		const float W = FMath::Max(Q, .02f * (1.f - FVector2D(X, Y).Size()));
		if (W <= Best) return;
		FHitResult H;
		FCollisionQueryParams P;
		P.AddIgnoredActor(this);
		P.AddIgnoredActor(Who);
		if (GetWorld()->LineTraceSingleByChannel(H, E, At, ECC_Visibility, P) && FVector::Dist(H.ImpactPoint, At) > 30.f) return;
		Best = W;
		Focus.bAny = true;
		Focus.Name = Name;
		Focus.Quality = Q;
		Focus.At = At;
		Focus.SizeCm = Size;
	};
	for (TActorIterator<ABWBird> It(GetWorld()); It; ++It)
		if (!It->IsHidden())
		{
			const float Was = Best;
			Try(*It, It->Centre(), It->Size * .8f, It->Species);
			if (Best > Was) Focus.Doing = It->Doing();
		}
	for (TActorIterator<ABWCryptid> It(GetWorld()); It; ++It)
		if (It->Mood != EBWMood::Gone)
			Try(*It, It->GetActorLocation() + FVector(0, 0, It->BodyHeight() * .55f), It->BodyHeight(),
			    FString(TEXT("!")) + BW::KindName(It->Kind));
}

/** how many birds besides the subject are in the frame, big enough to tell and not behind something */
int32 ABWPlayer::Company() const
{
	const FVector E = EyeLocation();
	const FRotator VR = Eye->GetComponentRotation();
	const float Asp = Aspect(this), HH = FMath::Tan(FMath::DegreesToRadians(Fov * .5f)), HV = HH / Asp;
	int32 N = 0;
	for (TActorIterator<ABWBird> It(GetWorld()); It; ++It)
	{
		if (It->IsHidden()) continue;
		const FVector L = VR.UnrotateVector(It->Centre() - E);
		if (L.X < 40.f || FMath::Abs(L.Y / L.X) > HH || FMath::Abs(L.Z / L.X) > HV) continue;
		if (BWScore::Fraction(It->Size * .8f, L.Size(), Fov, Asp) < BWT::F(TEXT("Camera.MinSize")) * .6f) continue;
		FHitResult H;
		FCollisionQueryParams P;
		P.AddIgnoredActor(this);
		if (!GetWorld()->LineTraceSingleByChannel(H, E, It->Centre(), ECC_Visibility, P) ||
		    FVector::Dist(H.ImpactPoint, It->Centre()) < 30.f)
			++N;
	}
	return FMath::Max(0, N - 1);
}

void ABWPlayer::TakePhoto()
{
	if (ShotAt > 0.f) return;
	UBWAudio* A = UBWAudio::Get(this);
	ABWSky* Sky = ABWSky::Get(this);
	ABWGameMode* GM = ABWGameMode::Get(this);
	const bool bDark = Sky && Sky->Night() > .45f;
	const float Cost = BWT::F(TEXT("Camera.FlashCost"));
	ShotAt = BWT::F(TEXT("Camera.ShotDelay"));
	UpdateFocus();
	Focus.Others = Focus.bAny ? Company() : 0;
	const bool bFlash = bDark && Carry.Battery >= Cost;
	if (A)
	{
		A->Play(TEXT("Shutter"));
		if (bDark) A->Play(bFlash ? TEXT("Flash") : TEXT("FlashEmpty"), .9f);
	}
	Recoil = FMath::Max(Recoil, .16f);
	if (bFlash)
	{
		Carry.Battery -= Cost;
		FlashT = 1.f;
		const FVector E = EyeLocation(), D = AimDirection();
		const float R = BWT::F(TEXT("Camera.FlashRange")),
		            Cone = FMath::Cos(FMath::DegreesToRadians(BWT::F(TEXT("Camera.FlashAngle"))));
		for (TActorIterator<ABWCryptid> It(GetWorld()); It; ++It)
		{
			const FVector To = It->Chest() - E;
			const float L = To.Size();
			if (L < R && ((To / L) | D) > Cone)
			{
				FHitResult H;
				FCollisionQueryParams P;
				P.AddIgnoredActor(this);
				if (!GetWorld()->LineTraceSingleByChannel(H, E, It->Chest(), ECC_Visibility, P) && GM)
					GM->HitCryptid(*It, EBWHit::Flash,
					               BWT::D(TEXT("Camera.FlashNerve"), GM ? GM->Difficulty : 0) * FMath::Lerp(1.f, .45f, L / R), E);
			}
		}
	}
	if (GM) GM->PhotoTaken(Focus, bDark && !bFlash);
}

void ABWPlayer::FireFlare()
{
	UBWAudio* A = UBWAudio::Get(this);
	if (ShotAt > 0.f || ReloadT > 0.f) return;
	if (Carry.Loaded <= 0)
	{
		if (Carry.Flares > 0)
			In.bReload = true;
		else
		{
			ShotAt = .35f;
			if (A) A->Play(TEXT("DryFire"));
		}
		return;
	}
	--Carry.Loaded;
	ShotAt = .5f;
	Recoil = 1.f;
	Shake(.34f);
	const FVector E = EyeLocation(), D = Eye->GetForwardVector(), M = Muzzle->GetComponentLocation();
	FHitResult H;
	FCollisionQueryParams P;
	P.AddIgnoredActor(this);
	FVector Aim = E + D * 4000.f;
	if (GetWorld()->LineTraceSingleByChannel(H, E, Aim, ECC_Visibility, P)) Aim = H.ImpactPoint;
	// lift the shot a little so it lands where the dot was, not below it
	const float Fl = FVector::Dist(E, Aim) / BWT::F(TEXT("Flare.Speed"));
	Aim.Z += .5f * BWT::F(TEXT("Flare.Gravity")) * Fl * Fl;
	const FVector From = FVector::Dist(E, Aim) < 130.f ? E : M;
	ABWFlare* F = GetWorld()->SpawnActor<ABWFlare>(From, D.Rotation());
	if (F) F->Fire((Aim - From).GetSafeNormal());
	if (A) A->Play(TEXT("FlareShot"));
	if (UBWFx* Fx = UBWFx::Get(this))
	{
		Fx->Sparks(M, 16, 420.f, FLinearColor(9, 3.f, 1.f), .22f, 2.4f);
		Fx->Puff(M, 5, 22.f, FLinearColor(.5f, .42f, .38f), .32f, D * 120.f);
	}
	FlashT = FMath::Max(FlashT, .35f);
}

float ABWPlayer::GunTune(const TCHAR* Key) const
{
	const int32 g = BW::GunIndex(Tool);
	return g < 0 ? 0.f : BWT::F(*(FString(BW::Gun(g).Key) + TEXT(".") + Key));
}

// A bullet wounds where it lands and a hit to the head counts double. Birds are not in this list at all; they only fly off at
// the noise.
void ABWPlayer::FireGun()
{
	const int32 g = BW::GunIndex(Tool);
	UBWAudio* A = UBWAudio::Get(this);
	if (g < 0 || ShotAt > 0.f || ReloadT > 0.f) return;
	const FBWGun& Gun = BW::Gun(g);
	if (Carry.GunLoad[g] <= 0)
	{
		if (Carry.GunAmmo[Gun.Pool] > 0)
			In.bReload = true;
		else
		{
			bWorkAction = false;
			ShotAt = .35f;
			if (A) A->Play(TEXT("DryFire"));
		}
		return;
	}
	--Carry.GunLoad[g];
	bWorkAction = true;
	Burst = 2;
	SlideT = HammerT = 1.f;
	if (Gun.Work == EBWWork::Self) CasingT = .42f;
	ShotAt = GunTune(TEXT("Delay"));
	const float Kick = GunTune(TEXT("Kick"));
	Recoil = Kick;
	Shake(.26f * Kick);
	const FVector E = EyeLocation(), M = Arms[g].Muzzle->GetComponentLocation();
	const float Loose =
	    GunTune(TEXT("Spread")) * (bAiming ? .08f : 1.f) * (1.f + FMath::Min(1.f, GetVelocity().Size2D() / 300.f));
	const FVector D = FMath::VRandCone(Eye->GetForwardVector(), FMath::DegreesToRadians(Loose));
	const float Far = GunTune(TEXT("Far")), Near = GunTune(TEXT("Near")),
	            Cone = FMath::Tan(FMath::DegreesToRadians(GunTune(TEXT("Cone"))));
	FHitResult H;
	FCollisionQueryParams Q;
	Q.AddIgnoredActor(this);
	const bool bWall = GetWorld()->LineTraceSingleByChannel(H, E, E + D * Far, ECC_Visibility, Q);
	FVector End = bWall ? H.ImpactPoint : E + D * Far;
	ABWGameMode* GM = ABWGameMode::Get(this);
	UBWFx* Fx = UBWFx::Get(this);
	TArray<TPair<double, ABWCryptid*>> Got;
	for (TActorIterator<ABWCryptid> It(GetWorld()); It; ++It)
	{
		if (!It->IsActive()) continue;
		const FVector Lo = It->GetActorLocation() + FVector(0, 0, It->Radius()),
		              Hi = It->GetActorLocation() +
					       FVector(0, 0, FMath::Max(It->BodyHeight() - It->Radius() * .6f, It->Radius() + 5.f));
		FVector P1, P2;
		FMath::SegmentDistToSegmentSafe(E, E + D * Far, Lo, Hi, P1, P2);
		const double L = FVector::Dist(E, P1);
		if (FVector::Dist(P1, P2) > It->Radius() * 1.05f + 6.f + L * Cone) continue;
		FHitResult W;
		if (GetWorld()->LineTraceSingleByChannel(W, E, P2, ECC_Visibility, Q)) continue; // something solid between
		Got.Add({L, *It});
	}
	Got.Sort([](const auto& X, const auto& Y) { return X.Key < Y.Key; });
	if (Cone <= 0.f && Got.Num() > 1) Got.SetNum(1); // one bullet, one creature
	for (const auto& X : Got)
	{
		const float Part =
		    FMath::GetMappedRangeValueClamped(FVector2D(Near, Far), FVector2D(1.f, GunTune(TEXT("FarPart"))), X.Key);
		ABWCryptid* Beast = X.Value;
		// put the wound on the body, not on the line past it
		const FVector Foot = Beast->GetActorLocation(), Top = Foot + FVector(0, 0, Beast->BodyHeight());
		const FVector Core = FMath::ClosestPointOnSegment(E + D * X.Key, Foot, Top);
		FVector Hole = E + D * X.Key;
		Hole = Core + (Hole - Core).GetClampedToMaxSize(Beast->Radius() * .55f) - D * Beast->Radius() * .35f;
		const FVector Skull = Beast->HeadAt();
		const float Miss = FMath::PointDistToLine(Skull, D, E), Size = 8.f + Beast->BodyHeight() * .055f;
		const bool bHead = Miss < Size + X.Key * Cone * .4f;
		if (bHead) Hole = Skull - D * Size * .7f;
		if (GM) GM->HitCryptid(Beast, EBWHit::Gun, GunTune(TEXT("Nerve")) * Part * (bHead ? 2.f : 1.f), E, Hole);
	}
	if (Fx)
	{
		Fx->Puff(M, Gun.Pool == 1 ? 6 : 3, 17.f, FLinearColor(.42f, .40f, .38f), .26f, D * 150.f);
		if (bWall && Got.IsEmpty())
		{
			Fx->Puff(End + H.ImpactNormal * 4.f, 4, 13.f, FLinearColor(.24f, .19f, .14f), .40f, H.ImpactNormal * 90.f);
			Fx->Sparks(End + H.ImpactNormal * 3.f, 4, 200.f, FLinearColor(2.5f, 1.6f, .7f), .16f, 1.6f);
		}
	}
	if (A)
		A->Play(*(Gun.Shots > 1 ? FString::Printf(TEXT("%s_%d"), Gun.Shot, FMath::RandHelper(Gun.Shots)) : FString(Gun.Shot)),
		        1.f, FMath::FRandRange(.985f, 1.015f));
	if (Fx && Gun.Work == EBWWork::Self) // the empty case, spinning away to the right
	{
		const FTransform T = Arms[g].Rig->GetComponentTransform();
		Fx->Brass(T.TransformPosition(FVector(Gun.bLong ? 13.f : 5.f, 1.6f, 5.f)),
		          T.TransformVector(
		              FVector(FMath::FRandRange(-60.f, 10.f), FMath::FRandRange(150.f, 230.f), FMath::FRandRange(130.f, 210.f))));
	}
	FlashT = FMath::Max(FlashT, .30f);
	for (TActorIterator<ABWBird> It(GetWorld()); It; ++It) It->Startle(E);
}

void ABWPlayer::Spraying(float Dt, bool bOn)
{
	UBWAudio* A = UBWAudio::Get(this);
	bOn = bOn && Carry.Spray > 0.f;
	if (bOn != bSprayOn)
	{
		bSprayOn = bOn;
		if (A) A->Loop(TEXT("SprayLoop"), bOn ? .8f : 0.f, .08f);
	}
	if (!bOn) return;
	Carry.Spray = FMath::Max(0.f, Carry.Spray - Dt / BWT::F(TEXT("Spray.Seconds")));
	const FVector E = EyeLocation(), D = Eye->GetForwardVector(),
	              N = SprayRig->GetComponentTransform().TransformPosition(FVector(4, 0, 11));
	if (UBWFx* Fx = UBWFx::Get(this)) Fx->Spray(N, (E + D * 450.f - N).GetSafeNormal(), Dt);
	const float R = BWT::F(TEXT("Spray.Range")), C = FMath::Cos(FMath::DegreesToRadians(BWT::F(TEXT("Spray.Angle"))));
	if (ABWGameMode* GM = ABWGameMode::Get(this))
		for (TActorIterator<ABWCryptid> It(GetWorld()); It; ++It)
		{
			const FVector To = It->Chest() - E;
			const float L = To.Size();
			if (L < R + It->Radius() && ((To / FMath::Max(L, 1.f)) | D) > C)
				GM->HitCryptid(*It, EBWHit::Spray, BWT::F(TEXT("Spray.NervePerSecond")) * Dt, E);
		}
	if (Carry.Spray <= 0.f)
	{
		if (A) A->Loop(TEXT("SprayLoop"), 0.f, .05f);
		bSprayOn = false;
		Select(EBWTool::Camera);
	}
}

void ABWPlayer::Healing(float Dt)
{
	UBWAudio* A = UBWAudio::Get(this);
	if (In.bHeal && Carry.FirstAid > 0 && Carry.Health < 99.f && HealT <= 0.f && ReloadT <= 0.f)
	{
		HealT = 1.35f;
		if (A) A->Play(TEXT("Heal"));
	}
	if (HealT > 0.f)
	{
		HealT -= Dt;
		if (HealT <= 0.f)
		{
			HealT = 0.f;
			--Carry.FirstAid;
			Carry.Health = FMath::Min(BWT::F(TEXT("Player.Health")), Carry.Health + BWT::F(TEXT("Player.HealAmount")));
		}
	}
}

void ABWPlayer::Reloading(float Dt)
{
	if (ReloadT > 0.f)
	{
		ReloadT -= Dt;
		if (ReloadT <= 0.f)
		{
			ReloadT = 0.f;
			const int32 g = BW::GunIndex(Tool);
			if (g >= 0)
			{
				const int32 N = FMath::Min((int32)GunTune(TEXT("Mag")) - Carry.GunLoad[g], Carry.GunAmmo[BW::Gun(g).Pool]);
				Carry.GunLoad[g] += N;
				Carry.GunAmmo[BW::Gun(g).Pool] -= N;
			}
			else if (Carry.Flares > 0)
			{
				--Carry.Flares;
				Carry.Loaded = 1;
			}
		}
	}
}

// Zoom, find what is in the frame, beep once when it is good, and take the picture.
void ABWPlayer::UseCamera(float Dt, bool bBusy)
{
	UBWAudio* A = UBWAudio::Get(this);
	if (IsAiming())
	{
		if (FMath::Abs(In.Zoom) > .01f)
		{
			const float O = LensGoal;
			LensGoal = FMath::Clamp(LensGoal * FMath::Pow(BWT::F(TEXT("Camera.ZoomStep")), -In.Zoom),
			                        BWT::F(TEXT("Camera.TeleFov")), BWT::F(TEXT("Camera.WideFov")));
			if (A && FMath::Abs(O - LensGoal) > .05f) A->Play(TEXT("Zoom"), .5f, 1.f + (O > LensGoal ? .12f : -.08f));
		}
	}
	FocusAt -= Dt;
	if (FocusAt <= 0.f)
	{
		FocusAt = .08f;
		const bool bHad = Focus.bAny && Focus.Quality > 0.f;
		if (IsAiming())
			UpdateFocus();
		else
			Focus = FBWFocus();
		if (!bHad && Focus.bAny && Focus.Quality > 0.f && FocusBeep <= 0.f && A)
		{
			A->Play(TEXT("Focus"), .5f);
			FocusBeep = 1.2f;
		}
	}
	FocusBeep -= Dt;
	if (!In.bFirePressed || bBusy) return;
	ABWGameMode* GM = ABWGameMode::Get(this);
	if (!IsAiming() && GM && BW::Morning(GM->Phase()))
	{
		if (ShotAt <= 0.f && GM->ThrowSeed(EyeLocation() + AimDirection() * 30.f - FVector(0, 0, 18), AimDirection()))
			Recoil = .5f;
		ShotAt = .6f;
		return;
	}
	TakePhoto();
}

void ABWPlayer::Tools(float Dt)
{
	UBWAudio* A = UBWAudio::Get(this);
	ShotAt = FMath::Max(0.f, ShotAt - Dt);
	Recoil = BW::Ease(Recoil, 0.f, 9.f, Dt);
	if (Switch < 1.f)
	{
		const float Old = Switch;
		Switch = FMath::Min(1.f, Switch + Dt / .42f);
		if (Old < .5f && Switch >= .5f)
		{
			Tool = Next;
			Spraying(0.f, false);
		}
	}
	if (!IsAlive())
	{
		Spraying(0.f, false);
		return;
	}
	if (In.Tool >= 0) Select((EBWTool)In.Tool);
	if (In.bTorch && Carry.bTorch)
	{
		bTorch = !bTorch;
		if (A) A->Play(TEXT("TorchClick"));
	}
	if (In.bSong && Carry.bRecorder)
		if (ABWGameMode* GM = ABWGameMode::Get(this)) GM->PlaySong();
	Healing(Dt);
	const float WasRaise = Raise;
	Raise = BW::Ease(Raise, bAiming ? 1.f : 0.f, 14.f, Dt);
	if (IsAiming() && WasRaise < .1f && Raise >= .1f && A) A->Play(TEXT("CamRaise"), .5f);
	Carry.Battery = FMath::Max(Carry.Battery, FMath::Min(100.f, Carry.Battery + BWT::F(TEXT("Camera.BatteryRecover")) * Dt));
	FlashReady = FMath::Clamp(1.f - ShotAt / BWT::F(TEXT("Camera.ShotDelay")), 0.f, 1.f);
	Reloading(Dt);
	if (CasingT > 0.f && (CasingT -= Dt) <= 0.f && A)
		A->Play(*FString::Printf(TEXT("Casing_%d"), FMath::RandHelper(3)), .5f, FMath::FRandRange(.9f, 1.1f));
	const bool bBusy = Switch < 1.f || HealT > 0.f;
	if (Tool == EBWTool::Camera)
		UseCamera(Dt, bBusy);
	else
	{
		Focus = FBWFocus();
		if (Tool == EBWTool::Flare)
		{
			if (In.bFirePressed && !bBusy) FireFlare();
			if (In.bReload && ReloadT <= 0.f && Carry.Loaded == 0 && Carry.Flares > 0 && !bBusy)
			{
				ReloadT = ReloadLen = BWT::F(TEXT("Flare.Reload"));
				if (A) A->Play(TEXT("FlareReload"));
			}
		}
		if (const int32 g = BW::GunIndex(Tool); g >= 0)
		{
			const FBWGun& Gun = BW::Gun(g);
			if ((In.bFirePressed || (Gun.bAuto && In.bFire && Carry.GunLoad[g] > 0)) && !bBusy) FireGun();
			if (In.bReload && ReloadT <= 0.f && ShotAt <= 0.f && Carry.GunLoad[g] < (int32)GunTune(TEXT("Mag")) &&
			    Carry.GunAmmo[Gun.Pool] > 0 && !bBusy)
			{
				ReloadT = ReloadLen = GunTune(TEXT("Reload"));
				if (A) A->Play(Gun.Reload);
			}
		}
	}
	if (Tool == EBWTool::Spray)
		Spraying(Dt, In.bFire && !bBusy);
	else if (bSprayOn)
		Spraying(0.f, false);
}

void ABWPlayer::PoseHands(float Dt)
{
	if (!Hands) return;
	KickSpring(Dt);
	const float V = FMath::Clamp(GetVelocity().Size2D() / 300.f, 0.f, 1.4f), Ph = Bob * PI, T = ShakeT;
	const bool bShow = IsAlive() && !bFrozen;
	const float Drop = Switch < 1.f ? FMath::Sin(Switch * PI) : 0.f,
	            Re = ReloadT > 0.f ? FMath::Sin(FMath::Clamp(1.f - ReloadT / ReloadLen, 0.f, 1.f) * PI) : 0.f,
	            He = HealT > 0.f ? 1.f : 0.f;
	static float HealEase = 0.f;
	HealEase = BW::Ease(HealEase, He, 9.f, Dt);
	const float Run = bSprinting ? 1.f : 0.f;
	static float RunEase = 0.f;
	RunEase = BW::Ease(RunEase, Run, 7.f, Dt);
	const FVector Walk(0, FMath::Sin(Ph) * .9f * V, -FMath::Abs(FMath::Cos(Ph)) * .8f * V + FMath::Sin(T * 1.5f) * .16f);
	Hands->SetRelativeLocation(Walk + FVector(0, -Sway.X * .22f, -Sway.Y * .20f));
	Hands->SetRelativeRotation(FRotator(-Sway.Y * .5f, -Sway.X * .55f, Sway.X * .5f + FMath::Sin(Ph) * .8f * V));
	auto Show = [&](USceneComponent* R, bool b) { R->SetVisibility(b && bShow, true); };
	const ABWGameMode* GM = ABWGameMode::Get(this);
	Show(CamRig, Tool == EBWTool::Camera && !(IsAiming() && Raise > .82f) && !(GM && GM->TakingPicture()));
	Show(GunRig, Tool == EBWTool::Flare);
	Show(SprayRig, Tool == EBWTool::Spray);
	const int32 Gn = BW::GunIndex(Tool);
	for (int32 g = 0; g < Arms.Num(); ++g) Show(Arms[g].Rig.Get(), Gn == g);
	Show(TorchRig, TorchOn() && Tool != EBWTool::Camera && !(Gn >= 0 && BW::Gun(Gn).bLong));
	const FVector Low(0, 0, -26.f * Drop - 24.f * HealEase);
	const float A = Raise;
	CamRig->SetRelativeLocation(FMath::Lerp(FVector(37, 6.5f, -13.6f), FVector(21, .6f, -4.5f), A) + Low +
	                            FVector(-Recoil * 1.5f, 0, -3.f * RunEase));
	CamRig->SetRelativeRotation(FMath::Lerp(FRotator(9, -12, 3), FRotator::ZeroRotator, A) +
	                            FRotator(-14.f * RunEase, -9.f * RunEase, 0));
	GunRig->SetRelativeLocation(FMath::Lerp(FVector(39, 13.5f, -12.5f), FVector(34, 0, -7.3f), A) + Low +
	                            FVector(-KickP * 4.2f, -4.f * Re, KickP * .8f - 7.f * Re - 5.f * RunEase));
	GunRig->SetRelativeRotation(
	    FMath::Lerp(FRotator(1, -3, 0), FRotator::ZeroRotator, A) +
	    FRotator(KickR * 17.f - 32.f * Re - 24.f * RunEase, 18.f * Re - 10.f * RunEase + KickR * KickSide * 2.f, -34.f * Re));
	PoseGuns(Low, Re, RunEase, Dt);
	const float Buzz = bSprayOn ? FMath::Sin(T * 70.f) * .12f : 0.f;
	SprayRig->SetRelativeLocation(FVector(37 + (bSprayOn ? 2.5f : 0.f), 12.5f + Buzz, -14.f - 4.f * RunEase) + Low);
	SprayRig->SetRelativeRotation(FRotator(-3.f - 20.f * RunEase, -5, 3));
	TorchRig->SetRelativeLocation(FVector(31, -17, -16.f - 3.f * RunEase) + FVector(0, 0, -10.f * HealEase - 5.f * Re));
	TorchRig->SetRelativeRotation(FRotator(5 + KickR * 1.6f, 5, 0));
	PoseArms(Dt);
}

void ABWPlayer::PoseGuns(const FVector& Low, float Re, float Run, float Dt)
{
	SlideT = FMath::Max(0.f, SlideT - Dt / .11f);
	HammerT = FMath::Max(0.f, HammerT - Dt / .20f);
	const int32 g = BW::GunIndex(Tool);
	if (!Arms.IsValidIndex(g)) return;
	const FBWGun& G = BW::Gun(g);
	FHeldGun& Mine = Arms[g];
	const float A = Raise, Since = GunTune(TEXT("Delay")) - ShotAt;
	const bool bWork = G.Work != EBWWork::Self && G.Work != EBWWork::Wheel && bWorkAction && ShotAt > 0.f && ReloadT <= 0.f;
	auto Phase = [&](float From, float To) { return bWork ? FMath::SmoothStep(From, To, Since) : 0.f; };
	// after the shot the hands work the action, in time with the clicks recorded in the shot itself
	const float Pumped = G.Work == EBWWork::Pump ? Phase(.40f, .50f) - Phase(.60f, .71f) : 0.f,
	            Reach = G.Work == EBWWork::Bolt ? Phase(.30f, .49f) - Phase(1.06f, 1.22f) : 0.f,
	            Swung = G.Work == EBWWork::Lever ? Phase(.32f, .46f) - Phase(.56f, .72f) : 0.f;
	const float Tip = Pumped + Reach + Swung, Two = G.bLong ? 1.f : 0.f;
	const float P = KickP, R = KickR, Climb = !G.bLong ? 13.f : G.bAuto ? 3.2f : G.Work == EBWWork::Pump ? 6.5f : 4.6f;
	// the gun turns where it is held: a handgun at the wrist, a long gun at the shoulder
	const FRotator Turn(R * Climb - 24.f * Re - 20.f * Run + (G.Work == EBWWork::Pump ? 2.2f : 1.5f) * Tip - 5.f * Swung,
	                    16.f * Re - 16.f * Run + R * KickSide * (G.bLong ? .7f : 2.2f),
	                    -30.f * Re - (G.Work == EBWWork::Bolt ? 13.f : 5.f) * Tip + R * KickSide * (G.bLong ? 1.4f : 3.5f));
	const FVector Swing = G.Pivot - Turn.RotateVector(G.Pivot);
	Mine.Rig->SetRelativeLocation(FMath::Lerp(G.Hip, G.Up, A) + Low + Swing * (1.f - .75f * FMath::Max(Re, Run)) +
	                              FVector(-P * (G.bAuto   ? 3.f
	                                            : G.bLong ? 4.6f
	                                                      : 3.4f) +
	                                          6.f * Reach - 1.5f * Pumped,
	                                      -5.f * Re - 4.f * Reach,
	                                      -8.f * Re - 6.f * Run + FMath::Lerp(1.5f, -3.5f, A) * Reach - Pumped - 1.5f * Swung));
	Mine.Rig->SetRelativeRotation(FMath::Lerp(FRotator(1.5f, -3.f - Two, 0), FRotator::ZeroRotator, A) + Turn);
	WorkAction(Mine, g, Dt);
	// the flash is drawn once the kick has moved the barrel, so it stays on the muzzle
	if (Burst > 0)
	{
		--Burst;
		const FVector M = Mine.Muzzle->GetComponentLocation(), D = Mine.Muzzle->GetForwardVector();
		if (UBWFx* Fx = UBWFx::Get(this))
		{
			const float Big = G.Pool == 1 ? 1.5f : g == BW::GunIndex(EBWTool::Magnum) ? 1.25f : G.bAuto ? .85f : 1.f;
			Fx->Sparks(M + D * 5.f, 5, 50.f, FLinearColor(16, 8.5f, 3.f), .035f, 5.5f * Big);
			Fx->Sparks(M + D * 13.f, 3, 50.f, FLinearColor(12, 5.f, 1.4f), .030f, 3.5f * Big);
			if (Burst == 0) Fx->Sparks(M, 5, 900.f, FLinearColor(9, 4.f, 1.2f), .09f, .8f);
		}
	}
}

/** the piece that moves on each kind of gun, and the hand that moves it */
void ABWPlayer::WorkAction(FHeldGun& A, int32 g, float Dt)
{
	const FBWGun& G = BW::Gun(g);
	const float Since = GunTune(TEXT("Delay")) - ShotAt;
	const bool bWork = bWorkAction && ShotAt > 0.f && ReloadT <= 0.f;
	auto Phase = [&](float From, float To) { return bWork ? FMath::SmoothStep(From, To, Since) : 0.f; };
	auto About = [](UStaticMeshComponent* C, const FVector& Pin, const FRotator& R)
	{ C->SetRelativeLocationAndRotation(Pin - R.RotateVector(Pin), R); };
	if (A.Hammer.IsValid())
		About(A.Hammer.Get(), HammerAt, FRotator(HammerT > .55f ? 0.f : -28.f * FMath::Clamp(HammerT * 3.f, 0.f, 1.f), 0, 0));
	const float Reloaded = ReloadT > 0.f ? 1.f - ReloadT / FMath::Max(ReloadLen, .1f) : 0.f;
	switch (G.Work)
	{
	case EBWWork::Pump:
		if (A.Slide.IsValid())
			A.Slide->SetRelativeLocation(PumpAt - FVector(G.Travel * (Phase(.40f, .50f) - Phase(.60f, .71f)), 0, 0));
		break;
	case EBWWork::Wheel:
	{
		const float Goal = 60.f * (6 - Carry.GunLoad[g]);
		A.Turn = FMath::Abs(Goal - A.Turn) > 90.f ? Goal : FMath::FInterpConstantTo(A.Turn, Goal, Dt, 620.f);
		if (A.Other.IsValid()) About(A.Other.Get(), WheelAt, FRotator(0, 0, A.Turn));
		break;
	}
	case EBWWork::Lever:
	{
		const float Open = Phase(.32f, .46f) - Phase(.56f, .72f);
		const FRotator Down(48.f * Open, 0, 0);
		if (A.Other.IsValid()) About(A.Other.Get(), HingeAt, Down);
		if (A.Slide.IsValid()) A.Slide->SetRelativeLocation(FVector(-G.Travel * Open, 0, 0));
		if (A.Grip.IsValid()) // the fingers stay in the loop
		{
			const FRotator Half(40.f * Open, 0, 0);
			A.Grip->SetRelativeLocationAndRotation(HingeAt + Half.RotateVector(G.GripAt - HingeAt),
			                                       FRotator(G.GripPitch, 0, 0) + Half);
		}
		break;
	}
	case EBWWork::Self:
	{
		// back in an instant, forward a little slower, and it stays back when there is nothing left to load
		const float Blow = SlideT > .7f ? (1.f - SlideT) / .3f : SlideT / .7f;
		const bool bEmpty = Carry.GunLoad[g] <= 0 && Reloaded < .8f && !G.bAuto;
		if (A.Slide.IsValid()) A.Slide->SetRelativeLocation(FVector(-G.Travel * (bEmpty && SlideT < .7f ? .9f : Blow), 0, 0));
		if (A.Other.IsValid()) // the magazine drops out and the next goes in
		{
			const float Out = FMath::SmoothStep(.08f, .24f, Reloaded) - FMath::SmoothStep(.36f, .54f, Reloaded);
			A.Other->SetRelativeLocation(FVector(2.f * Out, 0, -19.f * Out));
		}
		break;
	}
	case EBWWork::Bolt:
	{
		if (!A.Slide.IsValid() || !A.Grip.IsValid() || !A.Knob.IsValid()) break;
		// hand to the knob, up, back, home, down, hand to the stock
		const float Reach = Phase(.30f, .49f) - Phase(1.06f, 1.22f), Lift = Phase(.50f, .59f) - Phase(.99f, 1.06f),
		            Back = Phase(.61f, .74f) - Phase(.85f, .98f);
		const FTransform B(FRotator(0, 0, -62.f * Lift), BoltAt - FVector(G.Travel * Back, 0, 0));
		A.Slide->SetRelativeLocationAndRotation(B.GetLocation(), B.GetRotation());
		// one right hand, two ways of holding: it is swapped as it leaves the stock
		const bool bOnBolt = Reach > .02f;
		if (A.Rig->IsVisible())
		{
			A.Grip->SetVisibility(!bOnBolt, true);
			A.Knob->SetVisibility(bOnBolt, true);
		}
		const FVector Knob = B.TransformPosition(FVector(-9.5f, 3.6f, -3.8f));
		const FQuat Grip = FRotator(20, -20, -35.f - 15.f * Lift).Quaternion();
		A.Knob->SetRelativeLocationAndRotation(FMath::Lerp(G.GripAt, Knob + Grip.RotateVector(FVector(0, 0, -2)), Reach),
		                                       FQuat::Slerp(FRotator(G.GripPitch, 0, 0).Quaternion(), Grip, Reach));
		break;
	}
	}
}

// How far away is whatever the light falls on?
float ABWPlayer::LitDistance(const FVector& Dir) const
{
	const FVector E = EyeLocation();
	float D = 1400.f;
	FHitResult H;
	FCollisionQueryParams Q;
	Q.AddIgnoredActor(this);
	if (GetWorld()->LineTraceSingleByChannel(H, E, E + Dir * D, ECC_Visibility, Q)) D = H.Distance;
	for (TActorIterator<ABWCryptid> It(GetWorld()); It; ++It)
	{
		const FVector To = It->Chest() - E;
		if (It->Mood != EBWMood::Gone && (To.GetSafeNormal() | Dir) > .85f) D = FMath::Min(D, (float)To.Size());
	}
	return FMath::Max(D, 60.f);
}

void ABWPlayer::Lights(float Dt)
{
	if (!Torch) return;
	const FRotator C = Eye->GetComponentRotation();
	TorchLag = FMath::RInterpTo(TorchLag, C, Dt, 13.f);
	ABWSky* Sky = ABWSky::Get(this);
	const float N = Sky ? Sky->Night() : 0.f;
	const float Fl = 1.f + .05f * FMath::PerlinNoise1D(ShakeT * 6.f);
	const bool bOn = TorchOn() && !bFrozen && !bCine && IsAlive();
	// eyes and cameras adapt: close things are lit gently, so a pale face at arm's length is not a white blot
	const float Near = LitDistance(C.Vector());
	LightReach = BW::Ease(LightReach, Near, 9.f, Dt);
	Torch->SetIntensity(bOn ? 80.f * FMath::Clamp(FMath::Pow(LightReach / 1000.f, 1.25f), .11f, 1.f) * Fl : 0.f);
	Torch->SetWorldRotation(TorchLag);
	// beside a long barrel the beam starts past the front sight, or it bleaches the sight white
	const int32 Gn = BW::GunIndex(Tool);
	float Ahead = 47.f;
	if (Gn >= 0 && BW::Gun(Gn).bLong && Arms.IsValidIndex(Gn) && Arms[Gn].Muzzle.IsValid())
		Ahead = FMath::Max(
		    Ahead, Eye->GetComponentTransform().InverseTransformPosition(Arms[Gn].Muzzle->GetComponentLocation()).X + 7.f);
	Torch->SetRelativeLocation(FVector(FMath::Min(Ahead, FMath::Max(LightReach - 22.f, 40.f)), -15, -13));
	Fill->SetIntensity(bOn && N > .5f ? BW::GunIndex(Tool) >= 0 ? BW::Gun(BW::GunIndex(Tool)).bLong ? .075f : .05f : .035f : 0.f);
	FlashT = BW::Ease(FlashT, 0.f, 11.f, Dt);
	if (FlashT < .004f) FlashT = 0.f;
	Flash->SetIntensity(FlashT > 0.f ? 950.f * FlashT * FlashT * FMath::Clamp(LightReach / 700.f, .22f, 1.f) : 0.f);
	if (UBWFx* Fx = UBWFx::Get(this)) Fx->Air(EyeLocation(), C.Vector(), N, Dt);
}
