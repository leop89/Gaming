#pragma once
#include "CoreMinimal.h"
#include "BWTypes.h"

/** What the hands do between one shot and the next. */
enum class EBWWork : uint8
{
	Wheel, // the cylinder turns and the hammer falls
	Pump,
	Bolt,
	Lever,
	Self // it loads itself
};

/** One gun: what it is called, what it fires, which pieces of it move, and where it is held. Centimetres, along the barrel. */
struct FBWGun
{
	const TCHAR* Key;   // its numbers in Tuning.json
	const TCHAR* Label; // its name on the screen
	const TCHAR* Mesh;
	EBWItem Item;
	int32 Pool; // which ammunition: 0 handgun, 1 shells, 2 rifle, 3 automatic
	int32 Slot; // which key brings it up: 0 handguns, 1 shotgun and automatics, 2 rifles
	EBWWork Work;
	bool bAuto; // keeps firing while the button is held
	bool bLong; // takes both hands
	const TCHAR* Slide;
	float Travel;       // how far the slide or bolt runs back
	const TCHAR* Other; // cylinder, lever or magazine
	const TCHAR* Hammer;
	const TCHAR* Grip; // which right hand
	FVector GripAt;
	float GripPitch;
	FVector Fore; // the left hand, for a long gun
	FVector Torch;
	FVector Muzzle;
	FVector Hip, Up, Pivot;
	const TCHAR* Shot;
	int32 Shots; // how many different recordings of it
	const TCHAR* Reload;
};

namespace BW
{
const FBWGun& Gun(int32 i);
/** the gun an item is, or -1 */
int32 GunOf(EBWItem I);
/** the ammunition an item is, or -1 */
int32 PoolOf(EBWItem I);
/** the next gun behind this key that is being carried */
EBWTool NextGun(const FBWCarry& C, EBWTool Now, int32 Slot);
} // namespace BW
