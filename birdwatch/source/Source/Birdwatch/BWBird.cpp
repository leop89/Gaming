#include "BWBird.h"
#include "BWPoseMesh.h"
#include "BWPlayer.h"
#include "BWAudio.h"
#include "BWTypes.h"
#include "BWTuning.h"
#include "BWWorld.h"
#include "BWScore.h"
#include "EngineUtils.h"

struct FKind
{
	const TCHAR* Key;
	const TCHAR* Mesh;
	const TCHAR* Nice;
	float Len;
	float Gap;
};

static const FKind Kinds[] = {{TEXT("cardinal"), TEXT("Cardinal"), TEXT("Northern Cardinal"), 22, 7},
                              {TEXT("bluejay"), TEXT("BlueJay"), TEXT("Blue Jay"), 28, 6},
                              {TEXT("chickadee"), TEXT("Chickadee"), TEXT("Black-capped Chickadee"), 13.5f, 5},
                              {TEXT("robin"), TEXT("Robin"), TEXT("American Robin"), 25, 7},
                              {TEXT("goldfinch"), TEXT("Goldfinch"), TEXT("American Goldfinch"), 13, 6},
                              {TEXT("bluebird"), TEXT("Bluebird"), TEXT("Eastern Bluebird"), 18, 7},
                              {TEXT("junco"), TEXT("Junco"), TEXT("Dark-eyed Junco"), 15.5f, 9},
                              {TEXT("crow"), TEXT("Crow"), TEXT("American Crow"), 45, 11},
                              {TEXT("woodpecker"), TEXT("Woodpecker"), TEXT("Pileated Woodpecker"), 44, 6},
                              {TEXT("owl"), TEXT("Owl"), TEXT("Barred Owl"), 50, 14},
                              {TEXT("oriole"), TEXT("Oriole"), TEXT("Baltimore Oriole"), 20, 7},
                              {TEXT("tanager"), TEXT("Tanager"), TEXT("Scarlet Tanager"), 17.5f, 8},
                              {TEXT("waxwing"), TEXT("Waxwing"), TEXT("Cedar Waxwing"), 16.5f, 6},
                              {TEXT("bunting"), TEXT("Bunting"), TEXT("Indigo Bunting"), 14, 6},
                              {TEXT("sparrow"), TEXT("Sparrow"), TEXT("Song Sparrow"), 15.5f, 7},
                              {TEXT("blackbird"), TEXT("Blackbird"), TEXT("Red-winged Blackbird"), 21.5f, 6},
                              {TEXT("meadowlark"), TEXT("Meadowlark"), TEXT("Eastern Meadowlark"), 23.5f, 7},
                              {TEXT("swallow"), TEXT("Swallow"), TEXT("Barn Swallow"), 17, 5},
                              {TEXT("mallard"), TEXT("Mallard"), TEXT("Mallard"), 58, 12},
                              {TEXT("heron"), TEXT("Heron"), TEXT("Great Blue Heron"), 110, 26}};

TArray<FString> ABWBird::All()
{
	TArray<FString> L;
	for (const FKind& X : Kinds) L.Add(X.Key);
	return L;
}

static const FKind& Of(const FString& K)
{
	for (const FKind& X : Kinds)
		if (K == X.Key) return X;
	return Kinds[0];
}

FString ABWBird::Nice(const FString& K) { return Of(K).Nice; }

float ABWBird::LengthCm(const FString& K) { return Of(K).Len; }

ABWBird::ABWBird()
{
	PrimaryActorTick.bCanEverTick = true;
	RootComponent = CreateDefaultSubobject<USceneComponent>(TEXT("Root"));
	Body = CreateDefaultSubobject<UBWPoseMesh>(TEXT("Body"));
	Body->SetupAttachment(RootComponent);
}

void ABWBird::Setup(const FString& S, const FVector& P, float Yaw, EBWOn InOn)
{
	On = InOn;
	bGround = On == EBWOn::Ground;
	Den = P;
	StretchAt = FMath::FRandRange(4.f, 16.f);
	Species = S;
	const FKind& K = Of(S);
	Size = K.Len;
	Home = P;
	HomeYaw = Yaw;
	Seed = FMath::FRand() * 100.f;
	SongAt = FMath::FRandRange(.5f, K.Gap);
	SetActorLocationAndRotation(P, FRotator(0, Yaw, 0));
	if (!Body->Use(FString(TEXT("SK_Bird_")) + K.Mesh)) return;
	bBody = Body->Bone(TEXT("body"));
	bHead = Body->Bone(TEXT("head"));
	bTail = Body->Bone(TEXT("tail"));
	bLegs = Body->Bone(TEXT("legs"));
	bW1[0] = Body->Bone(TEXT("wing1L"));
	bW1[1] = Body->Bone(TEXT("wing1R"));
	bW2[0] = Body->Bone(TEXT("wing2L"));
	bW2[1] = Body->Bone(TEXT("wing2R"));
	bFold[0] = Body->Bone(TEXT("foldL"));
	bFold[1] = Body->Bone(TEXT("foldR"));
	// too small to see is too small to draw
	Body->SetCullDistance(FMath::Clamp(Size * 420.f, 6500.f, 20000.f));
	if (On == EBWOn::Air)
	{
		State = 6;
		Fold = 0.f;
	}
	Pose(0.f);
}

void ABWBird::Startle(const FVector& Who)
{
	if (!Perched()) return;
	State = 1;
	StretchT = 0.f;
	if (bGround && !bLeaving) // one goes, they all go
		for (TActorIterator<ABWBird> It(GetWorld()); It; ++It)
			if (*It != this && It->bGround && FVector::DistSquared(It->GetActorLocation(), GetActorLocation()) < 450.f * 450.f)
				It->Startle(Who);
	Time = 0;
	From = GetActorLocation();
	const FVector Away = (From - Who).GetSafeNormal2D().RotateAngleAxis(FMath::FRandRange(-35.f, 35.f), FVector::UpVector);
	To = From + Away * FMath::FRandRange(2600.f, 3400.f) + FVector(0, 0, FMath::FRandRange(900.f, 1300.f));
	Mid = From + Away * 700.f + FVector(0, 0, 420.f);
	if (UBWAudio* A = UBWAudio::Get(this))
		A->PlayAt(TEXT("Bird_Fly"), From, 1.f, 22.f / FMath::Max(Size, 12.f) * .4f + .7f, 2600.f);
}

EBWDoing ABWBird::Doing() const
{
	if (State == 1 || State == 3 || State == 4 || State == 6) return EBWDoing::Flying;
	if (State == 5) return EBWDoing::Feeding;
	if (Stretch > .35f) return EBWDoing::Stretching;
	if (SongT > 0.f) return Species == TEXT("woodpecker") ? EBWDoing::Drumming : EBWDoing::Singing;
	return bGround ? EBWDoing::Foraging : EBWDoing::Sitting;
}

bool ABWBird::Lure(const FVector& Bait)
{
	if (State != 0 || bLeaving || On > EBWOn::Ground || Species == TEXT("owl") || Species == TEXT("woodpecker")) return false;
	State = 4;
	Time = 0.f;
	StretchT = 0.f;
	From = GetActorLocation();
	const float a = FMath::FRand() * 2 * PI;
	To = Bait + FVector(FMath::Cos(a), FMath::Sin(a), 0) * FMath::FRandRange(14.f, 34.f + Size * .4f);
	if (const ABWWorld* W = ABWWorld::Get(this)) To = W->Ground(To);
	Mid = FMath::Lerp(From, To, .5f) + FVector(0, 0, 130.f + FVector::Dist2D(From, To) * .10f);
	return true;
}

/** three different recordings of each kind, so a tree full of one bird is not one bird over and over */
static FString Voice(const TCHAR* M)
{
	const int32 i = FMath::RandHelper(3);
	return i ? FString::Printf(TEXT("Bird_%s_%d"), M, i) : FString::Printf(TEXT("Bird_%s"), M);
}

void ABWBird::Song(float Dt)
{
	SongAt -= Dt;
	SongT = FMath::Max(0.f, SongT - Dt);
	if (SongAt > 0.f) return;
	SongAt = Of(Species).Gap * FMath::FRandRange(.8f, 1.6f) * (bGround ? 2.2f : 1.f);
	SongT = 3.2f;
	if (UBWAudio* A = UBWAudio::Get(this))
		A->PlayAt(*Voice(Of(Species).Mesh), GetActorLocation(), .9f, FMath::FRandRange(.97f, 1.04f), 5200.f);
}

/** wide easy loops low over the grass: a few quick beats, a long glide, over on one wing through the turn */
void ABWBird::Hawk(float Dt)
{
	const float Wide = 780.f + 420.f * FMath::Frac(Seed * .37f), Pace = 760.f / Wide, a = Life * Pace + Seed;
	auto At = [&](float t)
	{
		const float k = Seed * 1.7f;
		return Den + FVector(FMath::Sin(t) * Wide + FMath::Sin(t * 2.3f + k) * Wide * .22f,
		                     FMath::Sin(t * 1.31f + k) * Wide * .8f,
		                     FMath::Sin(t * 1.9f + k) * 130.f + FMath::Sin(t * .53f) * 90.f);
	};
	FVector P = At(a);
	if (const ABWWorld* W = ABWWorld::Get(this)) P.Z = FMath::Max(P.Z, W->Height(P.X, P.Y) + 75.f);
	const FVector V = At(a + .05f) - At(a), U = At(a + .10f) - At(a + .05f);
	const float Turning = FMath::FindDeltaAngleDegrees(V.Rotation().Yaw, U.Rotation().Yaw);
	Bank = BW::Ease(Bank, FMath::Clamp(Turning * 9.f, -62.f, 62.f), 4.f, Dt);
	Glide = BW::Ease(Glide, FMath::PerlinNoise1D(Life * .7f + Seed) > -.05f ? 1.f : 0.f, 5.f, Dt);
	SetActorLocationAndRotation(P, FRotator(FMath::Clamp(V.Rotation().Pitch, -30.f, 30.f) * .7f, V.Rotation().Yaw, Bank));
	Song(Dt);
}

void ABWBird::Tick(float Dt)
{
	Super::Tick(Dt);
	Dt = FMath::Min(Dt, .1f);
	Life += Dt;
	Time += Dt;
	ABWPlayer* P = ABWPlayer::Get(this);
	Stretch = BW::Ease(Stretch, StretchT > 0.f ? 1.f : 0.f, 7.f, Dt);
	StretchT = FMath::Max(0.f, StretchT - Dt);
	if (State == 6)
		Hawk(Dt);
	else if (Perched() && bLeaving)
		Startle(GetActorLocation() + FMath::VRand() * 100.f);
	else if (Perched())
	{
		const bool bEat = State == 5;
		if (P && !bLeaving)
		{
			const float D = FVector::Dist(P->GetActorLocation() + FVector(0, 0, 60), GetActorLocation());
			const float R = P->IsSprinting()   ? BWT::F(TEXT("Bird.FlushRun"))
			                : P->IsCrouching() ? BWT::F(TEXT("Bird.FlushSneak"))
			                                   : BWT::F(TEXT("Bird.FlushWalk"));
			if (D < R * (bEat ? .6f : bGround ? .85f : On == EBWOn::Shallows ? 1.5f : 1.f)) Startle(P->GetActorLocation());
		}
		if (!bEat) Song(Dt);
		HeadAt -= Dt;
		if (HeadAt <= 0.f)
		{
			HeadAt = FMath::FRandRange(.35f, bEat ? .9f : 1.9f);
			HeadGoal = FMath::FRandRange(-62.f, 62.f) * (On == EBWOn::Shallows ? .30f : On == EBWOn::Water ? .7f : 1.f);
			if (On == EBWOn::Shallows) HeadAt += FMath::FRandRange(1.f, 4.f); // herons wait
			if (On == EBWOn::Water && FMath::RandRange(0, 4) == 0) Pecks = 2 * .9f;
			if (bEat || (bGround && FMath::RandRange(0, 2) > 0))
			{
				Pecks = FMath::RandRange(2, 4) * .28f;
				HeadGoal *= .25f;
			}
			if (On <= EBWOn::Ground && FMath::RandRange(0, bGround ? 2 : 7) == 0 && Species != TEXT("woodpecker"))
			{
				TurnGoal = FMath::FRandRange(-16.f, 16.f) * (bGround ? 4.f : 1.f);
				Hop = 1.f;
				if (bGround && !bEat) // hop along, but not far from the others
				{
					FVector N = Home + FRotator(0, HomeYaw + TurnGoal, 0).Vector() * (Size * .6f + 6.f);
					if (FVector::Dist2D(N, Den) > 105.f)
						HomeYaw = (Den - Home).Rotation().Yaw;
					else if (const ABWWorld* W = ABWWorld::Get(this))
						Home = W->Ground(N);
				}
			}
		}
		if (On == EBWOn::Water) // paddling, in no hurry
		{
			TurnGoal = 0.f;
			HomeYaw += FMath::PerlinNoise1D(Life * .13f + Seed) * 34.f * Dt;
			const FVector N = Home + FRotator(0, HomeYaw, 0).Vector() * (9.f + 7.f * FMath::Sin(Life * .3f + Seed)) * Dt;
			if (FVector::Dist2D(N, Den) > 320.f)
				HomeYaw += FMath::Clamp(FMath::FindDeltaAngleDegrees(HomeYaw, (Den - Home).Rotation().Yaw), -40.f, 40.f) * Dt;
			Home = FVector(N.X, N.Y, Den.Z + FMath::Sin(Life * 1.9f + Seed) * .5f);
		}
		StretchAt -= Dt;
		if (StretchAt <= 0.f && !bEat)
		{
			StretchAt = FMath::FRandRange(9.f, 22.f);
			StretchT = 1.8f;
		}
		Pecks = FMath::Max(0.f, Pecks - Dt);
		Peck = BW::Ease(Peck, Pecks > 0.f ? .5f - .5f * FMath::Cos(Pecks / .28f * 2 * PI) : 0.f, 30.f, Dt);
		HeadYaw = BW::Ease(HeadYaw, HeadGoal, 22.f, Dt);
		Turn = BW::Ease(Turn, TurnGoal, 14.f, Dt);
		Hop = FMath::Max(0.f, Hop - Dt * 6.f);
		const FVector Stand = bEat ? To : BW::Ease(FVector(GetActorLocation().X, GetActorLocation().Y, Home.Z), Home, 14.f, Dt);
		SetActorLocationAndRotation(Stand + FVector(0, 0, FMath::Sin(Hop * PI) * Size * .10f), FRotator(0, HomeYaw + Turn, 0));
		Fold = BW::Ease(Fold, 1.f, 9.f, Dt);
		if (bEat && Time > 16.f) // full: back to where it came from
		{
			State = 3;
			Time = 0.f;
			From = GetActorLocation();
			To = Home;
			Mid = FMath::Lerp(From, To, .5f) + FVector(0, 0, 160.f);
		}
	}
	else if (State == 4)
	{
		const float t = FMath::Clamp(Time / FMath::Clamp(FVector::Dist(From, To) / 620.f, 1.1f, 4.2f), 0.f, 1.f),
		            e = t * t * (3 - 2 * t);
		const FVector Old = GetActorLocation(), N = FMath::Lerp(FMath::Lerp(From, Mid, e), FMath::Lerp(Mid, To, e), e),
		              V = N - Old;
		FRotator R = GetActorRotation();
		if (V.SizeSquared2D() > .01f) R = FMath::RInterpTo(R, FRotator(0, V.Rotation().Yaw, 0), Dt, 10.f);
		SetActorLocationAndRotation(N, R);
		Fold = BW::Ease(Fold, t > .97f ? 1.f : 0.f, 14.f, Dt);
		if (t >= 1.f)
		{
			State = 5;
			Time = 0.f;
			HomeYaw = R.Yaw;
			Turn = TurnGoal = 0.f;
		}
	}
	else if (State == 1 || State == 3)
	{
		const float Len = State == 1 ? 3.6f : 3.0f, t = FMath::Clamp(Time / Len, 0.f, 1.f),
		            e = State == 1 ? t * t * (2 - t) : 1 - FMath::Square(1 - t);
		const FVector Old = GetActorLocation();
		FVector N = FMath::Lerp(FMath::Lerp(From, Mid, e), FMath::Lerp(Mid, To, e), e);
		N.Z += FMath::Sin(Life * 9.f) * 5.f * FMath::Sin(t * PI);
		const FVector V = N - Old;
		FRotator R = GetActorRotation();
		if (V.SizeSquared() > .01f) R = FMath::RInterpTo(R, FRotator(0, V.Rotation().Yaw, 0), Dt, 12.f);
		if (State == 3 && t > .85f) R = FMath::RInterpTo(R, FRotator(0, HomeYaw, 0), Dt, 9.f);
		SetActorLocationAndRotation(N, R);
		Fold = BW::Ease(Fold, State == 3 && t > .97f ? 1.f : 0.f, 14.f, Dt);
		if (t >= 1.f)
		{
			if (State == 1)
			{
				State = 2;
				Time = 0;
				SetActorHiddenInGame(true);
				if (bLeaving) SetLifeSpan(.2f);
				if (On == EBWOn::Water) Home = Den;
			}
			else
			{
				State = 0;
				Turn = TurnGoal = 0;
			}
		}
	}
	else if (!bLeaving && Time > BWT::F(TEXT("Bird.ReturnSeconds")) && (!P || FVector::Dist(P->GetActorLocation(), Home) > 600.f))
	{
		State = 3;
		Time = 0;
		Swap(From, To);
		To = Home;
		Mid = Home + (From - Home).GetSafeNormal2D() * 500.f + FVector(0, 0, 160.f);
		SetActorLocation(From);
		SetActorHiddenInGame(false);
	}
	if (State == 2 && bLeaving) SetLifeSpan(.2f);
	if (State == 2) return;
	// far off, a bird sitting still needs no attention
	Late += Dt;
	if (Perched() && P && FVector::DistSquared(P->GetActorLocation(), GetActorLocation()) > FMath::Square(3800.f) &&
	    ++Skip % 6 != 0)
		return;
	Pose(Late);
	Late = 0.f;
}

void ABWBird::Pose(float Dt)
{
	if (!Body->NumBones()) return;
	const FVector X(1, 0, 0), Y(0, 1, 0), Z(0, 0, 1);
	const float F = FMath::Clamp(Fold, 0.f, 1.f);
	Flap += Dt * FMath::Clamp(9.f - Size * .13f, Size > 80.f ? 2.2f : 3.2f, 8.f);
	const float Beating = State == 6 ? 1.f - Glide : 1.f;
	const float W = FMath::Sin(Flap * 2 * PI) * (1 - F) * Beating;
	Body->Begin();
	const bool bDrum = Species == TEXT("woodpecker") && SongT > .1f && SongT < 1.35f;
	const float Sing = SongT > 0.f && !bDrum ? FMath::Abs(FMath::Sin(SongT * 17.f)) : 0.f;
	const float Drum = bDrum ? FMath::Max(0.f, FMath::Sin(Life * 2 * PI * 15.f)) : 0.f;
	// a stretch opens the wings without leaving the perch
	const float Wide = FMath::Min(F, 1.f - .85f * Stretch), Beat = Stretch * FMath::Sin(Life * 11.f) * .22f;
	Body->Turn(bBody, Y,
	           (1 - F) * (Species == TEXT("woodpecker") || Species == TEXT("owl") ? 56.f
	                      : On == EBWOn::Water                                    ? 2.f
	                      : State == 6                                            ? 5.f
	                                                                              : 26.f) +
	               FMath::Sin(Life * 2.6f + Seed) * .9f * F + Peck * 34.f - Stretch * 8.f);
	Body->Shift(bBody, FVector(0, 0, -W * Size * .05f));
	Body->Turn(bHead, Z, HeadYaw * F);
	Body->Turn(bHead, X, FMath::Sin(Life * .7f + Seed) * 7.f * F);
	Body->Turn(bLegs, Y, (1 - F) * (Size > 80.f ? 58.f : 62.f));
	Body->Turn(bHead, Y, -Sing * (On == EBWOn::Shallows ? 5.f : 17.f) + Drum * 26.f + Peck * 30.f - (1 - F) * 16.f);
	Body->Turn(bTail, Y, FMath::Sin(Life * 1.3f + Seed) * 3.f * F + Sing * 6.f);
	for (int32 s = 0; s < 2; ++s)
	{
		// closed wings are their own feathers on the flank; the open pair unfolds out of them as it flies
		const float Sg = s ? 1.f : -1.f, Open = FMath::Clamp((1.f - Wide) * 2.2f - .25f, 0.f, 1.f);
		Body->Turn(bW1[s], X, Sg * (W * 52.f + (1 - F) * 10.f + (Beat + Stretch * .62f) * 52.f) - Sg * Wide * 40.f);
		Body->Turn(bW1[s], Z, Sg * Wide * 60.f);
		Body->Turn(bW2[s], X, Sg * FMath::Sin(Flap * 2 * PI - .7f) * (1 - F) * 34.f * Beating);
		Body->Size(bW1[s], FMath::Max(.004f, Open));
		Body->Size(bW2[s], FMath::Max(.004f, Open));
		Body->Size(bFold[s], Open > .55f ? .004f : 1.f);
	}
	Body->Solve();
	Body->Commit();
}
