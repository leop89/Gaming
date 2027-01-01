#include "BWScore.h"
#include "BWTypes.h"
#include "BWTuning.h"

float BWScore::Quality(float Frac, float Offset, float MinSize, float GoodSize)
{
	if (Frac < MinSize || Offset > 1.f) return 0.f;
	float Size = FMath::Clamp((Frac - MinSize) / FMath::Max(GoodSize - MinSize, .001f), 0.f, 1.f);
	if (Frac > .95f) Size *= FMath::Clamp(1.f - (Frac - .95f) * .8f, .45f, 1.f); // cropped
	const float Centre = 1.f - FMath::Clamp(Offset, 0.f, 1.f);
	return .25f + .5f * FMath::Sqrt(Size) + .25f * Centre;
}

int32 BWScore::Stars(float Q) { return Q <= 0.f ? 0 : FMath::Clamp(1 + FMath::FloorToInt((Q - .25f) / .75f * 4.6f), 1, 5); }

int32 BWScore::PhotoPoints(float Q, int32 Base, bool bNew, int32 NewBonus)
{ return Q <= 0.f ? 0 : FMath::RoundToInt(Base * Q / 10.f) * 10 + (bNew ? NewBonus : 0); }

int32 BWScore::PoseBonus(EBWDoing D)
{
	static const int32 P[] = {0, 40, 100, 100, 120, 180, 250};
	return P[(int32)D];
}

int32 BWScore::CompanyBonus(int32 Others) { return FMath::Clamp(Others, 0, 3) * 60; }

int32 BWScore::Requests(EBWDoing D, int32 Others, int32 Stars)
{
	return (D == EBWDoing::Singing || D == EBWDoing::Drumming ? 1 : 0) | (D == EBWDoing::Flying ? 2 : 0) |
	       (D == EBWDoing::Feeding ? 4 : 0) | (Others >= 2 ? 8 : 0) | (Stars >= 5 ? 16 : 0);
}

float BWScore::Fraction(float SizeCm, float DistCm, float FovH, float Aspect)
{
	const float HalfV = FMath::Tan(FMath::DegreesToRadians(FovH * .5f)) / FMath::Max(Aspect, .1f);
	return SizeCm / FMath::Max(DistCm, 1.f) / (2.f * HalfV);
}

FBWScoreParts BWScore::Parts(const FBWRun& R, float Health, bool bWon)
{
	FBWScoreParts P;
	P.Photos = R.BirdPoints + R.CryptidPoints;
	// only so many count, so waiting about for more never pays
	P.Driven = FMath::Min(R.DrivenOff, BWT::I(TEXT("Director.DrivenCap"))) * BWT::I(TEXT("Director.DrivenPoints"));
	if (bWon)
	{
		P.Health = FMath::RoundToInt(Health * BWT::F(TEXT("Director.HealthPoints")));
		P.Time = FMath::RoundToInt(BWT::F(TEXT("Director.TimeBonus")) *
		                           FMath::Clamp(1.f - R.Seconds / BWT::F(TEXT("Director.TimeBonusFrom")), 0.f, 1.f));
	}
	P.Retries = -R.Retries * BWT::I(TEXT("Director.RetryCost"));
	return P;
}

int32 BWScore::Final(const FBWRun& R, float Health, bool bWon)
{
	const FBWScoreParts P = Parts(R, Health, bWon);
	return FMath::Max(0, P.Photos + P.Driven + P.Health + P.Time + P.Retries);
}

const TCHAR* BWScore::Grade(int32 S)
{ return S >= 20500 ? TEXT("S") : S >= 18500 ? TEXT("A") : S >= 15500 ? TEXT("B") : S >= 11000 ? TEXT("C") : TEXT("D"); }
