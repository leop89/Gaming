#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "BWSky.generated.h"

/** Sun, moon, sky, fog and picture grading, all driven by one number: 0 bright morning, 1 deep night. */
UCLASS() class ABWSky : public AActor
{
	GENERATED_BODY()
public:
	ABWSky();
	static ABWSky* Get(const UObject* O);
	virtual void Tick(float Dt) override;
	void Set(float Night);

	void Glide(float Night, float Seconds)
	{
		Goal = Night;
		Rate = 1.f / FMath::Max(Seconds, .1f);
	}

	float Night() const { return Value; }

	/** 0..1 screen effects */
	float Hurt = 0.f, Dread = 0.f, Lens = 0.f;
	/** weather, set by the storm: how much of the light it takes, and lightning this instant */
	float Storm = 0.f, Flash = 0.f;
	float FocusCm = 0.f;
	bool bDeep = false; // everything sharp, for the one photograph where the background matters

private:
	void Push();
	float Value = 0.f, Goal = 0.f, Rate = 1.f;
	UPROPERTY()
	TObjectPtr<class UDirectionalLightComponent> Sun;
	UPROPERTY()
	TObjectPtr<class USkyLightComponent> Sky;
	UPROPERTY()
	TObjectPtr<class USkyAtmosphereComponent> Air;
	UPROPERTY()
	TObjectPtr<class UExponentialHeightFogComponent> Fog;
	UPROPERTY()
	TObjectPtr<class UVolumetricCloudComponent> Cloud;
	UPROPERTY()
	TObjectPtr<class UPostProcessComponent> Post;
};
