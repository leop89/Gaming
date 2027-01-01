#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "BWTypes.h"
#include "BWWorld.generated.h"

class UInstancedStaticMeshComponent;
class UStaticMeshComponent;
class UPointLightComponent;
class UStaticMesh;

struct FBWPerch
{
	FVector Location;
	float Yaw = 0;
	FString Species;
	float Trail = 0;
	bool bGround = false;
	EBWOn On = EBWOn::Perch;
};

struct FBWBlock
{
	FVector2D C;
	float R;
};

/** Builds the valley from Content/Data/world.json and answers questions about it: how high is the ground, what is in the way. */
UCLASS() class ABWWorld : public AActor
{
	GENERATED_BODY()
public:
	ABWWorld();
	void Build();
	static ABWWorld* Get(const UObject* O);

	float Height(float X, float Y) const;

	FVector Ground(const FVector& P, float Up = 0.f) const { return FVector(P.X, P.Y, Height(P.X, P.Y) + Up); }

	/** slides a circle out of trees, rocks and walls */
	FVector Resolve(const FVector& P, float Radius, bool bBuildings = true, float Ignore = 0.f) const;
	/** something heavy runs through here: a young tree in the way snaps and goes down. True if one did */
	bool Smash(const FVector& P, float Radius, const FVector& Dir);
	void Topple(float Dt);
	/** stands every broken tree up again, for a new walk */
	void Mend();
	/** the thickest trunk or rock near P, to hide behind */
	bool Cover(const FVector& P, float Within, FVector& Centre, float& Radius) const;

	/** Ignore: things thinner than this do not count */
	bool Blocked(const FVector& P, float Radius, float Ignore = 0.f) const
	{ return FVector::DistSquared2D(Resolve(P, Radius, true, Ignore), P) > 4.; }

	bool InSafeRoom(const FVector& P) const;
	/** a point beside a building: room coordinates in cm (X forward, Y right) */
	FVector In(const TCHAR* Place, const FVector& Local) const;
	float PlaceYaw(const TCHAR* Place) const;

	FVector PlaceAt(const TCHAR* Place) const { return In(Place, FVector::ZeroVector); }

	FVector TrailPoint(float Metres) const;
	/** metres walked at the nearest point of the trail; From and To limit the search, because the trail is a loop */
	float TrailMetres(const FVector& P, float* OutDist = nullptr, float From = 0.f, float To = 1e9f) const;

	float TrailLength() const { return TrailLen; }

	/** the wide field inside the loop; K under 1 for well inside it */
	bool InField(const FVector& P, float K = 1.f) const;
	/** the next place to walk to, on the way from the trail to the field */
	FVector ToField(const FVector& Me) const;
	/** grass pressed down where somebody fell, in a long wedge along Dir so they can see out of it */
	void Flatten(const FVector& At, const FVector& Dir);
	/** and it springs back, all but what is within Keep of where they lay */
	void Spring(float Keep = 0.f);

	FString Surface(const FVector& P) const;

	UStaticMeshComponent* Prop(const TCHAR* Mesh, const FVector& At, float Yaw, bool bSolid = true,
	                           FVector Scale = FVector::OneVector);
	void SetPower(bool bOn);
	void SetGateOpen(float Alpha);
	void SetChain(bool bShown);
	void SetTruck(bool bShown, float Metres = 0.f);
	void SetTruckDoor(float Degrees);

	USceneComponent* TruckRoot() const { return (USceneComponent*)Truck.Get(); }

	void SetLever(float Alpha);
	void SetHideLantern(bool bOn);
	void SetDeck(bool bShown); // the recorder, wired up in the speaker box
	FVector TruckAt() const;
	/** a point in the rowing boat, in the boat's own cm */
	FVector InBoat(const FVector& Local) const;

	TArray<FBWPerch> Perches;
	TArray<FVector> TrailPosts;
	float WaterZ = 0.f;
	int32 Instances = 0;
	static UStaticMesh* Mesh(const TCHAR* Name);

private:
	void LoadData();
	void Scatter(const TCHAR* Key, const TArray<FString>& Meshes, float CullStart, float CullEnd, float WindDist, bool bShadow,
	             float BlockRadius, float CollRadius, const FVector2D& Shift = FVector2D::ZeroVector);
	TArray<UInstancedStaticMeshComponent*> Plant(const TArray<FString>& Meshes, const TArray<TArray<FTransform>>& T,
	                                             float CullStart, float CullEnd, float WindDist, bool bShadow);
	void Sward();
	void Buildings();
	void Trailhead();
	void Camp();
	void AddBlock(const FVector2D& C, float R);
	void WallBlocks(const TCHAR* Place, float X0, float Y0, float X1, float Y1);
	UPointLightComponent* Lamp(const FVector& At, float Candela, float Radius, FLinearColor Color, bool bShadow);
	TSharedPtr<class FJsonObject> Data;
	TArray<float> H;
	TArray<FVector> Trail;
	TArray<float> TrailS;
	TArray<FVector> FieldPath;
	TArray<TWeakObjectPtr<UInstancedStaticMeshComponent>> Lawn;

	struct FTrod
	{
		TWeakObjectPtr<UInstancedStaticMeshComponent> In;
		int32 i;
		FTransform Was;
	};

	TArray<FTrod> Trod;
	FVector TrodAt = FVector::ZeroVector;
	float TrailLen = 0;
	TMap<FString, FTransform> Places;
	TMap<FIntPoint, TArray<FBWBlock>> Grid, WallGrid;

	struct FYoung // a tree thin enough to break
	{
		TWeakObjectPtr<UInstancedStaticMeshComponent> In;
		int32 i = 0;
		FTransform At;
		float R = 0.f;
		TWeakObjectPtr<UStaticMeshComponent> Down;
		FVector Axis = FVector::ForwardVector;
		float Age = -1.f;
	};

	TArray<FYoung> Young;
	TArray<FString> YoungMesh;
	UPROPERTY()
	TArray<TObjectPtr<UStaticMeshComponent>> Gates;
	UPROPERTY()
	TObjectPtr<UStaticMeshComponent> BoatMesh;
	UPROPERTY()
	TObjectPtr<UStaticMeshComponent> DeckMesh;
	UPROPERTY()
	TObjectPtr<UStaticMeshComponent> Chain;
	UPROPERTY()
	TObjectPtr<UStaticMeshComponent> Truck;
	UPROPERTY()
	TArray<TObjectPtr<UStaticMeshComponent>> TruckParts;
	UPROPERTY()
	TObjectPtr<UStaticMeshComponent> Lever;
	UPROPERTY()
	TArray<TObjectPtr<UPointLightComponent>> PowerLamps;
	UPROPERTY()
	TArray<TObjectPtr<class USpotLightComponent>> Heads;
	UPROPERTY()
	TObjectPtr<class UPointLightComponent> Cab;
	UPROPERTY()
	TObjectPtr<UPointLightComponent> HideLamp;
	UPROPERTY()
	TArray<TObjectPtr<class UMaterialInstanceDynamic>> TruckGlows;
	UPROPERTY()
	TArray<TObjectPtr<UStaticMeshComponent>> TruckDoor; // the driver's, and its window
	UPROPERTY()
	TArray<TObjectPtr<UStaticMeshComponent>> TruckWheels;
	UPROPERTY()
	TObjectPtr<class UMaterialInstanceDynamic> HideGlow;
	UPROPERTY()
	TArray<TObjectPtr<class UMaterialInstanceDynamic>> PowerGlow;
	UPROPERTY()
	TObjectPtr<class UAudioComponent> TruckSound;
};
