#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "BWStorm.generated.h"

class UStaticMeshComponent;
class UMaterialInstanceDynamic;

/** The weather that ends the morning: wind in every leaf, rain round the camera, lightning near and far, and what a strike leaves
 * behind. */
UCLASS() class ABWStorm : public AActor
{
	GENERATED_BODY()
public:
	ABWStorm();
	static ABWStorm* Get(const UObject* O);
	virtual void BeginPlay() override;
	virtual void Tick(float Dt) override;

	/** cloud and wind, rain, both 0 to 1, and how long they take to get there */
	void Set(float InPower, float InRain, float Seconds);
	void Jump(float InPower, float InRain, float InWet); // at once
	/** lightning behind the hills, thunder after it. Yaw: which way to look for it, or anywhere */
	void Far(float Metres, float Yaw = -999.f);
	/** the one that lands beside you */
	void Strike(const FVector& At);
	/** light without a bolt: the whole sky at once */
	void Sheet(float K);
	void Clear();

	float Power = 0.f, Rain = 0.f, Wet = 0.f, WetGoal = 0.f;
	float Muffle = 1.f; // what your ears let through
	float Often = 0.f;  // seconds between distant flashes; 0 for none
	float Flash = 0.f;  // how bright the sky is this instant

	// the hands and the camera as they lie in the grass, for the scene that follows the strike
	enum EProp
	{
		FlatL,
		FlatR,
		PushL,
		PushR,
		Dropped,
		NumProps
	};

	void Place(EProp P, const FVector& At, const FRotator& R);
	void Hide(EProp P);

private:
	void Weather();
	UStaticMeshComponent* Piece(const TCHAR* Mesh, USceneComponent* Parent = nullptr);
	float PowerGoal = 0.f, RainGoal = 0.f, PowerRate = 1.f, RainRate = 1.f, Age = 99.f, Peak = 0.f, NextFar = 6.f, Burn = 0.f,
	      Puffs = 0.f;
	TArray<FVector2f> Thunder; // seconds until it is heard, and how far off it was
	UPROPERTY()
	TObjectPtr<class UInstancedStaticMeshComponent> Drops;
	UPROPERTY()
	TObjectPtr<UMaterialInstanceDynamic> DropMat;
	UPROPERTY()
	TArray<TObjectPtr<UStaticMeshComponent>> Bolts;
	UPROPERTY()
	TArray<TObjectPtr<UMaterialInstanceDynamic>> BoltMat;
	UPROPERTY()
	TObjectPtr<UStaticMeshComponent> Dome;
	UPROPERTY()
	TObjectPtr<UMaterialInstanceDynamic> DomeMat;
	UPROPERTY()
	TObjectPtr<class UDirectionalLightComponent> Glare;
	UPROPERTY()
	TObjectPtr<class UPointLightComponent> Ember;
	UPROPERTY()
	TObjectPtr<class UDecalComponent> Scorch;
	UPROPERTY()
	TObjectPtr<class UMaterialParameterCollection> Shared;
	UPROPERTY()
	TArray<TObjectPtr<USceneComponent>> Props;
	int32 Lit = 0;
};
