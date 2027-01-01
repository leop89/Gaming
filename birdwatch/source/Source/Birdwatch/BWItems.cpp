#include "BWItems.h"
#include "BWGuns.h"
#include "BWWorld.h"
#include "BWFx.h"
#include "BWAudio.h"
#include "BWCryptid.h"
#include "BWGameMode.h"
#include "BWPlayer.h"
#include "BWTuning.h"
#include "BWSave.h"
#include "Components/StaticMeshComponent.h"
#include "Components/PointLightComponent.h"
#include "Components/AudioComponent.h"
#include "EngineUtils.h"

const FBWItemDef& BWItemDef(EBWItem I)
{
	static const FBWItemDef D[] = {
	    {EBWItem::Torch, TEXT("SM_Torch"), TEXT("Torch"), TEXT("Take torch"), 0, true, TEXT("KeyItem")},
	    {EBWItem::FlareGun, TEXT("SM_FlareGun"), TEXT("Flare gun"), TEXT("Take flare gun"), 0, true, TEXT("KeyItem")},
	    {EBWItem::Flares, TEXT("SM_FlareBox"), TEXT("Flares"), TEXT("Take flares"), 0, true, TEXT("Pickup")},
	    {EBWItem::Spray, TEXT("SM_Spray"), TEXT("Bear spray"), TEXT("Take bear spray"), 0, true, TEXT("Pickup")},
	    {EBWItem::FirstAid, TEXT("SM_FirstAid"), TEXT("First aid kit"), TEXT("Take first aid kit"), 0, true, TEXT("Pickup")},
	    {EBWItem::Battery, TEXT("SM_Battery"), TEXT("Flash batteries"), TEXT("Take flash batteries"), 0, true, TEXT("Battery")},
	    {EBWItem::Key, TEXT("SM_KeySet"), TEXT("Gate key and radio"), TEXT("Take gate key and radio"), 0, true, TEXT("KeyItem")},
	    {EBWItem::Logbook, TEXT("SM_Logbook"), TEXT("Logbook"), TEXT("Write in logbook (save)"), 0, false, TEXT("Page")},
	    {EBWItem::Radio, TEXT(""), TEXT("Radio"), TEXT("Use radio"), 0, false, TEXT("RadioOpen")},
	    {EBWItem::Lever, TEXT(""), TEXT("Generator switch"), TEXT("Hold to start generator"), 1.6f, false, TEXT("Lever")},
	    {EBWItem::GateLock, TEXT(""), TEXT("Gate chain"), TEXT("Hold to unlock gate"), 2.2f, false, TEXT("ChainRattle")},
	    {EBWItem::Truck, TEXT(""), TEXT("Ranger's truck"), TEXT("Get in"), 0, false, TEXT("Door")},
	    {EBWItem::RevolverGun, TEXT("SM_Revolver"), TEXT("Revolver"), TEXT("Take revolver"), 0, true, TEXT("KeyItem")},
	    {EBWItem::ShotgunGun, TEXT("SM_Shotgun"), TEXT("Shotgun"), TEXT("Take shotgun"), 0, true, TEXT("KeyItem")},
	    {EBWItem::RifleGun, TEXT("SM_Rifle"), TEXT("Bolt rifle"), TEXT("Take bolt rifle"), 0, true, TEXT("KeyItem")},
	    {EBWItem::Rounds, TEXT("SM_RoundBox"), TEXT("Handgun rounds"), TEXT("Take handgun rounds"), 0, true, TEXT("Pickup")},
	    {EBWItem::Shells, TEXT("SM_ShellBox"), TEXT("Shotgun shells"), TEXT("Take shotgun shells"), 0, true, TEXT("Pickup")},
	    {EBWItem::RifleRounds, TEXT("SM_RifleBox"), TEXT("Rifle rounds"), TEXT("Take rifle rounds"), 0, true, TEXT("Pickup")},
	    {EBWItem::Note, TEXT("SM_Page"), TEXT("Handwritten page"), TEXT("Read"), 0, false, TEXT("Page")},
	    {EBWItem::Recorder, TEXT("SM_Recorder"), TEXT("Hale's tape recorder"), TEXT("Take tape recorder"), 0, true,
		 TEXT("KeyItem")},
	    {EBWItem::Tape, TEXT("SM_Tape"), TEXT("Tape"), TEXT("Take tape"), 0, true, TEXT("KeyItem")},
	    {EBWItem::Deck, TEXT(""), TEXT("Mast speakers"), TEXT("Hold to play the tapes from the mast"), 2.0f, false,
		 TEXT("Lever")},
	    {EBWItem::PistolGun, TEXT("SM_Colt"), TEXT("1911 pistol"), TEXT("Take 1911 pistol"), 0, true, TEXT("KeyItem")},
	    {EBWItem::MagnumGun, TEXT("SM_Eagle"), TEXT("Desert Eagle"), TEXT("Take Desert Eagle"), 0, true, TEXT("KeyItem")},
	    {EBWItem::LeverRifle, TEXT("SM_LeverGun"), TEXT("Lever rifle"), TEXT("Take lever rifle"), 0, true, TEXT("KeyItem")},
	    {EBWItem::M14Rifle, TEXT("SM_M14"), TEXT("M14 rifle"), TEXT("Take M14 rifle"), 0, true, TEXT("KeyItem")},
	    {EBWItem::AK47Gun, TEXT("SM_Kalash"), TEXT("AK-47"), TEXT("Take AK-47"), 0, true, TEXT("KeyItem")},
	    {EBWItem::MP5Gun, TEXT("SM_Heckler"), TEXT("MP5"), TEXT("Take MP5"), 0, true, TEXT("KeyItem")},
	    {EBWItem::AutoRounds, TEXT("SM_AutoBox"), TEXT("Automatic rounds"), TEXT("Take automatic rounds"), 0, true,
		 TEXT("Pickup")}};
	static_assert(UE_ARRAY_COUNT(D) == (int32)EBWItem::Count, "one row for each item");
	return D[(int32)I];
}

ABWPickup::ABWPickup()
{
	PrimaryActorTick.bCanEverTick = true;
	RootComponent = CreateDefaultSubobject<USceneComponent>(TEXT("Root"));
	Mesh = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("Mesh"));
	Mesh->SetupAttachment(RootComponent);
	Mesh->SetCollisionEnabled(ECollisionEnabled::NoCollision);
}

void ABWPickup::Setup(EBWItem I, int32 InId, int32 N)
{
	Item = I;
	Id = InId;
	Amount = N;
	const FBWItemDef& D = BWItemDef(I);
	if (*D.Mesh) Mesh->SetStaticMesh(ABWWorld::Mesh(D.Mesh));
	// some things lie on their side
	if (I == EBWItem::Torch) { Mesh->SetRelativeLocation(FVector(0, 0, 2.4f)); }
	if (I == EBWItem::FlareGun)
	{
		Mesh->SetRelativeRotation(FRotator(0, 0, 90));
		Mesh->SetRelativeLocation(FVector(0, 0, 2.1f));
	}
	if (const int32 g = BW::GunOf(I); g >= 0)
	{
		Mesh->SetRelativeRotation(FRotator(0, 0, 90));
		Mesh->SetRelativeLocation(FVector(0, 0, 2.0f));
		auto Part = [this](const TCHAR* N, const FVector& At)
		{
			UStaticMeshComponent* P = NewObject<UStaticMeshComponent>(this);
			P->SetupAttachment(Mesh);
			P->SetStaticMesh(ABWWorld::Mesh(N));
			P->SetRelativeLocation(At);
			P->SetCollisionEnabled(ECollisionEnabled::NoCollision);
			P->RegisterComponent();
		};
		const FBWGun& G = BW::Gun(g);
		if (*G.Slide)
			Part(G.Slide, G.Work == EBWWork::Pump   ? FVector(36, 0, 1.95f)
			              : G.Work == EBWWork::Bolt ? FVector(7, 0, 4)
			                                        : FVector::ZeroVector);
		if (*G.Other) Part(G.Other, FVector::ZeroVector);
		if (*G.Hammer) Part(G.Hammer, FVector::ZeroVector);
	}
	GlintAt = FMath::FRand() * 2.f;
}

FVector ABWPickup::Aim() const { return Mesh->GetStaticMesh() ? Mesh->Bounds.Origin : GetActorLocation(); }

FString ABWPickup::Prompt() const
{
	if (!bLive) return Why;
	return BWItemDef(Item).Verb;
}

void ABWPickup::Tick(float Dt)
{
	Super::Tick(Dt);
	GlintAt -= Dt;
	if (GlintAt <= 0.f && bLive)
	{
		GlintAt = 2.1f;
		ABWPlayer* P = ABWPlayer::Get(this);
		if (P && FVector::Dist(P->GetActorLocation(), GetActorLocation()) < 1700.f)
			if (UBWFx* F = UBWFx::Get(this))
				F->Glint(Aim() + (P->EyeLocation() - Aim()).GetSafeNormal() * 9.f + FVector(0, 0, 4));
	}
}

ABWFlare::ABWFlare()
{
	PrimaryActorTick.bCanEverTick = true;
	RootComponent = CreateDefaultSubobject<USceneComponent>(TEXT("Root"));
	Mesh = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("Mesh"));
	Mesh->SetupAttachment(RootComponent);
	Mesh->SetCollisionEnabled(ECollisionEnabled::NoCollision);
	Mesh->SetCastShadow(false);
	Light = CreateDefaultSubobject<UPointLightComponent>(TEXT("Light"));
	Light->SetupAttachment(RootComponent);
	Light->SetRelativeLocation(FVector(0, 0, 14));
	Light->SetIntensityUnits(ELightUnits::Candelas);
	Light->SetIntensity(0.f);
	Light->SetAttenuationRadius(3600);
	Light->SetLightColor(FLinearColor(1.f, .16f, .07f));
	Light->SetVolumetricScatteringIntensity(2.4f);
}

void ABWFlare::Fire(const FVector& Dir)
{
	Mesh->SetStaticMesh(ABWWorld::Mesh(TEXT("SM_Flare")));
	Vel = Dir * BWT::F(TEXT("Flare.Speed"));
	Burn = BWT::F(TEXT("Flare.BurnSeconds"));
	if (UBWAudio* A = UBWAudio::Get(this)) Hiss = A->LoopOn(TEXT("FlareBurn"), RootComponent, .75f, 3200, false);
}

void ABWFlare::Land(const FVector& At, ABWCryptid* Struck)
{
	ABWGameMode* GM = ABWGameMode::Get(this);
	const float Splash = BWT::F(TEXT("Flare.Splash")), Nerve = BWT::F(TEXT("Flare.Nerve"));
	if (UBWFx* F = UBWFx::Get(this))
	{
		F->Sparks(At, 46, 620.f, FLinearColor(9, 2.0f, .6f), .8f, 3.2f);
		F->Puff(At, 9, 60.f, FLinearColor(.5f, .16f, .10f), .42f);
	}
	for (TActorIterator<ABWCryptid> It(GetWorld()); It; ++It)
	{
		const float D = FVector::Dist(It->Chest(), At);
		const bool bHit = *It == Struck;
		if ((bHit || D < Splash) && GM) GM->HitCryptid(*It, EBWHit::Flare, bHit ? Nerve : Nerve * .55f * (1.f - D / Splash), At);
	}
	if (Struck || FMath::Abs(Vel.Z) < 0.f) Vel = FVector(0, 0, -200);
}

void ABWFlare::Flight(float Dt)
{
	ABWWorld* W = ABWWorld::Get(this);
	UBWFx* Fx = UBWFx::Get(this);
	Vel.Z -= BWT::F(TEXT("Flare.Gravity")) * Dt;
	const FVector A = GetActorLocation();
	FVector E = A + Vel * Dt;
	ABWCryptid* Got = nullptr;
	double Best = 1e9;
	for (TActorIterator<ABWCryptid> It(GetWorld()); It; ++It)
		if (It->IsActive())
		{
			const FVector Lo = It->GetActorLocation() + FVector(0, 0, It->Radius()),
			              Hi = It->GetActorLocation() +
						       FVector(0, 0, FMath::Max(It->BodyHeight() - It->Radius() * .6f, It->Radius() + 5.f));
			FVector P1, P2;
			FMath::SegmentDistToSegmentSafe(A, E, Lo, Hi, P1, P2);
			if (FVector::Dist(P1, P2) < It->Radius() * 1.12f + 12.f && FVector::Dist(A, P1) < Best)
			{
				Best = FVector::Dist(A, P1);
				Got = *It;
				E = P1;
			}
		}
	FHitResult H;
	FCollisionQueryParams Q;
	Q.AddIgnoredActor(this);
	Q.AddIgnoredActor(ABWPlayer::Get(this));
	const bool bWall = GetWorld()->LineTraceSingleByChannel(H, A, E, ECC_Visibility, Q);
	if (bWall)
	{
		E = H.ImpactPoint + H.ImpactNormal * 3.f;
		Got = nullptr;
	}
	SetActorLocationAndRotation(E, Vel.Rotation() + FRotator(-90, 0, 0));
	if (Fx)
	{
		Fx->Puff(E, 1, 18.f, FLinearColor(.42f, .15f, .11f), .34f, FVector(0, 0, 20), 1.6f);
		Fx->Sparks(E, 2, 160.f, FLinearColor(8, 1.8f, .5f), .35f, 2.4f);
	}
	if (bWall || Got)
	{
		Land(E, Got);
		bStuck = true;
	}
	else if (E.Z < W->Height(E.X, E.Y))
	{
		E.Z = W->Height(E.X, E.Y) + 3.f;
		SetActorLocation(E);
		Land(E, nullptr);
		bStuck = true;
	}
}

void ABWFlare::Smoulder(float Dt, float Fade)
{
	ABWWorld* W = ABWWorld::Get(this);
	UBWFx* Fx = UBWFx::Get(this);
	// drop to the ground after hitting a creature or a trunk
	FVector P = GetActorLocation();
	const float G = W->Height(P.X, P.Y) + 3.f;
	if (P.Z > G + 1.f && !W->InSafeRoom(P))
	{
		P.Z = FMath::Max(G, P.Z - 420.f * Dt);
		SetActorLocation(P);
	}
	PuffAt -= Dt;
	if (PuffAt <= 0.f && Fx)
	{
		PuffAt = .07f;
		Fx->Sparks(P + FVector(0, 0, 8), 2, 150.f, FLinearColor(9, 2.2f, .6f), .4f, 2.4f);
		if (FMath::RandBool())
			Fx->Puff(P + FVector(0, 0, 18), 1, 26.f, FLinearColor(.40f, .13f, .10f), .30f * Fade, FVector(12, 8, 95), 2.4f);
	}
	ScareAt -= Dt;
	if (ScareAt <= 0.f)
	{
		ScareAt = .4f;
		const float R = BWT::F(TEXT("Flare.ScareRadius"));
		for (TActorIterator<ABWCryptid> It(GetWorld()); It; ++It)
			if (FVector::Dist2D(It->GetActorLocation(), P) < R) It->Scare(P, 1.4f);
	}
}

void ABWFlare::Tick(float Dt)
{
	Super::Tick(Dt);
	Age += Dt;
	Dt = FMath::Min(Dt, .05f);
	ABWWorld* W = ABWWorld::Get(this);
	const float Left = Burn - Age, Fade = FMath::Clamp(Left / 1.5f, 0.f, 1.f);
	Light->SetIntensity((58.f + 26.f * FMath::PerlinNoise1D(Age * 13.f)) * Fade * FMath::Clamp(Age * 12.f, 0.f, 1.f));
	if (Hiss) Hiss->SetVolumeMultiplier(FMath::Max(.75f * Fade * FBWStore::Settings().Volume, .0001f));
	if (Left <= 0.f || !W)
	{
		Destroy();
		return;
	}
	if (bStuck)
		Smoulder(Dt, Fade);
	else
		Flight(Dt);
}
