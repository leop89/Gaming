#pragma once
#include "CoreMinimal.h"
#include "InputCoreTypes.h"

/** Everything a key can be chosen for. Mouse look, both mouse buttons, the wheel and Esc are fixed. */
enum class EBWAct : uint8
{
	Forward,
	Back,
	Left,
	Right,
	Sprint,
	Jump,
	Crouch,
	Use,
	Reload,
	Torch,
	Heal,
	Camera,
	Flare,
	Spray,
	Revolver,
	Shotgun,
	Rifle,
	Song,
	Count
};

/** Which key does what. The player's choices live in the settings; anything not chosen uses the default. */
struct FBWKeys
{
	static const TCHAR* Name(EBWAct A);
	static FKey Get(EBWAct A);
	/** gives the key to an action; if another action had it, that one takes the old key, so nothing is ever left without one */
	static bool Set(EBWAct A, const FKey& K);
	static void Reset();
	static FString Label(EBWAct A);
	static bool IsDefault();
	/** fills in {Use}, {Torch} and so on with the player's own keys */
	static FString Fill(const FString& Text);
	/** held or pressed now, counting the spare keys (arrows, right Shift, C) where they are not used for something else */
	static bool Down(const class APlayerController& C, EBWAct A);
	static bool Hit(const class APlayerController& C, EBWAct A);
	static bool Taken(const FKey& K);
};
