#include "BWPoseMesh.h"
#include "Birdwatch.h"
#include "Engine/SkeletalMesh.h"
#include "Materials/MaterialInstanceDynamic.h"

UBWPoseMesh::UBWPoseMesh(const FObjectInitializer& OI) : Super(OI)
{
	PrimaryComponentTick.bCanEverTick = true;
	SetCollisionEnabled(ECollisionEnabled::NoCollision);
	bCastDynamicShadow = true;
	SetBoundsScale(1.8f);
}

bool UBWPoseMesh::Use(const FString& Asset)
{
	USkeletalMesh* M = LoadObject<USkeletalMesh>(nullptr, *FString::Printf(TEXT("/Game/Creature/%s.%s"), *Asset, *Asset));
	if (!M)
	{
		UE_LOG(LogBirdwatch, Error, TEXT("Creature mesh missing: %s"), *Asset);
		return false;
	}
	SetSkinnedAssetAndUpdate(M);
	const FReferenceSkeleton& R = M->GetRefSkeleton();
	const int32 N = R.GetNum();
	Ref.SetNum(N);
	Parent.SetNum(N);
	D.Init(FQuat::Identity, N);
	A = D;
	P.Init(FVector::ZeroVector, N);
	S = P;
	Z.Init(1.f, N);
	for (int32 i = 0; i < N; ++i)
	{
		Parent[i] = R.GetParentIndex(i);
		Ref[i] = Parent[i] >= 0 ? R.GetRefBonePose()[i] * Ref[Parent[i]] : R.GetRefBonePose()[i];
	}
	Mids.Reset();
	for (int32 i = 0; i < GetNumMaterials(); ++i) Mids.Add(CreateDynamicMaterialInstance(i));
	return true;
}

int32 UBWPoseMesh::Bone(const TCHAR* Name) const
{
	const int32 i = GetBoneIndex(FName(Name));
	if (i < 0) UE_LOG(LogBirdwatch, Error, TEXT("No bone %s in %s"), Name, *GetNameSafe(GetSkinnedAsset()));
	return i;
}

void UBWPoseMesh::Begin()
{
	for (int32 i = 0; i < Ref.Num(); ++i)
	{
		D[i] = FQuat::Identity;
		S[i] = FVector::ZeroVector;
		Z[i] = 1.f;
	}
}

void UBWPoseMesh::Solve()
{
	for (int32 i = 0; i < Ref.Num(); ++i)
	{
		const int32 K = Parent[i];
		if (K < 0)
		{
			A[i] = D[i];
			P[i] = Ref[i].GetLocation() + S[i];
			continue;
		}
		A[i] = A[K] * D[i];
		P[i] = P[K] + A[K].RotateVector((Ref[i].GetLocation() - Ref[K].GetLocation()) * Z[K] + S[i]);
	}
}

void UBWPoseMesh::Reach(int32 U, int32 L, int32 E, const FVector& Target, const FVector& Pole, bool bKeepEnd)
{
	if (U < 0 || L < 0 || E < 0) return;
	const FVector a = P[U], b = P[L], c = P[E];
	const double l1 = (b - a).Size(), l2 = (c - b).Size();
	FVector Dir = Target - a;
	double Len = Dir.Size();
	if (Len < 1.) return;
	Dir /= Len;
	Len = FMath::Clamp(Len, FMath::Abs(l1 - l2) + .5, (l1 + l2) * .995);
	FVector Side = Pole - Dir * (Pole | Dir);
	if (!Side.Normalize()) return;
	const double Cos = FMath::Clamp((l1 * l1 + Len * Len - l2 * l2) / (2 * l1 * Len), -1., 1.);
	const FVector Knee = a + Dir * (l1 * Cos) + Side * (l1 * FMath::Sqrt(1. - Cos * Cos));
	const FQuat Q1 = FQuat::FindBetweenVectors(b - a, Knee - a);
	const FQuat Q2 = FQuat::FindBetweenVectors(Q1.RotateVector(c - b), a + Dir * Len - Knee) * Q1;
	const FQuat AU = Q1 * A[U], AL = Q2 * A[L], AE = A[E];
	SetWorldRot(U, AU);
	A[U] = AU;
	SetWorldRot(L, AL);
	A[L] = AL;
	if (bKeepEnd) SetWorldRot(E, AE);
	Solve();
}

void UBWPoseMesh::Commit()
{
	if (BoneSpaceTransforms.Num() != Ref.Num())
	{
		AllocateTransformData();
		if (BoneSpaceTransforms.Num() != Ref.Num()) return;
	}
	TArray<FTransform, TInlineAllocator<40>> CS;
	CS.SetNum(Ref.Num());
	for (int32 i = 0; i < Ref.Num(); ++i)
	{
		CS[i] = FTransform(A[i] * Ref[i].GetRotation(), P[i], Ref[i].GetScale3D() * Z[i]);
		BoneSpaceTransforms[i] = Parent[i] >= 0 ? CS[i].GetRelativeTransform(CS[Parent[i]]) : CS[i];
	}
	MarkRefreshTransformDirty();
}

void UBWPoseMesh::Param(FName Name, float V)
{
	for (UMaterialInstanceDynamic* M : Mids)
		if (M) M->SetScalarParameterValue(Name, V);
}

void UBWPoseMesh::Wound(const FVector& Where, float Radius)
{
	int32 Best = -1;
	double Near = 1e12;
	for (int32 i = 1; i < Ref.Num(); ++i)
	{
		// nearest bone, counting its whole length towards its parent
		const FVector C = Parent[i] > 0 ? FMath::ClosestPointOnSegment(Where, P[Parent[i]], P[i]) : P[i];
		const double L = FVector::DistSquared(C, Where);
		if (L < Near)
		{
			Near = L;
			Best = Parent[i] > 0 ? Parent[i] : i;
		}
	}
	if (Best < 0) return;
	const FVector Rest = Ref[Best].GetLocation() + A[Best].UnrotateVector(Where - P[Best]);
	static const FName Slot[] = {TEXT("Wound0"), TEXT("Wound1"), TEXT("Wound2")};
	WoundSize = FMath::Max(WoundSize, Radius);
	for (UMaterialInstanceDynamic* M : Mids)
		if (M) M->SetVectorParameterValue(Slot[Wounds % 3], FLinearColor(Rest.X, Rest.Y, Rest.Z, 1.f));
	Param(TEXT("Gore"), WoundSize);
	++Wounds;
}
