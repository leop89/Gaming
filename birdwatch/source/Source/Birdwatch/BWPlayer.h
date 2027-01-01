#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Character.h"
#include "BWTypes.h"
#include "BWPlayer.generated.h"

class UStaticMeshComponent;
class USpotLightComponent;
class UCameraComponent;
class ABWPickup;

/** What the lens is pointing at, for the viewfinder. */
struct FBWFocus
{
	bool bAny = false;
	FString Name;
	float Quality = 0;
	FVector At = FVector::ZeroVector;
	float SizeCm = 0;
	EBWDoing Doing = EBWDoing::Sitting;
	int32 Others = 0; // more birds in the same picture
};

struct FBWPhoto
{
	FString Name;
	int32 Points = 0;
	int32 Worth = 0; // before the new-species bonus and before taking off earlier shots
	int32 Stars = 0;
	bool bNew = false;
	bool bCryptid = false;
	bool bHaunted = false;                // something else is in it
	FVector2D Spot = FVector2D(.5f, .5f); // where, from the top left
	TWeakObjectPtr<class UTexture2D> Picture;
};

/** The birdwatcher: walks, watches, photographs, and later defends themself. */
UCLASS() class ABWPlayer : public ACharacter
{
	GENERATED_BODY()
public:
	ABWPlayer();
	static ABWPlayer* Get(const UObject* O);
	virtual void BeginPlay() override;
	virtual void Tick(float Dt) override;
	void Reset(const FBWCarry& C, const FVector& At, float Yaw);
	void Hurt(float Amount, const FVector& From, EBWKind By);

	void Shake(float K) { Trauma = FMath::Min(1.f, Trauma + K); }

	bool IsAlive() const { return Carry.Health > 0.f; }

	bool IsSprinting() const { return bSprinting; }

	bool IsCrouching() const { return bCrouching; }

	bool IsAiming() const { return bAiming && Tool == EBWTool::Camera; }

	bool TorchOn() const { return Carry.bTorch && bTorch; }

	FVector EyeLocation() const;
	FVector AimDirection() const;
	bool Give(EBWItem I, int32 N);
	bool HasTool(EBWTool T) const;
	void Select(EBWTool T);

	FBWInput In; // filled each frame by the controller or the automatic player
	FBWCarry Carry;
	EBWTool Tool = EBWTool::Camera;
	FBWFocus Focus;
	ABWPickup* Looking = nullptr;
	float UseHold = 0.f; // 0..1 while holding E
	float HurtFlash = 0.f, HurtSide = 0.f, Fov = 82.f, Raise = 0.f, FlashReady = 1.f, ReloadT = 0.f, HealT = 0.f, Stamina = 7.f,
	      SinceHurt = 99.f;
	float SpeedPeak = 0.f; // watched by the automatic player
	UPROPERTY()
	TObjectPtr<UCameraComponent> Eye;

	void Freeze(bool b) { bFrozen = b; }

	// a scene played through these eyes: the story says where they are
	void BeginCine();
	void EndCine(const FVector& At, float Yaw);
	bool bCine = false, bCineSkip = false;
	FVector CineAt = FVector::ZeroVector;
	FRotator CineLook = FRotator::ZeroRotator;

private:
	// BWPlayer.cpp: body
	void Look(float Dt);
	void Walk(float Dt);
	void Body(float Dt);
	void Use(float Dt);
	// BWPlayerTools.cpp: things in the hands
	void BuildHands();
	void Tools(float Dt);
	void Healing(float Dt);
	void Reloading(float Dt);
	void UseCamera(float Dt, bool bBusy);
	void UpdateFocus();
	int32 Company() const;
	void TakePhoto();
	void FireFlare();
	void FireGun();
	void PoseGuns(const FVector& Low, float Re, float Run, float Dt);
	float GunTune(const TCHAR* Key) const; // a number for the gun in hand
	void Spraying(float Dt, bool bOn);
	void PoseHands(float Dt);
	void PoseArms(float Dt);
	/** gives a hand a forearm that bends at the wrist and hangs back from its elbow. Elbow: where that rests, in Root's space */
	void Joint(UStaticMeshComponent* Hand, USceneComponent* Root, const FVector* Elbow = nullptr);
	void KickSpring(float Dt);

	struct FArm
	{
		TWeakObjectPtr<UStaticMeshComponent> Hand, Sleeve;
		TWeakObjectPtr<USceneComponent> Root;
		FVector Wrist, Native, Rest, Soft; // the first two in the hand's own space, the third in Root's, the last where it is now
		bool bLive = false;
	};

	TArray<FArm> Joints;
	float KickP = 0.f, KickPV = 0.f, KickR = 0.f, KickRV = 0.f, KickSide = 0.f, LastRecoil = 0.f;
	bool bWorkAction = false; // a round went off, so the pump or the bolt has to be worked

	/** the pieces of a gun in the hands that can move */
	struct FHeldGun
	{
		TWeakObjectPtr<USceneComponent> Rig;
		TWeakObjectPtr<UStaticMeshComponent> Slide, Other, Hammer, Grip, Knob, Muzzle;
		float Turn = 0.f; // of the cylinder
	};

	TArray<FHeldGun> Arms;
	void WorkAction(FHeldGun& A, int32 g, float Dt);
	float SlideT = 0.f, CasingT = 0.f, HammerT = 0.f; // running down since the last shot
	void Lights(float Dt);
	float LitDistance(const FVector& Dir) const;
	UStaticMeshComponent* Held(const TCHAR* Mesh, USceneComponent* Parent, const FVector& L, const FRotator& R, float S = 1.f);

	bool bSprinting = false, bCrouching = false, bAiming = false, bTorch = true, bFrozen = false, bSprayOn = false, bUsed = false,
	     bCaughtBreath = true;
	float Trauma = 0, Bob = 0, StepAt = 0, EyeZ = 168, Recoil = 0, Switch = 1, ShotAt = 0, FlashT = 0, FocusAt = 0, LensGoal = 46,
	      FocusBeep = 0, ReloadLen = 1, Land = 0, Lean = 0, ShakeT = 0, AirT = 0, Fall = 0, Dip = 0, LightReach = 1000;
	FVector2D Sway = FVector2D::ZeroVector;
	FRotator TorchLag = FRotator::ZeroRotator;
	int32 Burst = 0; // frames of muzzle flash still to draw
	EBWTool Next = EBWTool::Camera;
	UPROPERTY()
	TObjectPtr<USceneComponent> Hands;
	UPROPERTY()
	TObjectPtr<USceneComponent> CamRig;
	UPROPERTY()
	TObjectPtr<USceneComponent> GunRig;
	UPROPERTY()
	TObjectPtr<USceneComponent> SprayRig;
	UPROPERTY()
	TObjectPtr<USceneComponent> TorchRig;
	UPROPERTY()
	TObjectPtr<UStaticMeshComponent> CamMesh;
	UPROPERTY()
	TObjectPtr<UStaticMeshComponent> Muzzle;
	UPROPERTY()
	TObjectPtr<USpotLightComponent> Torch;
	UPROPERTY()
	TObjectPtr<USpotLightComponent> Flash;
	UPROPERTY()
	TObjectPtr<class UPointLightComponent> Fill;
	UPROPERTY()
	TObjectPtr<class ABWWorld> World;
};
