#include "BWRanger.h"
#include "BWAudio.h"
#include "BWWorld.h"
#include "Animation/AnimSequence.h"
#include "Components/SkeletalMeshComponent.h"
#include "Components/StaticMeshComponent.h"
#include "Engine/SkeletalMesh.h"

ABWRanger::ABWRanger()
{
	PrimaryActorTick.bCanEverTick = true;
	PrimaryActorTick.TickGroup = TG_PostPhysics; // after he has been posed, so the hat sits where the head is now
	RootComponent = CreateDefaultSubobject<USceneComponent>(TEXT("Root"));
}

USkeletalMeshComponent* ABWRanger::Part(const TCHAR* Name, USkeletalMeshComponent* Leader)
{
	USkeletalMeshComponent* C = NewObject<USkeletalMeshComponent>(this);
	C->SetMobility(EComponentMobility::Movable);
	C->SetSkeletalMesh(
	    LoadObject<USkeletalMesh>(nullptr, *FString::Printf(TEXT("/Game/Ranger/SK_Ranger%s.SK_Ranger%s"), Name, Name)));
	C->SetupAttachment(RootComponent);
	C->SetCollisionEnabled(ECollisionEnabled::NoCollision);
	C->VisibilityBasedAnimTickOption = EVisibilityBasedAnimTickOption::AlwaysTickPoseAndRefreshBones;
	C->SetBoundsScale(3.f);
	C->RegisterComponent();
	AddInstanceComponent(C);
	if (Leader) C->SetLeaderPoseComponent(Leader);
	return C;
}

void ABWRanger::Drive(USceneComponent* Truck)
{
	AttachToComponent(Truck, FAttachmentTransformRules::SnapToTargetNotIncludingScale);
	Man = Part(TEXT("Shirt"), nullptr);
	for (const TCHAR* N : {TEXT("Slacks"), TEXT("Shoes"), TEXT("Body"), TEXT("Face")}) Rest.Add(Part(N, Man));
	// where the head bone was when hat and hair were modelled round it
	if (const USkeletalMesh* M = Rest.Last()->GetSkeletalMeshAsset())
	{
		const FReferenceSkeleton& R = M->GetRefSkeleton();
		for (int32 b = R.FindBoneIndex(TEXT("head")); b >= 0; b = R.GetParentIndex(b))
			HeadAtRest = HeadAtRest * R.GetRefBonePose()[b];
	}
	for (TObjectPtr<UStaticMeshComponent>* C : {&Hat, &Hair})
	{
		*C = NewObject<UStaticMeshComponent>(this);
		(*C)->SetMobility(EComponentMobility::Movable);
		(*C)->SetStaticMesh(ABWWorld::Mesh(C == &Hat ? TEXT("SM_RangerHat") : TEXT("SM_RangerHair")));
		(*C)->SetupAttachment(RootComponent);
		(*C)->SetCollisionEnabled(ECollisionEnabled::NoCollision);
		(*C)->RegisterComponent();
		AddInstanceComponent(*C);
	}
	AddTickPrerequisiteComponent(Man);
	if (UAnimSequence* A = LoadObject<UAnimSequence>(nullptr, TEXT("/Game/Ranger/A_RangerDrive.A_RangerDrive")))
		Man->PlayAnimation(A, true);
	Head();
}

void ABWRanger::StepOut()
{
	if (Out >= 0.f || !Man) return;
	Out = 0.f;
	if (UAnimSequence* A = LoadObject<UAnimSequence>(nullptr, TEXT("/Game/Ranger/A_RangerExit.A_RangerExit")))
		Man->PlayAnimation(A, false);
}

FVector ABWRanger::StoodAt() const { return Man ? Man->GetSocketLocation(TEXT("pelvis")) : GetActorLocation(); }

void ABWRanger::Head()
{
	if (!Man || Rest.Num() < 4 || bGone) return;
	const FTransform Now = HeadAtRest.Inverse() * Rest.Last()->GetSocketTransform(TEXT("head"));
	Hair->SetWorldTransform(Now);
	Hat->SetWorldTransform(FTransform(FQuat(FVector(1, 0, 0), FMath::DegreesToRadians(-4.f)), FVector(0, 2.05f, 174.8f)) * Now);
}

void ABWRanger::Vanish()
{
	if (bGone) return;
	bGone = true;
	Man->SetVisibility(false);
	for (auto& C : Rest) C->SetVisibility(false);
	Hair->SetVisibility(false);
	DetachFromActor(FDetachmentTransformRules::KeepWorldTransform);
	HatFrom = Hat->GetComponentLocation();
	HatFall = 0.f;
}

void ABWRanger::Tick(float Dt)
{
	Super::Tick(Dt);
	if (Out >= 0.f && !bGone)
	{
		Out += Dt;
		// he takes his time straightening up, and looks at you
		Man->SetPlayRate(FMath::Lerp(1.f, .32f, FMath::SmoothStep(2.5f, 3.1f, Out)));
		// and turns to you as he does, on the spot where he stands
		const FQuat Turn(FVector::UpVector, FMath::DegreesToRadians(68.f * FMath::SmoothStep(2.5f, 3.9f, Out)));
		const FVector Hip(-8.f, -121.f, 0.f);
		SetActorRelativeTransform(FTransform(Turn, Hip - Turn.RotateVector(Hip)));
	}
	Head();
	if (HatFall < 0.f) return;
	// it drops the way a hat does: flat, rocking, then a turn on its brim
	const float Old = HatFall;
	HatFall += Dt;
	const ABWWorld* W = ABWWorld::Get(this);
	const FVector G = W ? W->Ground(HatFrom, 1.2f) : HatFrom - FVector(0, 0, 170);
	const float t = HatFall, Fallen = FMath::Min(.5f * 760.f * t * t, HatFrom.Z - G.Z), Left = HatFrom.Z - G.Z - Fallen,
	            Rock = FMath::Exp(-FMath::Max(0.f, t - .6f) * 3.2f);
	Hat->SetWorldLocationAndRotation(FVector(G.X, G.Y, G.Z + Left + Rock * 3.f * FMath::Abs(FMath::Sin(t * 11.f))),
	                                 FRotator(FMath::Sin(t * 13.f) * 15.f * Rock, 40.f + 70.f * (1.f - FMath::Exp(-t * 1.6f)),
	                                          FMath::Cos(t * 11.f) * 13.f * Rock));
	if (Old < .66f && HatFall >= .66f)
		if (UBWAudio* A = UBWAudio::Get(this)) A->PlayAt(TEXT("Step_Leaf_2"), G, .5f, 1.3f, 1800.f);
}
