#pragma once
#include "CoreMinimal.h"
#include "Components/PoseableMeshComponent.h"
#include "BWPoseMesh.generated.h"

/** A skinned mesh posed entirely by code. Rotations are given in the creature's own space: X forward, Y right, Z up. */
UCLASS() class UBWPoseMesh : public UPoseableMeshComponent
{
	GENERATED_UCLASS_BODY()
public:
	bool Use(const FString& Asset);
	int32 Bone(const TCHAR* Name) const;
	void Begin();

	void Turn(int32 B, const FVector& Axis, float Degrees)
	{
		if (B >= 0) D[B] = FQuat(Axis, FMath::DegreesToRadians(Degrees)) * D[B];
	}

	void Shift(int32 B, const FVector& By)
	{
		if (B >= 0) S[B] += By;
	}

	void Size(int32 B, float K)
	{
		if (B >= 0) Z[B] = K;
	}

	void Solve();
	/** bends a two-part limb so its end reaches Target; Pole says which way the knee points */
	void Reach(int32 Upper, int32 Lower, int32 End, const FVector& Target, const FVector& Pole, bool bKeepEnd = true);
	void Commit();

	FVector At(int32 B) const { return B >= 0 ? P[B] : FVector::ZeroVector; }

	FVector RefAt(int32 B) const { return B >= 0 ? Ref[B].GetLocation() : FVector::ZeroVector; }

	int32 NumBones() const { return Ref.Num(); }

	void Param(FName Name, float V);
	/** opens a wound where the shot landed (creature space); it stays on that bit of skin however the body moves */
	void Wound(const FVector& Where, float Radius);

private:
	void SetWorldRot(int32 B, const FQuat& Q)
	{
		const FQuat Par = Parent[B] >= 0 ? A[Parent[B]] : FQuat::Identity;
		D[B] = Par.Inverse() * Q;
	}

	TArray<FTransform> Ref;
	TArray<int32> Parent;
	TArray<FQuat> D, A;
	TArray<FVector> P, S;
	TArray<float> Z;
	int32 Wounds = 0;
	float WoundSize = 0.f;
	UPROPERTY()
	TArray<TObjectPtr<class UMaterialInstanceDynamic>> Mids;
};
