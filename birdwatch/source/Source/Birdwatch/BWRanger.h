#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "BWRanger.generated.h"

class USkeletalMeshComponent;
class UStaticMeshComponent;

/** The man at the wheel. He drives, he climbs out, he speaks to you. Then you blink. */
UCLASS() class ABWRanger : public AActor
{
	GENERATED_BODY()
public:
	ABWRanger();
	/** sits him in the truck, hands on the wheel */
	void Drive(USceneComponent* Truck);
	void StepOut();
	/** gone; only the hat is left where he stood */
	void Vanish();
	virtual void Tick(float Dt) override;

	bool bGone = false;
	float Out = -1.f; // seconds since he opened the door

	FVector StoodAt() const;

private:
	USkeletalMeshComponent* Part(const TCHAR* Name, USkeletalMeshComponent* Leader);
	void Head();
	UPROPERTY()
	TObjectPtr<USkeletalMeshComponent> Man; // his shirt carries the whole skeleton; everything else follows it
	UPROPERTY()
	TArray<TObjectPtr<USkeletalMeshComponent>> Rest;
	UPROPERTY()
	TObjectPtr<UStaticMeshComponent> Hat;
	UPROPERTY()
	TObjectPtr<UStaticMeshComponent> Hair;
	FTransform HeadAtRest;
	float HatFall = -1.f;
	FVector HatFrom = FVector::ZeroVector;
};
