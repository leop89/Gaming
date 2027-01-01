#pragma once
#include "CoreMinimal.h"
#include "Subsystems/WorldSubsystem.h"
#include "BWFx.generated.h"

class UInstancedStaticMeshComponent;

/** Every spark, puff and drifting leaf. A fixed pool, so a busy fight cannot slow the game down. */
UCLASS() class UBWFx : public UTickableWorldSubsystem
{
	GENERATED_BODY()
public:
	static UBWFx* Get(const UObject* O)
	{
		UWorld* W = O ? O->GetWorld() : nullptr;
		return W ? W->GetSubsystem<UBWFx>() : nullptr;
	}

	void Puff(const FVector& At, int32 N, float Size, FLinearColor C, float Alpha, FVector Drift = FVector(0, 0, 40),
	          float Life = 1.8f);
	void Sparks(const FVector& At, int32 N, float Speed, FLinearColor C, float Life = .6f, float Size = 3.f);
	void Dust(const FVector& At, int32 N, float K);
	void Spray(const FVector& From, const FVector& Dir, float Dt);
	void Glint(const FVector& At);
	void Brass(const FVector& At, const FVector& Vel); // an empty cartridge case
	/** a wound: droplets thrown along Dir that mark whatever ground they land on, and a brief red mist */
	void Blood(const FVector& At, const FVector& Dir, float Amount);
	/** a stain on the ground. Spread > 0: a pool that takes that many seconds to reach its size */
	void Stain(const FVector& At, float Radius, float Spread = 0.f, float Stretch = 1.f, float Yaw = 0.f);

	void Clear();

	/** floating motes by day, mist and breath by night */
	void Air(const FVector& Eye, const FVector& Look, float Night, float Dt);
	virtual void Tick(float Dt) override;

	virtual TStatId GetStatId() const override { RETURN_QUICK_DECLARE_CYCLE_STAT(UBWFx, STATGROUP_Tickables); }

	virtual bool DoesSupportWorldType(const EWorldType::Type T) const override
	{ return T == EWorldType::Game || T == EWorldType::PIE; }

	int32 Alive() const { return P.Num(); }

private:
	struct FBit
	{
		FVector At, Vel;
		FLinearColor C;
		float Age, Life, Size, Grow, Drag, Fall, Spin;
		bool bSpark;
		bool bBlood = false;
	};

	void Add(const FBit& B)
	{
		if (P.Num() < 520) P.Add(B);
	}

	void Draw(UInstancedStaticMeshComponent* C, bool bSpark, bool bBlood, const FVector& Eye, const FRotator& View);
	UInstancedStaticMeshComponent* Make(const TCHAR* Mat);
	TArray<FBit> P;
	UPROPERTY()
	TObjectPtr<UInstancedStaticMeshComponent> Smoke;
	UPROPERTY()
	TObjectPtr<UInstancedStaticMeshComponent> Spark;
	UPROPERTY()
	TObjectPtr<UInstancedStaticMeshComponent> Drops;

	struct FStain
	{ float Age, Spread; };

	TArray<FStain> StainAge;
	UPROPERTY()
	TArray<TObjectPtr<class UDecalComponent>> Stains;
	UPROPERTY()
	TArray<TObjectPtr<class UMaterialInstanceDynamic>> StainMat;
	int32 NextStain = 0;
	UPROPERTY()
	TObjectPtr<AActor> Holder;
	float MoteAt = 0, SprayDue = 0;
};
