#include "BWNotes.h"

struct FBWPage
{ const TCHAR *Title, *Text; };

static const FBWPage Pages[] = {
    // in the hide
    {TEXT("T. Hale, 12 October"),
	 TEXT(
         "Autumn count, day one. Forty-one species before lunch. Best morning of my life.|At ten past four every bird in the "
         "valley stopped. All of them, in the same second.|Then something walked past the hide. I counted the steps. Two legs. I "
         "stayed on the floor until it was gone.")},
    // in the cabin
    {TEXT("T. Hale, 13 October"),
	 TEXT("Nobody here. The radio is dead, it runs off the mast, and the generator up there is off.|They won't come in where a "
	      "lamp is lit. I don't know why. I am not going to test it.|I can't stay. I have put my tent up past the mast, off the "
	      "trail, where I can see the whole valley.")},
    // on the generator
    {TEXT("T. Hale, 14 October"), TEXT("It runs, but not for long. With the lights and the speakers both on, it chokes after a "
	                                   "minute or so and somebody has to "
	                                   "throw the switch again.|If you have to do it alone, stay close to that switch.")},
    // at his camp, with the recorder
    {TEXT("T. Hale, 15 October"), TEXT("It came into camp. I had the recorder in my hands and I must have pressed play. "
	                                   "Yesterday's robins. It put its hands over "
	                                   "its head and ran.|I have tried it four times since. When the birds stop, they come. When "
	                                   "the birds sing, they go. To them "
	                                   "that sound means daylight.|One tape buys you a minute. I have three. In case I lose this "
	                                   "bag, the second is in the boat "
	                                   "at the pond and the third is on the bunk in the cabin.")},
    // in the boat
    {TEXT("T. Hale, 16 October"),
	 TEXT(
         "Slept in the boat. They stand on the bank and wait. They will not come into the water.|I keep looking at the mast. "
         "Four "
         "speakers. The whole valley could hear it. Three tapes, end to end, would last until the real birds wake up.|They would "
         "all have to go. Every one of them, at once.")},
    // in the cabin, with the last tape
    {TEXT("T. Hale, 18 October"),
	 TEXT(
         "I tried it. It was working. I could hear them running. Then the generator choked and the big one was between me and "
         "the "
         "switch.|My arm is bad. I am leaving the last tape here and walking out over the bridge tonight.|If you found this, you "
         "can finish it. Play all three from the mast. Don't let it go quiet.")}};

const TCHAR* BW::NoteTitle(int32 i) { return Pages[FMath::Clamp(i, 0, NumNotes - 1)].Title; }

const TCHAR* BW::NoteText(int32 i) { return Pages[FMath::Clamp(i, 0, NumNotes - 1)].Text; }

static_assert(UE_ARRAY_COUNT(Pages) == BW::NumNotes, "six pages");
