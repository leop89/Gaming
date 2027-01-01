#pragma once
#include "CoreMinimal.h"
#include "InputCoreTypes.h"

/** Streaming to a friend. The friend gets a game of their own, drawn on this PC and sent to their web browser as video.
 * Only that game hears their keys and mouse; nothing else on this PC does. */
class FBWStream
{
public:
	static bool Guest();    // this copy of the game is the one being streamed
	static bool CanStart(); // offer it in the menu
	static void Start();    // opens the stream window with the link and the password
	/** keys the friend's page presses to say whether it is a phone or a computer */
	static bool Heard(const FKey& K);
	/** the small red tag that tells the friend's page to take hold of the mouse; without it the page thinks a menu is open */
	static void Tag(struct FBWPen& P);

private:
	static FString Script();
	static bool bPhone;
};
