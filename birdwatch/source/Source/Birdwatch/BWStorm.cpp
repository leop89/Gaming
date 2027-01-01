#include "BWStorm.h"
#include "BWAudio.h"
#include "BWFx.h"
#include "BWSky.h"
#include "BWTypes.h"
#include "BWWorld.h"
#include "Camera/PlayerCameraManager.h"
#include "Components/DecalComponent.h"
#include "Components/DirectionalLightComponent.h"
#include "Components/InstancedStaticMeshComponent.h"
#include "Components/PointLightComponent.h"
#include "EngineUtils.h"
#include "GameFramework/PlayerController.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "Materials/MaterialParameterCollection.h"
#include "Materials/MaterialParameterCollectionInstance.h"

static constexpr int32 NumDrops = 2600;

ABWStorm::ABWStorm()
{
	PrimaryActorTick.bCanEverTick = true;
	RootComponent = CreateDefaultSubobject<USceneComponent>(TEXT("Root"));
}

ABWStorm* ABWStorm::Get(const UObject* O)
{
	UWorld* W = O ? O->GetWorld() : nullptr;
	if (!W) return nullptr;
	for (TActorIterator<ABWStorm> It(W); It; ++It) return *It;
	return nullptr;
}

UStaticMeshComponent* ABWStorm::Piece(const TCHAR* Mesh, USceneComponent* Parent)
{
	UStaticMeshComponent* C = NewObject<UStaticMeshComponent>(this);
	C->SetMobility(EComponentMobility::Movable);
	C->SetStaticMesh(ABWWorld::Mesh(Mesh));
	C->SetupAttachment(Parent ? Parent : RootComponent.Get());
	C->SetCollisionProfileName(TEXT("NoCollision"));
	if (!Parent) C->SetUsingAbsoluteLocation(true);
	if (!Parent) C->SetUsingAbsoluteRotation(true);
	C->RegisterComponent();
	AddInstanceComponent(C);
	return C;
}

void ABWStorm::BeginPlay()
{
	Super::BeginPlay();
	Shared = LoadObject<UMaterialParameterCollection>(nullptr, TEXT("/Game/Mat/MPC_Weather.MPC_Weather"));
	Drops = NewObject<UInstancedStaticMeshComponent>(this);
	Drops->SetMobility(EComponentMobility::Movable);
	Drops->SetStaticMesh(ABWWorld::Mesh(TEXT("SM_Quad")));
	DropMat = UMaterialInstanceDynamic::Create(LoadObject<UMaterialInterface>(nullptr, TEXT("/Game/Mat/M_Rain.M_Rain")), this);
	Drops->SetMaterial(0, DropMat);
	Drops->SetCollisionEnabled(ECollisionEnabled::NoCollision);
	Drops->SetCastShadow(false);
	Drops->bAffectDistanceFieldLighting = false;
	Drops->NumCustomDataFloats = 3;
	Drops->SetBoundsScale(400.f);
	Drops->SetupAttachment(RootComponent);
	Drops->RegisterComponent();
	AddInstanceComponent(Drops);
	// they all wait at one spot in front of the camera, where they are never culled; the material scatters them
	TArray<FTransform> T;
	T.Init(FTransform::Identity, NumDrops);
	Drops->AddInstances(T, false, false);
	FRandomStream R(41);
	for (int32 i = 0; i < NumDrops; ++i)
		for (int32 k = 0; k < 3; ++k) Drops->SetCustomDataValue(i, k, R.FRand(), false);
	Drops->MarkRenderStateDirty();
	Drops->SetVisibility(false);
	for (const TCHAR* N : {TEXT("SM_Bolt_A"), TEXT("SM_Bolt_B"), TEXT("SM_Bolt_Near")})
	{
		UStaticMeshComponent* C = Piece(N);
		C->SetCastShadow(false);
		C->bAffectDistanceFieldLighting = false;
		C->SetVisibility(false);
		Bolts.Add(C);
		BoltMat.Add(C->CreateDynamicMaterialInstance(0));
	}
	Dome = Piece(TEXT("SM_Quad"));
	Dome->SetStaticMesh(LoadObject<UStaticMesh>(nullptr, TEXT("/Engine/BasicShapes/Sphere.Sphere")));
	Dome->SetWorldScale3D(FVector(6000.f));
	Dome->SetCastShadow(false);
	Dome->bAffectDistanceFieldLighting = false;
	Dome->SetTranslucentSortPriority(-50); // everything else is in front of it
	DomeMat =
	    UMaterialInstanceDynamic::Create(LoadObject<UMaterialInterface>(nullptr, TEXT("/Game/Mat/M_StormSky.M_StormSky")), this);
	Dome->SetMaterial(0, DomeMat);
	Dome->SetVisibility(false);
	Glare = NewObject<UDirectionalLightComponent>(this);
	Glare->SetMobility(EComponentMobility::Movable);
	Glare->SetupAttachment(RootComponent);
	Glare->SetUsingAbsoluteRotation(true);
	Glare->bAtmosphereSunLight = false;
	Glare->ForwardShadingPriority = -1;
	Glare->SetLightColor(FLinearColor(.70f, .82f, 1.f));
	Glare->VolumetricScatteringIntensity = .8f;
	Glare->SetVisibility(false);
	Glare->RegisterComponent();
	AddInstanceComponent(Glare);
	Ember = NewObject<UPointLightComponent>(this);
	Ember->SetMobility(EComponentMobility::Movable);
	Ember->SetupAttachment(RootComponent);
	Ember->SetUsingAbsoluteLocation(true);
	Ember->SetIntensityUnits(ELightUnits::Candelas);
	Ember->SetAttenuationRadius(620.f);
	Ember->SetLightColor(FLinearColor(1.f, .36f, .08f));
	Ember->SetCastShadows(false);
	Ember->SetIntensity(0.f);
	Ember->RegisterComponent();
	AddInstanceComponent(Ember);
	Scorch = NewObject<UDecalComponent>(this);
	Scorch->SetupAttachment(RootComponent);
	Scorch->SetUsingAbsoluteLocation(true);
	Scorch->SetUsingAbsoluteRotation(true);
	Scorch->SetDecalMaterial(LoadObject<UMaterialInterface>(nullptr, TEXT("/Game/Mat/M_Scorch.M_Scorch")));
	Scorch->DecalSize = FVector(70.f, 230.f, 230.f);
	Scorch->RegisterComponent();
	Scorch->SetVisibility(false);
	AddInstanceComponent(Scorch);
	static const TCHAR* Hand[] = {TEXT("FlatL"), TEXT("FlatR"), TEXT("PushL"), TEXT("PushR")};
	for (int32 i = 0; i < NumProps; ++i)
	{
		USceneComponent* S = NewObject<USceneComponent>(this);
		S->SetMobility(EComponentMobility::Movable);
		S->SetupAttachment(RootComponent);
		S->SetUsingAbsoluteLocation(true);
		S->SetUsingAbsoluteRotation(true);
		S->RegisterComponent();
		AddInstanceComponent(S);
		if (i < 4)
			for (const TCHAR* Part : {TEXT("Hand"), TEXT("Sleeve")}) Piece(*FString::Printf(TEXT("SM_%s%s"), Part, Hand[i]), S);
		else
			Piece(TEXT("SM_Camera"), S);
		S->SetVisibility(false, true);
		Props.Add(S);
	}
}

void ABWStorm::Place(EProp P, const FVector& At, const FRotator& R)
{
	if (!Props.IsValidIndex(P)) return;
	Props[P]->SetWorldLocationAndRotation(At, R);
	Props[P]->SetVisibility(true, true);
}

void ABWStorm::Hide(EProp P)
{
	if (Props.IsValidIndex(P)) Props[P]->SetVisibility(false, true);
}

void ABWStorm::Set(float P, float R, float Sec)
{
	PowerGoal = P;
	RainGoal = R;
	PowerRate = FMath::Max(FMath::Abs(P - Power), .02f) / FMath::Max(Sec, .05f);
	RainRate = FMath::Max(FMath::Abs(R - Rain), .02f) / FMath::Max(Sec, .05f);
}

void ABWStorm::Jump(float P, float R, float W)
{
	Power = PowerGoal = P;
	Rain = RainGoal = R;
	Wet = WetGoal = W;
}

void ABWStorm::Clear()
{
	Jump(0.f, 0.f, 0.f);
	Often = Burn = 0.f;
	Muffle = 1.f;
	Age = 99.f;
	Thunder.Reset();
	for (auto& B : Bolts)
		if (B) B->SetVisibility(false);
	for (int32 i = 0; i < NumProps; ++i) Hide((EProp)i);
	if (Scorch) Scorch->SetVisibility(false);
	if (Ember) Ember->SetIntensity(0.f);
	Weather();
}

void ABWStorm::Far(float M, float Yaw)
{
	const APlayerController* PC = GetWorld()->GetFirstPlayerController();
	if (!PC || Bolts.Num() < 3) return;
	FVector E;
	FRotator V;
	PC->GetPlayerViewPoint(E, V);
	if (Yaw < -900.f) Yaw = V.Yaw + FMath::FRandRange(-70.f, 70.f);
	Lit = FMath::RandRange(0, 1);
	const FVector D = FRotator(0, Yaw, 0).Vector();
	Bolts[Lit]->SetWorldLocationAndRotation(FVector(E.X, E.Y, 0) + D * M * 100.f - FVector(0, 0, 500),
	                                        FRotator(0, FMath::FRand() * 360.f, 0));
	Glare->SetWorldRotation(FRotator(-34.f, Yaw + 180.f, 0));
	Age = 0.f;
	Peak = FMath::Clamp(330.f / FMath::Max(M, 200.f), .25f, 1.f);
	Thunder.Add(FVector2f(M / 340.f * 1.6f, M));
}

void ABWStorm::Sheet(float K)
{
	Lit = -1;
	Age = 0.f;
	Peak = K;
}

void ABWStorm::Strike(const FVector& At)
{
	if (Bolts.Num() < 3) return;
	Lit = 2;
	Age = 0.f;
	Peak = 2.2f;
	Bolts[2]->SetWorldLocationAndRotation(At, FRotator(0, FMath::FRand() * 360.f, 0));
	const APlayerController* PC = GetWorld()->GetFirstPlayerController();
	if (PC && PC->PlayerCameraManager)
		Glare->SetWorldRotation(FRotator(-52.f, (PC->PlayerCameraManager->GetCameraLocation() - At).Rotation().Yaw, 0));
	Scorch->SetWorldLocationAndRotation(At, FRotator(-90, FMath::FRand() * 360.f, 0));
	Scorch->SetVisibility(true);
	Ember->SetWorldLocation(At + FVector(0, 0, 26));
	Burn = 1.f;
	if (UBWFx* F = UBWFx::Get(this))
	{
		F->Sparks(At + FVector(0, 0, 20), 90, 1300.f, FLinearColor(6.f, 4.2f, 2.4f), 1.5f, 3.4f);
		F->Puff(At + FVector(0, 0, 40), 16, 130.f, FLinearColor(.16f, .15f, .14f), .5f, FVector(0, 0, 130), 2.6f);
	}
	if (UBWAudio* A = UBWAudio::Get(this)) A->Play(TEXT("Storm_Strike"), 1.f);
}

/** one stroke is several, a few hundredths of a second apart, down the same path */
static float Stroke(float a)
{
	float K = 0.f;
	for (const FVector2f& S : {FVector2f(0.f, 1.f), FVector2f(.07f, .5f), FVector2f(.15f, .9f), FVector2f(.25f, .3f)})
		if (a >= S.X) K = FMath::Max(K, S.Y * FMath::Exp(-(a - S.X) / .055f));
	return K;
}

void ABWStorm::Weather()
{
	if (Shared)
		if (UMaterialParameterCollectionInstance* I = GetWorld()->GetParameterCollectionInstance(Shared))
		{
			I->SetScalarParameterValue(TEXT("Gale"), Power);
			I->SetScalarParameterValue(TEXT("Wetness"), Wet);
		}
}

void ABWStorm::Tick(float Dt)
{
	Super::Tick(Dt);
	Dt = FMath::Min(Dt, .1f);
	const bool bMoved = Power != PowerGoal || Wet != WetGoal;
	Power = FMath::FInterpConstantTo(Power, PowerGoal, Dt, PowerRate);
	Rain = FMath::FInterpConstantTo(Rain, RainGoal, Dt, RainRate);
	Wet = FMath::FInterpConstantTo(Wet, WetGoal, Dt, WetGoal > Wet ? .09f : .01f);
	if (bMoved) Weather();
	Age += Dt;
	Flash = Peak * Stroke(Age);
	ABWSky* Sky = ABWSky::Get(this);
	if (Sky)
	{
		Sky->Storm = Power;
		Sky->Flash = FMath::Min(Flash, 1.5f);
	}
	const float Night = Sky ? Sky->Night() : 0.f;
	const bool bLit = Flash > .012f;
	Glare->SetVisibility(bLit);
	if (bLit) Glare->SetIntensity(Flash * FMath::Lerp(7.f, 1.1f, FMath::SmoothStep(.4f, .9f, Night)));
	for (int32 i = 0; i < Bolts.Num(); ++i)
	{
		const bool b = bLit && i == Lit && Age < .42f;
		Bolts[i]->SetVisibility(b);
		if (b && BoltMat[i]) BoltMat[i]->SetScalarParameterValue(TEXT("Glow"), Stroke(Age) * (i == 2 ? 260.f : 60.f));
	}
	UBWAudio* A = UBWAudio::Get(this);
	for (int32 i = Thunder.Num() - 1; i >= 0; --i)
		if ((Thunder[i].X -= Dt) <= 0.f)
		{
			const bool bNear = Thunder[i].Y < 330.f;
			if (A)
				A->Play(*FString::Printf(TEXT("Thunder_%s_%d"), bNear ? TEXT("Near") : TEXT("Far"),
				                         FMath::RandRange(0, bNear ? 1 : 2)),
				        FMath::Clamp(420.f / Thunder[i].Y, .3f, 1.f) * Muffle, FMath::FRandRange(.9f, 1.06f));
			Thunder.RemoveAt(i);
		}
	if (Often > 0.f && (NextFar -= Dt) <= 0.f)
	{
		NextFar = Often * FMath::FRandRange(.6f, 1.5f);
		Far(FMath::FRandRange(300.f, 900.f));
	}
	if (Burn > 0.f)
	{
		Burn = FMath::Max(0.f, Burn - Dt / 95.f);
		Ember->SetIntensity(Burn * 1.5f * (.7f + .3f * FMath::PerlinNoise1D(Age * 7.f)));
		if ((Puffs -= Dt) <= 0.f)
		{
			Puffs = FMath::FRandRange(.25f, .7f);
			if (UBWFx* F = UBWFx::Get(this))
			{
				const FVector At =
				    Ember->GetComponentLocation() + FVector(FMath::FRandRange(-70., 70.), FMath::FRandRange(-70., 70.), -18);
				F->Puff(At, 1, 60.f, FLinearColor(.07f, .07f, .075f), .22f, FVector(26, 14, 62), 3.f);
				if (FMath::RandBool()) F->Sparks(At, 2, 70.f, FLinearColor(2.2f, .8f, .2f), 1.3f, 1.1f);
			}
		}
	}
	const APlayerController* PC = GetWorld()->GetFirstPlayerController();
	const ABWWorld* W = ABWWorld::Get(this);
	if (!PC || !W) return;
	FVector E;
	FRotator V;
	PC->GetPlayerViewPoint(E, V);
	const float Cover = FMath::SmoothStep(.02f, .5f, Power), Late = FMath::SmoothStep(.35f, .85f, Night);
	Dome->SetVisibility(Cover > .15f);
	Dome->SetWorldLocation(E);
	DomeMat->SetScalarParameterValue(TEXT("Cover"), Cover);
	DomeMat->SetScalarParameterValue(TEXT("Light"), FMath::Lerp(.16f, .011f, Late));
	DomeMat->SetScalarParameterValue(TEXT("Bolt"), Flash * FMath::Lerp(1.3f, .10f, Late));
	const bool bIn = W->InSafeRoom(E);
	const float Shown = bIn ? 0.f : Rain;
	Drops->SetVisibility(Shown > .01f);
	if (Shown > .01f)
	{
		Drops->SetWorldLocation(E + V.Vector() * 160.f);
		DropMat->SetScalarParameterValue(TEXT("Amount"), Shown);
		DropMat->SetScalarParameterValue(TEXT("Light"),
		                                 FMath::Lerp(.20f, .010f, FMath::SmoothStep(.25f, .85f, Night)) + Flash * .9f);
		if (UBWFx* F = UBWFx::Get(this)) // what it throws up where it lands
			for (int32 i = 0, N = FMath::RoundToInt(Shown * 90.f * Dt + FMath::FRand() * .5f); i < N; ++i)
			{
				const FVector P = W->Ground(
				    E + FRotator(0, V.Yaw + FMath::FRandRange(-55.f, 55.f), 0).Vector() * FMath::FRandRange(130.f, 900.f), 3.f);
				F->Puff(P, 1, 7.f, FLinearColor(.30f, .32f, .35f) * FMath::Lerp(1.f, .12f, Night), .30f, FVector(0, 0, 38), .22f);
			}
	}
	if (A)
	{
		const float In = (bIn ? .45f : 1.f) * Muffle;
		A->Loop(TEXT("Storm_Wind"), Power * .95f * In, .4f);
		A->Loop(TEXT("Storm_Leaves"), Power * .6f * In, .4f);
		A->Loop(TEXT("Storm_Rain"), FMath::SmoothStep(.2f, 1.f, Rain) * .85f * In, .4f);
		A->Loop(TEXT("Storm_Drizzle"), FMath::Min(1.f, Rain * 3.f) * .5f * In, .5f);
	}
}
