#pragma once
#include "CoreMinimal.h"
struct FBWRun;
enum class EBWDoing : uint8;

/** Every line of the final score, so the end screen can show how it adds up. */
struct FBWScoreParts
{ int32 Photos = 0, Driven = 0, Health = 0, Time = 0, Retries = 0; };

/** The rules for judging a photograph and a run. Pure arithmetic, so the automatic checks can test it. */
namespace BWScore
{
/** Frac: how much of the picture's height the subject fills. Offset: distance from the middle, 0 centre to 1 edge. Returns 0 if
 * too small to count. */
float Quality(float Frac, float Offset, float MinSize, float GoodSize);
int32 Stars(float Quality);
int32 PhotoPoints(float Quality, int32 Base, bool bNew, int32 NewBonus);
/** extra for what the bird is doing, and for others in the frame with it */
int32 PoseBonus(EBWDoing Doing);
int32 CompanyBonus(int32 Others);
/** which requests a picture answers, one bit each (see BW::RequestText) */
int32 Requests(EBWDoing Doing, int32 Others, int32 Stars);
/** share of picture height covered by something SizeCm tall at DistCm through a lens with this horizontal field of view */
float Fraction(float SizeCm, float DistCm, float FovH, float Aspect);
FBWScoreParts Parts(const FBWRun& Run, float Health, bool bWon);
int32 Final(const FBWRun& Run, float Health, bool bWon);
const TCHAR* Grade(int32 Score);
} // namespace BWScore
