#include "BWFx.h"
#include "BWTypes.h"
#include "BWWorld.h"
#include "Components/InstancedStaticMeshComponent.h"
#include "Components/DecalComponent.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "GameFramework/PlayerController.h"
#include "Camera/PlayerCameraManager.h"

static constexpr int32 PoolN = 260;

UInstancedStaticMeshComponent* UBWFx::Make(const TCHAR* Mat)
{
	UInstancedStaticMeshComponent* C = NewObject<UInstancedStaticMeshComponent>(Holder);
	C->SetMobility(EComponentMobility::Movable);
	C->SetStaticMesh(ABWWorld::Mesh(TEXT("SM_Quad")));
	C->SetMaterial(0, LoadObject<UMaterialInterface>(nullptr, *FString::Printf(TEXT("/Game/Mat/%s.%s"), Mat, Mat)));
	C->SetCollisionEnabled(ECollisionEnabled::NoCollision);
	C->SetCastShadow(false);
	C->bAffectDistanceFieldLighting = false;
	C->bDisableCollision = true;
	C->NumCustomDataFloats = 4;
	C->SetupAttachment(Holder->GetRootComponent());
	C->RegisterComponent();
	TArray<FTransform> T;
	T.Init(FTransform(FQuat::Identity, FVector(0, 0, -50000), FVector(.01)), PoolN);
	C->AddInstances(T, false, true);
	return C;
}

void UBWFx::Puff(const FVector& At, int32 N, float Size, FLinearColor C, float A, FVector Drift, float Life)
{
	for (int32 i = 0; i < N; ++i)
	{
		FLinearColor K = C * FMath::FRandRange(.7f, 1.2f);
		K.A = A;
		Add({At + FMath::VRand() * Size * .4f, Drift * FMath::FRandRange(.4f, 1.3f) + FMath::VRand() * Size * .5f, K, 0,
		     Life * FMath::FRandRange(.7f, 1.4f), Size * FMath::FRandRange(.5f, 1.f), Size * .8f, 1.2f, 0,
		     FMath::FRandRange(-40.f, 40.f), false});
	}
}

void UBWFx::Sparks(const FVector& At, int32 N, float S, FLinearColor C, float Life, float Size)
{
	for (int32 i = 0; i < N; ++i)
	{
		FLinearColor K = C;
		K.A = 1;
		Add({At, FMath::VRand() * S * FMath::FRandRange(.2f, 1.f) + FVector(0, 0, S * .3f), K, 0,
		     Life * FMath::FRandRange(.4f, 1.3f), Size * FMath::FRandRange(.5f, 1.3f), -Size * .4f, 1.1f, 520.f, 0, true});
	}
}

void UBWFx::Dust(const FVector& At, int32 N, float K)
{ Puff(At + FVector(0, 0, 14), N, 46.f * K, FLinearColor(.12f, .095f, .07f), .30f, FVector(0, 0, 46), 1.1f); }

void UBWFx::Spray(const FVector& F, const FVector& D, float Dt)
{
	// a tight jet that billows late: many thin wisps of very different size, plus fast droplets that fall out of it
	SprayDue = FMath::Min(SprayDue + Dt * 150.f, 12.f);
	for (; SprayDue >= 1.f; SprayDue -= 1.f)
	{
		const bool bDrop = FMath::FRand() < .4f;
		const FVector V =
		    (D + FMath::VRand() * (bDrop ? .10f : .065f)).GetSafeNormal() * FMath::FRandRange(520.f, bDrop ? 1500.f : 1150.f);
		const FVector From = F + V * Dt * FMath::FRand();
		const float K = FMath::FRandRange(.65f, 1.15f);
		if (bDrop)
			Add({From, V, FLinearColor(.70f * K, .40f * K, .16f * K, .55f), 0, FMath::FRandRange(.25f, .6f),
			     FMath::FRandRange(.5f, 1.3f), 3.f, .9f, 260.f, 0, false});
		else
			Add({From, V, FLinearColor(.58f * K, .36f * K, .18f * K, FMath::FRandRange(.07f, .20f)), 0,
			     FMath::FRandRange(.35f, 1.3f), 2.5f, FMath::FRandRange(35.f, 120.f), 1.9f, 22.f, FMath::FRandRange(-70.f, 70.f),
			     false});
	}
}

void UBWFx::Glint(const FVector& At)
{ Add({At, FVector(0, 0, 3), FLinearColor(1.6f, 1.45f, 1.1f, 1), 0, .75f, 1.f, 11.f, 0, 0, 0, true}); }

void UBWFx::Brass(const FVector& At, const FVector& Vel)
{ Add({At, Vel, FLinearColor(1.1f, .72f, .26f, 1), 0, .8f, .55f, 0, .3f, 980.f, 0, true}); }

void UBWFx::Clear()
{
	P.Reset();
	for (auto& D : Stains)
		if (D) D->SetVisibility(false);
	for (FStain& S : StainAge) S.Spread = 0.f;
}

void UBWFx::Blood(const FVector& At, const FVector& Dir, float K)
{
	const FVector D = Dir.GetSafeNormal();
	const int32 N = FMath::RoundToInt(30 * K);
	for (int32 i = 0; i < N; ++i)
	{
		// most of it goes out the far side in a cone; some sprays back
		const bool bBack = i % 4 == 0;
		const FVector V =
		    ((bBack ? -D * .55f : D) + FMath::VRand() * (bBack ? .75f : .42f) + FVector(0, 0, .22f)).GetSafeNormal() *
		    FMath::FRandRange(110.f, bBack ? 300.f : 640.f);
		const float S = FMath::Pow(FMath::FRand(), 2.2f) * 2.6f + .5f;
		Add({At + FMath::VRand() * 4.f, V, FLinearColor(FMath::FRandRange(.7f, 1.2f), 0, 0, 1), 0, FMath::FRandRange(1.0f, 1.9f),
		     S, 0, .55f, 980.f, 0, false, true});
	}
	Puff(At, 5, 17.f * FMath::Sqrt(K), FLinearColor(.16f, .006f, .005f), .42f, D * 70.f + FVector(0, 0, 14), .55f);
}

void UBWFx::Stain(const FVector& At, float R, float Spread, float Stretch, float Yaw)
{
	if (!Holder) return;
	constexpr int32 Most = 72;
	if (Stains.Num() < Most)
	{
		UDecalComponent* D = NewObject<UDecalComponent>(Holder);
		D->SetupAttachment(Holder->GetRootComponent());
		D->SetFadeScreenSize(.002f);
		D->RegisterComponent();
		UMaterialInstanceDynamic* M = UMaterialInstanceDynamic::Create(
		    LoadObject<UMaterialInterface>(nullptr, TEXT("/Game/Mat/M_BloodStain.M_BloodStain")), Holder);
		D->SetDecalMaterial(M);
		Stains.Add(D);
		StainMat.Add(M);
		StainAge.Add({0, 0});
		NextStain = Stains.Num() - 1;
	}
	else
		NextStain = (NextStain + 1) % Most;
	const int32 i = NextStain;
	const ABWWorld* W = ABWWorld::Get(this);
	const float e = 25.f;
	FVector N(0, 0, 1);
	if (W)
		N = FVector(W->Height(At.X - e, At.Y) - W->Height(At.X + e, At.Y), W->Height(At.X, At.Y - e) - W->Height(At.X, At.Y + e),
		            2 * e)
		        .GetSafeNormal();
	Stains[i]->DecalSize = FVector(28.f, R * Stretch, R);
	Stains[i]->SetWorldLocationAndRotation(At, FRotationMatrix::MakeFromXY(-N, FRotator(0, Yaw, 0).Vector()).Rotator());
	Stains[i]->SetVisibility(true);
	Stains[i]->MarkRenderStateDirty();
	StainAge[i] = {0.f, Spread};
	StainMat[i]->SetScalarParameterValue(TEXT("Pool"), Spread > 0.f ? 1.f : 0.f);
	StainMat[i]->SetScalarParameterValue(TEXT("Grow"), Spread > 0.f ? 0.f : 1.f);
	StainMat[i]->SetScalarParameterValue(TEXT("Seed"), FMath::FloorToFloat(FMath::FRand() * 4.f));
}

void UBWFx::Air(const FVector& E, const FVector& L, float Night, float Dt)
{
	MoteAt -= Dt;
	if (MoteAt > 0.f) return;
	MoteAt = FMath::Lerp(.07f, .22f, Night);
	const FVector At = E + L * FMath::FRandRange(120.f, 700.f) + FMath::VRand() * 260.f;
	if (Night < .5f)
		Add({At, FVector(FMath::FRandRange(-9.f, 14.f), FMath::FRandRange(-9.f, 9.f), FMath::FRandRange(-7.f, 4.f)),
		     FLinearColor(.10f, .09f, .055f, 1), 0, FMath::FRandRange(2.5f, 5.f), FMath::FRandRange(.5f, 1.3f), 0, 0, 0, 0,
		     true});
	else
		Add({E + FVector(L.X, L.Y, 0).GetSafeNormal() * FMath::FRandRange(500.f, 1600.f) +
		         FVector(FMath::FRandRange(-600.f, 600.f), FMath::FRandRange(-600.f, 600.f), FMath::FRandRange(-150.f, -60.f)),
		     FVector(16, 9, 3), FLinearColor(.05f, .06f, .075f, .055f), 0, FMath::FRandRange(6.f, 10.f), 190.f, 22.f, 0, 0, 3.f,
		     false});
}

void UBWFx::Draw(UInstancedStaticMeshComponent* C, bool bSpark, bool bBlood, const FVector& Eye, const FRotator& View)
{
	int32 k = 0;
	TArray<FTransform> T;
	T.Reserve(PoolN);
	for (const FBit& B : P)
	{
		if (B.bSpark != bSpark || B.bBlood != bBlood || k >= PoolN) continue;
		const float a = B.Age / B.Life;
		const float Size = FMath::Max(.2f, B.Size + B.Grow * B.Age);
		const FVector To = (Eye - B.At).GetSafeNormal();
		FQuat Q;
		FVector Sc(1, Size, Size);
		if ((bSpark || bBlood) && B.Vel.SizeSquared() > 900.f)
		{
			const FVector V = B.Vel.GetSafeNormal();
			Q = FRotationMatrix::MakeFromXZ(To, V).ToQuat();
			Sc.Z = Size * (bBlood ? FMath::Clamp(B.Vel.Size() / 210.f, 1.f, 2.6f) : FMath::Clamp(B.Vel.Size() / 130.f, 1.f, 7.f));
		}
		else
			Q = FRotationMatrix::MakeFromXZ(To, View.Quaternion().GetUpVector()).ToQuat() *
			    FQuat(FVector(1, 0, 0), FMath::DegreesToRadians(B.Spin * B.Age + B.Size * 37.f));
		T.Add(FTransform(Q, B.At, Sc));
		const float Fade = bSpark ? FMath::Sin(FMath::Min(a * 1.05f + .06f, 1.f) * PI)
		                          : FMath::Clamp(a * 12.f, 0.f, 1.f) * FMath::Square(1.f - a);
		const float D[4] = {B.C.R, B.C.G, B.C.B, B.C.A * Fade};
		for (int32 i = 0; i < 4; ++i) C->SetCustomDataValue(k, i, D[i], false);
		++k;
	}
	while (T.Num() < PoolN) T.Add(FTransform(FQuat::Identity, FVector(0, 0, -50000), FVector(.01)));
	C->BatchUpdateInstancesTransforms(0, T, true, true, true);
}

void UBWFx::Tick(float Dt)
{
	APlayerController* PC = GetWorld()->GetFirstPlayerController();
	if (!PC || !PC->PlayerCameraManager) return;
	if (!Holder)
	{
		Holder = GetWorld()->SpawnActor<AActor>();
		USceneComponent* R = NewObject<USceneComponent>(Holder);
		Holder->SetRootComponent(R);
		R->RegisterComponent();
		Smoke = Make(TEXT("M_Smoke"));
		Spark = Make(TEXT("M_Spark"));
		Drops = Make(TEXT("M_BloodDrop"));
	}
	Dt = FMath::Min(Dt, .1f);
	const ABWWorld* Land = nullptr;
	for (int32 i = P.Num() - 1; i >= 0; --i)
	{
		FBit& B = P[i];
		B.Age += Dt;
		if (B.Age >= B.Life)
		{
			P.RemoveAtSwap(i, EAllowShrinking::No);
			continue;
		}
		B.Vel *= FMath::Exp(-B.Drag * Dt);
		B.Vel.Z -= B.Fall * Dt;
		B.At += B.Vel * Dt;
		if (B.bBlood)
		{
			if (!Land) Land = ABWWorld::Get(this);
			const float H = Land ? Land->Height(B.At.X, B.At.Y) : -1e9f;
			if (B.At.Z < H)
			{
				if (B.Size > 1.1f || FMath::FRand() < .22f)
					Stain(FVector(B.At.X, B.At.Y, H), B.Size * FMath::FRandRange(2.2f, 4.4f), 0.f,
					      1.f + FMath::Min(1.2f, B.Vel.Size2D() / 420.f), B.Vel.Rotation().Yaw);
				P.RemoveAtSwap(i, EAllowShrinking::No);
			}
		}
	}
	FVector E;
	FRotator V;
	PC->GetPlayerViewPoint(E, V);
	for (int32 i = 0; i < Stains.Num(); ++i)
		if (StainAge[i].Spread > 0.f && StainAge[i].Age < StainAge[i].Spread)
		{
			StainAge[i].Age += Dt;
			const float a = FMath::Clamp(StainAge[i].Age / StainAge[i].Spread, 0.f, 1.f);
			StainMat[i]->SetScalarParameterValue(TEXT("Grow"), 1.f - FMath::Square(1.f - a));
		}
	Draw(Smoke, false, false, E, V);
	Draw(Spark, true, false, E, V);
	Draw(Drops, false, true, E, V);
}
