#pragma once
#include "CoreMinimal.h"
#include "BWTypes.generated.h"

/** Story beats, in the order they are played. */
UENUM() enum class EBWPhase : uint8
{
	FirstLight,
	Field, // the open field at the end of the bird walk
	Storm, // and what comes over it
	Omen,  // awake, after dark
	Hide,
	ToCabin,
	Cabin,
	ToMast,
	Mast,
	Camp,     // the missing man's tent
	WalkBack, // to the gate
	Ambush,   // nobody can come before daylight
	ToPond,   // back round the loop in the dark, for the tape in the boat
	ToTape,   // and the one in the cabin
	Return,
	Siege,    // the tapes play from the mast until the sun is up
	Daybreak, // the walk out
	Escape,
	Won,
	Lost
};
UENUM() enum class EBWItem : uint8
{
	Torch,
	FlareGun,
	Flares,
	Spray,
	FirstAid,
	Battery,
	Key,
	Logbook,
	Radio,
	Lever,
	GateLock,
	Truck,
	RevolverGun,
	ShotgunGun,
	RifleGun,
	Rounds,
	Shells,
	RifleRounds,
	Note,
	Recorder,
	Tape,
	Deck,
	PistolGun, // the later guns come last, so that older saves keep their meaning
	MagnumGun,
	LeverRifle,
	M14Rifle,
	AK47Gun,
	MP5Gun,
	AutoRounds,
	Count
};
UENUM() enum class EBWTool : uint8
{
	Camera,
	Flare,
	Spray,
	Revolver,
	Shotgun,
	Rifle,
	Pistol,
	Magnum,
	LeverGun,
	M14,
	AK47,
	MP5,
	Count
};
UENUM() enum class EBWKind : uint8
{
	Crawler,
	Nightcrawler,
	Mothman,
	Sasquatch,
	Wendigo,
	Count
};
UENUM() enum class EBWHit : uint8
{
	Flash,
	Flare,
	Spray,
	Gun
};

/** where a bird keeps itself */
enum class EBWOn : uint8
{
	Perch,
	Ground,
	Water,
	Shallows,
	Air
};

/** What a bird is up to. A photograph of one doing something is worth more than one just sitting there. */
enum class EBWDoing : uint8
{
	Sitting,
	Foraging,
	Singing,
	Drumming,
	Feeding,
	Stretching,
	Flying
};

/** What the player is asking for this frame. Filled by keyboard and mouse, or by the automatic player. */
struct FBWInput
{
	FVector2D Move = FVector2D::ZeroVector;
	FVector2D Look = FVector2D::ZeroVector; // degrees
	bool bSprint = false, bCrouch = false, bAim = false, bUse = false, bFire = false;
	bool bJump = false, bFirePressed = false, bUsePressed = false, bReload = false, bTorch = false, bHeal = false, bSong = false;
	int32 Tool = -1;
	float Zoom = 0.f;
};

USTRUCT() struct FBWCarry
{
	GENERATED_BODY()
	UPROPERTY()
	bool bTorch = false;
	UPROPERTY()
	bool bFlareGun = false;
	UPROPERTY()
	bool bKey = false;
	UPROPERTY()
	int32 Loaded = 0;
	UPROPERTY()
	int32 Flares = 0;
	UPROPERTY()
	float Spray = 0.f;
	UPROPERTY()
	int32 FirstAid = 0;
	UPROPERTY()
	float Battery = 100.f;
	UPROPERTY()
	float Health = 100.f;
	UPROPERTY()
	int32 Guns = 0; // one bit each, in the order of EBWTool
	UPROPERTY()
	int32 GunLoad[9] = {0, 0, 0, 0, 0, 0, 0, 0, 0};
	UPROPERTY()
	int32 GunAmmo[4] = {0, 0, 0, 0}; // handgun rounds, shells, rifle rounds, automatic rounds

	UPROPERTY()
	bool bRecorder = false; // plays birdsong, which nothing out there can stand
	UPROPERTY()
	int32 Tapes = 0; // one bit each: his bag, the boat, the cabin

	int32 TapeCount() const { return (Tapes & 1) + (Tapes >> 1 & 1) + (Tapes >> 2 & 1); }

	bool HasGun(int32 i) const { return (Guns >> i) & 1; }
};

USTRUCT() struct FBWRun
{
	GENERATED_BODY()
	UPROPERTY()
	TArray<FString> Species; // birds photographed
	UPROPERTY()
	TArray<FString> Cryptids; // cryptids photographed
	UPROPERTY()
	int32 BirdPoints = 0;
	UPROPERTY()
	int32 CryptidPoints = 0;
	UPROPERTY()
	int32 DrivenOff = 0;
	UPROPERTY()
	int32 Photos = 0;
	UPROPERTY()
	int32 Retries = 0;
	UPROPERTY()
	int32 Requests = 0; // one bit for each kind of picture asked for and delivered
	UPROPERTY()
	float Seconds = 0.f;
	UPROPERTY()
	TMap<FString, int32> BestShot; // what your best photograph of each subject was worth
	UPROPERTY()
	bool bPower = false; // the generator is running
	UPROPERTY()
	float Aired = 0.f; // how much of the tapes the valley has heard, 0 to 1, as of the last save
	UPROPERTY()
	int32 Coughs = 0; // how often the generator had given out by then
	UPROPERTY()
	TArray<int32> Taken; // pickups already used, by id
};

namespace BW
{
constexpr int32 NumRequests = 5;

inline const TCHAR* RequestText(int32 i)
{
	static const TCHAR* N[] = {TEXT("A bird singing"), TEXT("A bird in flight"), TEXT("A bird eating your seed"),
	                           TEXT("Three birds in one picture"), TEXT("A five star picture")};
	return N[i];
}

inline const TCHAR* DoingName(EBWDoing D)
{
	static const TCHAR* N[] = {TEXT(""),         TEXT("Foraging"), TEXT("Singing"),
	                           TEXT("Drumming"), TEXT("Feeding"),  TEXT("Stretching its wings"),
	                           TEXT("In flight")};
	return N[(int32)D];
}

constexpr int32 NGuns = 9;

inline EBWTool GunTool(int32 g) { return (EBWTool)((int32)EBWTool::Revolver + g); }

/** where a gun stands in the list of guns; -1 when the tool is not a gun */
inline int32 GunIndex(EBWTool T)
{ return T >= EBWTool::Revolver && T < EBWTool::Count ? (int32)T - (int32)EBWTool::Revolver : -1; }

inline const TCHAR* KindName(EBWKind K)
{
	static const TCHAR* N[] = {TEXT("Pale Crawler"), TEXT("Nightcrawler"), TEXT("Mothman"), TEXT("Sasquatch"), TEXT("Wendigo")};
	return N[(int32)K];
}

inline const TCHAR* KindKey(EBWKind K)
{
	static const TCHAR* N[] = {TEXT("Crawler"), TEXT("Nightcrawler"), TEXT("Mothman"), TEXT("Sasquatch"), TEXT("Wendigo")};
	return N[(int32)K];
}

inline const TCHAR* KindSound(EBWKind K)
{
	static const TCHAR* N[] = {TEXT("Crawler"), TEXT("Night"), TEXT("Moth"), TEXT("Sasq"), TEXT("Wend")};
	return N[(int32)K];
}

/** the morning, while the birds are out */
inline bool Morning(EBWPhase P) { return P == EBWPhase::FirstLight || P == EBWPhase::Field; }

/** frame-rate independent approach */
inline float Ease(float A, float B, float Rate, float Dt) { return B + (A - B) * FMath::Exp(-Rate * Dt); }

inline FVector Ease(const FVector& A, const FVector& B, float Rate, float Dt) { return B + (A - B) * FMath::Exp(-Rate * Dt); }
} // namespace BW
