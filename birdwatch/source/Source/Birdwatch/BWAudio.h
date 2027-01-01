#pragma once
#include "CoreMinimal.h"
#include "Subsystems/WorldSubsystem.h"
#include "BWAudio.generated.h"

class UAudioComponent;
class USoundWave;
class USoundAttenuation;

/** One place for every sound: one-shots, loops that fade, and music that follows the danger. */
UCLASS() class UBWAudio : public UTickableWorldSubsystem
{
	GENERATED_BODY()
public:
	static UBWAudio* Get(const UObject* O);
	void Play(const TCHAR* Name, float Vol = 1.f, float Pitch = 1.f);
	void PlayAt(const TCHAR* Name, const FVector& Loc, float Vol = 1.f, float Pitch = 1.f, float Radius = 3500.f);
	/** a named loop; volume glides to the target, and it stops itself at zero */
	void Loop(const TCHAR* Name, float Vol, float FadeSeconds = 1.f, bool bMusic = false, float Pitch = 1.f);
	UAudioComponent* LoopOn(const TCHAR* Name, USceneComponent* Parent, float Vol, float Radius, bool bFollow = true);
	UAudioComponent* LoopAt(const TCHAR* Name, const FVector& At, float Vol, float Radius);
	void StopAll(float Fade = .4f);
	virtual void Tick(float Dt) override;

	virtual TStatId GetStatId() const override { RETURN_QUICK_DECLARE_CYCLE_STAT(UBWAudio, STATGROUP_Tickables); }

	virtual bool IsTickableWhenPaused() const override { return true; }

	virtual bool DoesSupportWorldType(const EWorldType::Type T) const override
	{ return T == EWorldType::Game || T == EWorldType::PIE; }

	int32 Played = 0;
	TSet<FString> Used, Missing;

private:
	USoundWave* Find(const TCHAR* Name);
	USoundAttenuation* Atten(float Radius);

	struct FLoop
	{
		TWeakObjectPtr<UAudioComponent> Comp;
		float Vol = 0, Goal = 0, Rate = 1;
		bool bMusic = false;
	};

	TMap<FString, FLoop> Loops;
	TArray<TPair<TWeakObjectPtr<UAudioComponent>, float>> Placed; // loops out in the world, which also obey the volume setting
	UPROPERTY()
	TMap<FString, TObjectPtr<USoundWave>> Cache;
	UPROPERTY()
	TMap<int32, TObjectPtr<USoundAttenuation>> Attens;
	UPROPERTY()
	TArray<TObjectPtr<UAudioComponent>> Keep;
};
