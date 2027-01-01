#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "BWTypes.h"
#include "BWItems.generated.h"

struct FBWItemDef
{
	EBWItem Item;
	const TCHAR* Mesh;
	const TCHAR* Name;
	const TCHAR* Verb;
	float Hold;
	bool bTakes;
	const TCHAR* Sound;
};

const FBWItemDef& BWItemDef(EBWItem I);

/** Anything the player can pick up or use. */
UCLASS() class ABWPickup : public AActor
{
	GENERATED_BODY()
public:
	ABWPickup();
	void Setup(EBWItem I, int32 InId, int32 InAmount = 1);
	virtual void Tick(float Dt) override;
	FVector Aim() const;
	FString Prompt() const;
	EBWItem Item = EBWItem::Torch;
	int32 Id = 0, Amount = 1;
	FString Why;       // what the prompt says while it cannot be used
	bool bLive = true; // a radio with no power, say, can be seen but not used
	UPROPERTY()
	TObjectPtr<class UStaticMeshComponent> Mesh;

private:
	float GlintAt = 0;
};

/** A burning signal flare: flies, sticks, lights the wood and frightens what it lands near. */
UCLASS() class ABWFlare : public AActor
{
	GENERATED_BODY()
public:
	ABWFlare();
	void Fire(const FVector& Dir);
	virtual void Tick(float Dt) override;

private:
	void Land(const FVector& At, class ABWCryptid* Struck);
	void Flight(float Dt);
	void Smoulder(float Dt, float Fade);
	FVector Vel = FVector::ZeroVector;
	bool bStuck = false;
	float Age = 0, Burn = 9, ScareAt = 0, PuffAt = 0;
	UPROPERTY()
	TObjectPtr<class UStaticMeshComponent> Mesh;
	UPROPERTY()
	TObjectPtr<class UPointLightComponent> Light;
	UPROPERTY()
	TObjectPtr<class UAudioComponent> Hiss;
};
