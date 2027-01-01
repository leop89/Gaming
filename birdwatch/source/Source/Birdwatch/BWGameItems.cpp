// Birds and items in the world: where they are put, when they can be used, and what using them does.
#include "BWGameMode.h"
#include "BWGuns.h"
#include "Birdwatch.h"
#include "BWController.h"
#include "BWWorld.h"
#include "BWSky.h"
#include "BWBird.h"
#include "BWCryptid.h"
#include "BWItems.h"
#include "BWAudio.h"
#include "BWFx.h"
#include "BWSave.h"
#include "BWScore.h"
#include "BWTuning.h"
#include "BWBot.h"
#include "Camera/CameraActor.h"
#include "Camera/CameraComponent.h"
#include "Components/AudioComponent.h"
#include "Engine/GameViewportClient.h"
#include "Engine/Texture2D.h"
#include "ImageUtils.h"
#include "UnrealClient.h"
#include "EngineUtils.h"
#include "Engine/StaticMeshActor.h"
#include "Components/StaticMeshComponent.h"

void ABWGameMode::PlaceBirds()
{
	for (const FBWPerch& Q : World->Perches)
	{
		ABWBird* B = GetWorld()->SpawnActor<ABWBird>();
		B->Setup(Q.Species, Q.Location, Q.Yaw, Q.On);
		Birds.Add(B);
	}
}

// A handful of seed: it flies, it lands, and after a moment whoever is hungry comes down for it.
bool ABWGameMode::ThrowSeed(const FVector& From, const FVector& Dir)
{
	if (SeedLeft <= 0)
	{
		Pop(TEXT("No seed left"));
		return false;
	}
	--SeedLeft;
	FBWSeed S;
	FVector P = From, V = Dir * 720.f + FVector(0, 0, 190.f);
	for (float t = 0.f; t < 4.f; t += .02f)
	{
		V.Z -= 980.f * .02f;
		P += V * .02f;
		S.Fall = t;
		if (P.Z < World->Ground(P).Z) break;
	}
	S.At = World->Ground(World->Resolve(P, 30.f, true));
	Seeds.Add(S);
	if (UBWAudio* A = UBWAudio::Get(this)) A->Play(TEXT("Pickup"), .45f, 1.25f);
	if (UBWFx* F = UBWFx::Get(this)) F->Dust(From + Dir * 60.f, 5, .25f);
	return true;
}

void ABWGameMode::TickSeeds(float Dt)
{
	for (FBWSeed& S : Seeds)
	{
		const float Old = S.Age;
		S.Age += Dt;
		if (Old < S.Fall && S.Age >= S.Fall)
		{
			S.Heap = GetWorld()->SpawnActor<AStaticMeshActor>(S.At, FRotator(0, FMath::FRand() * 360.f, 0));
			S.Heap->SetMobility(EComponentMobility::Movable);
			S.Heap->GetStaticMeshComponent()->SetStaticMesh(LoadObject<UStaticMesh>(nullptr, TEXT("/Game/Mesh/SM_Seed.SM_Seed")));
			S.Heap->SetActorEnableCollision(false);
			if (UBWAudio* A = UBWAudio::Get(this)) A->PlayAt(TEXT("Step_Leaf_2"), S.At, .5f, 1.7f, 2200.f);
		}
		for (float Call : {1.4f, 9.f, 20.f})
			if (Old < S.Fall + Call && S.Age >= S.Fall + Call)
			{
				TArray<ABWBird*> Near;
				for (const auto& B : Birds)
					if (IsValid(B) && FVector::Dist(B->GetActorLocation(), S.At) < BWT::F(TEXT("Bird.SeedReach"))) Near.Add(B);
				Near.Sort(
				    [&](const ABWBird& A, const ABWBird& B)
				    {
					    return FVector::DistSquared(A.GetActorLocation(), S.At) <
						       FVector::DistSquared(B.GetActorLocation(), S.At);
				    });
				int32 Came = 0;
				for (ABWBird* B : Near)
					if (Came < 4 && B->Lure(S.At)) ++Came;
			}
	}
	Seeds.RemoveAll(
	    [](const FBWSeed& S)
	    {
		    if (S.Age < 45.f) return false;
		    if (S.Heap) S.Heap->Destroy();
		    return true;
	    });
}

ABWPickup* ABWGameMode::Put(EBWItem I, int32 Id, const FVector& At, float Yaw, int32 N)
{
	if (Run.Taken.Contains(Id)) return nullptr;
	for (const auto& X : Items)
		if (IsValid(X) && X->Id == Id) UE_LOG(LogBirdwatch, Error, TEXT("Two items share number %d"), Id);
	ABWPickup* P = GetWorld()->SpawnActor<ABWPickup>(At, FRotator(0, Yaw, 0));
	P->Setup(I, Id, N);
	Items.Add(P);
	return P;
}

void ABWGameMode::PlaceItems()
{
	const int32 Box = FMath::RoundToInt(BWT::D(TEXT("Flare.BoxCount"), Difficulty));
	const float HY = World->PlaceYaw(TEXT("hide")), CY = World->PlaceYaw(TEXT("cabin")), MY = World->PlaceYaw(TEXT("mast"));
	auto Hd = [&](float x, float y, float z) { return World->In(TEXT("hide"), FVector(x, y, z)); };
	auto Cb = [&](float x, float y, float z) { return World->In(TEXT("cabin"), FVector(x, y, z)); };
	Put(EBWItem::Torch, 1, Hd(-103, -122, 80.3f), HY + 65);
	Put(EBWItem::Battery, 2, Hd(-120, -146, 80.3f), HY + 20);
	Put(EBWItem::Logbook, 3, Hd(-104, -80, 80.3f), HY + 8);
	Put(EBWItem::FlareGun, 4, Cb(-62, -158, 94.6f), CY + 70, Box);
	Put(EBWItem::Flares, 5, Cb(-40, -190, 94.6f), CY + 85, Box);
	Put(EBWItem::Logbook, 6, Cb(-143, -152, 94.6f), CY + 96);
	Put(EBWItem::Spray, 7, Cb(238, 213, 176.6f), CY + 180);
	Put(EBWItem::FirstAid, 8, Cb(-255, 95, 74.5f), CY + 20);
	auto Load = [&](int32 g) { return FMath::RoundToInt(BWT::D(*(FString(BW::Gun(g).Key) + TEXT(".Box")), Difficulty)); };
	Put(EBWItem::ShotgunGun, 70, Cb(-226, 118, 74.8f), CY + 90, Load(1));
	Put(EBWItem::Shells, 71, Cb(-88, -148, 94.6f), CY + 78, Load(1));
	Put(EBWItem::Radio, 9, Cb(-105, -180, 103), CY);
	const FVector SP = World->Ground(World->In(TEXT("mast"), FVector(330, 20, 0))), Fw = FRotator(0, MY, 0).Vector();
	Put(EBWItem::Lever, 10, SP + Fw * 18.f + FVector(0, 0, 125), MY);
	const FRotator MR(0, MY, 0);
	const FVector Bx = World->Ground(World->In(TEXT("mast"), FVector(196, 104, 0)));
	const FRotator BR(0, MY + 24.f, 0);
	Put(EBWItem::Key, 11, Bx + BR.RotateVector(FVector(-18, 2, 35.4f)), MY);
	// loose supplies wait at the foot of trail posts, where the eye already goes
	const TArray<TPair<int32, EBWItem>> Loose = {{5, EBWItem::Battery}, {6, EBWItem::FirstAid}, {7, EBWItem::Battery},
	                                             {8, EBWItem::Flares},  {9, EBWItem::FirstAid}, {10, EBWItem::Battery},
	                                             {11, EBWItem::Flares}, {12, EBWItem::Spray}};
	for (int32 i = 0; i < Loose.Num(); ++i)
	{
		const FVector T = World->TrailPosts[Loose[i].Key];
		const FVector To = (World->TrailPoint(World->TrailMetres(T)) - T).GetSafeNormal2D();
		if (Difficulty == 2 && i % 3 == 1) continue;
		Put(Loose[i].Value, 20 + i, World->Ground(T + To * 34.f, .6f), To.Rotation().Yaw,
		    Loose[i].Value == EBWItem::Flares ? Box : 1);
	}
	// the guns and their ammunition lie on the other side of the same posts
	const TArray<TPair<int32, EBWItem>> Arms = {{7, EBWItem::RevolverGun}, {8, EBWItem::Rounds},       {9, EBWItem::Shells},
	                                            {10, EBWItem::Rounds},     {10, EBWItem::RifleRounds}, {11, EBWItem::Shells},
	                                            {12, EBWItem::RifleRounds}};
	for (int32 i = 0; i < Arms.Num(); ++i)
	{
		const FVector T = World->TrailPosts[Arms[i].Key];
		const FVector To = (World->TrailPoint(World->TrailMetres(T)) - T).GetSafeNormal2D(), Sd(-To.Y, To.X, 0);
		const bool bTwo = i > 0 && Arms[i - 1].Key == Arms[i].Key;
		if (Difficulty == 2 && i % 3 == 2) continue;
		const EBWItem K = Arms[i].Value;
		Put(K, 72 + i, World->Ground(T + To * 30.f + Sd * (bTwo ? -36.f : 36.f), .6f), To.Rotation().Yaw + 40.f,
		    Load(K == EBWItem::Shells        ? 1
		         : K == EBWItem::RifleRounds ? 2
		                                     : 0));
	}
	Put(EBWItem::RifleGun, 80, World->Ground(World->In(TEXT("mast"), FVector(296, 108, 0)), .8f), MY + 62.f, Load(2));
	// what Hale left: a page in each place he slept, then the recorder and the three tapes. Amount says which page or which tape.
	Put(EBWItem::Note, 90, Hd(-90, -101, 80.2f), HY + 10, 0);
	Put(EBWItem::Note, 91, Cb(-160, -182, 94.6f), CY + 100, 1);
	Put(EBWItem::Note, 92, Bx + BR.RotateVector(FVector(18, -2, 35.6f)), MY + 84, 2);
	Put(EBWItem::Recorder, 93, World->Ground(World->In(TEXT("camp"), FVector(46, 24, 0)), .4f),
	    World->PlaceYaw(TEXT("camp")) + 12, 1);
	Put(EBWItem::Tape, 94, World->InBoat(FVector(0, -28, 31.8f)), World->PlaceYaw(TEXT("boat")) + 25, 2);
	Put(EBWItem::Tape, 95, Cb(-262, 162, 75.6f), CY + 70, 4);
	Put(EBWItem::Deck, 96, World->Ground(World->In(TEXT("mast"), FVector(338, -95, 0))) + MR.RotateVector(FVector(14, 0, 108)),
	    MY);
	// the second time round there is more to face, and more to face it with
	Late.Reset();
	auto Extra = [&](EBWItem K, int32 Id, const FVector& At, EBWPhase From, int32 N)
	{
		Late.Add(Id, From);
		Put(K, Id, At, Id * 47.f, N);
	};
	auto Post = [&](int32 i, float Side)
	{
		const FVector T = World->TrailPosts[i], To = (World->TrailPoint(World->TrailMetres(T)) - T).GetSafeNormal2D();
		return World->Ground(T + To * 32.f + FVector(-To.Y, To.X, 0) * Side, .6f);
	};
	const EBWPhase Ps = EBWPhase::Ambush, Ts = EBWPhase::ToTape, Rs = EBWPhase::Return;
	Extra(EBWItem::Rounds, 100, Post(0, -30), Ps, Load(0));
	Extra(EBWItem::Flares, 101, Post(1, 0), Ps, Box);
	Extra(EBWItem::Shells, 102, Post(2, 26), Ps, Load(1));
	Extra(EBWItem::FirstAid, 103, Post(2, -26), Ps, 1);
	Extra(EBWItem::RifleRounds, 104, Post(3, 0), Ps, Load(2));
	Extra(EBWItem::Battery, 105, Post(4, 24), Ps, 1);
	if (Difficulty < 2) Extra(EBWItem::Flares, 106, Post(4, -24), Ps, Box);
	Extra(EBWItem::Shells, 107, Post(5, 30), Ts, Load(1));
	Extra(EBWItem::Rounds, 108, Post(6, 30), Ts, Load(0));
	Extra(EBWItem::FirstAid, 109, Cb(-255, 60, 74.5f), Ts, 1);
	Extra(EBWItem::Flares, 110, Cb(-40, -160, 94.6f), Ts, Box);
	Extra(EBWItem::Shells, 111, Post(8, 30), Rs, Load(1));
	auto Mst = [&](float X, float Y) { return World->Ground(World->In(TEXT("mast"), FVector(X, Y, 0)), .6f); };
	Extra(EBWItem::Flares, 112, Mst(372, 60), Rs, Box);
	Extra(EBWItem::Rounds, 113, Mst(372, -20), Rs, Load(0));
	Extra(EBWItem::RifleRounds, 114, Mst(392, -140), Rs, Load(2));
	Extra(EBWItem::Shells, 115, Mst(300, -180), Rs, Load(1));
	Extra(EBWItem::FirstAid, 116, Mst(340, 84), Rs, 1);
	if (Difficulty < 2) Extra(EBWItem::Spray, 117, Mst(410, 20), Rs, 1);
	// more guns as the night goes on, each with something to feed it, and boxes on the far side of most posts
	const FVector Cm = World->Ground(World->In(TEXT("camp"), FVector(78, -14, 0)), .8f);
	const float CmY = World->PlaceYaw(TEXT("camp"));
	Put(EBWItem::PistolGun, 120, Cm, CmY + 30.f, Load(0));
	Put(EBWItem::Rounds, 121, World->Ground(World->In(TEXT("camp"), FVector(66, -44, 0)), .4f), CmY + 10.f, Load(0));
	Put(EBWItem::Shells, 122, World->Ground(World->In(TEXT("camp"), FVector(0, 84, 0)), .4f), CmY + 60.f, Load(1));
	const TArray<TPair<int32, EBWItem>> More = {
	    {8, EBWItem::Shells}, {9, EBWItem::Rounds}, {11, EBWItem::Rounds}, {12, EBWItem::Shells}};
	for (int32 i = 0; i < More.Num(); ++i)
		Put(More[i].Value, 124 + i, Post(More[i].Key, -58), i * 71.f, Load(BW::PoolOf(More[i].Value)));
	Extra(EBWItem::LeverRifle, 130, Hd(74, 66, 49.2f), Ps, Load(2));
	Extra(EBWItem::RifleRounds, 131, Hd(74, 122, 47.8f), Ps, Load(2));
	Extra(EBWItem::AutoRounds, 132, Post(1, 52), Ps, Load(8));
	Extra(EBWItem::Rounds, 133, Post(3, 52), Ps, Load(0));
	Extra(EBWItem::AutoRounds, 134, Post(4, 58), Ps, Load(8));
	Extra(EBWItem::AK47Gun, 135, Cb(24, -204, 50.4f), Ts, Load(8));
	Extra(EBWItem::AutoRounds, 136, Cb(-20, -150, 94.6f), Ts, Load(8));
	Extra(EBWItem::RifleRounds, 137, Post(6, -34), Ts, Load(2));
	Extra(EBWItem::AutoRounds, 138, Post(7, 52), Rs, Load(8));
	Extra(EBWItem::M14Rifle, 139, Post(8, -96), Rs, Load(2));
	Extra(EBWItem::RifleRounds, 140, Post(9, 60), Rs, Load(2));
	Extra(EBWItem::MagnumGun, 141, Bx + BR.RotateVector(FVector(2, 0, 37.2f)), Rs, Load(0));
	Extra(EBWItem::AutoRounds, 142, Mst(410, -80), Rs, Load(8));
	Extra(EBWItem::AutoRounds, 143, Mst(330, 140), Rs, Load(8));
	Extra(EBWItem::Rounds, 144, Mst(280, -120), Rs, Load(0));
	const FVector G = World->PlaceAt(TEXT("gate")), GF = FRotator(0, World->PlaceYaw(TEXT("gate")), 0).Vector();
	Put(EBWItem::GateLock, 12, World->Ground(G, 96) + GF * 8.f, 0);
	Put(EBWItem::Flares, 40, World->Ground(G + GF * 210.f + FVector(-GF.Y, GF.X, 0) * 236.f, .6f), 20, Box);
	Put(EBWItem::Shells, 81, World->Ground(G + GF * 236.f + FVector(-GF.Y, GF.X, 0) * 200.f, .6f), 50, Load(1));
	Put(EBWItem::Rounds, 82, World->Ground(G + GF * 236.f - FVector(-GF.Y, GF.X, 0) * 200.f, .6f), 110, Load(0));
	const FVector Sd(-GF.Y, GF.X, 0);
	Put(EBWItem::MP5Gun, 145, World->Ground(G + GF * 262.f + Sd * 214.f, .9f), 130, Load(8));
	Put(EBWItem::AutoRounds, 146, World->Ground(G + GF * 290.f + Sd * 236.f, .6f), 40, Load(8));
	Put(EBWItem::RifleRounds, 147, World->Ground(G + GF * 262.f - Sd * 214.f, .6f), 80, Load(2));
	Put(EBWItem::FirstAid, 41, World->Ground(G + GF * 210.f - FVector(-GF.Y, GF.X, 0) * 236.f, .6f), 200);
}

// What can be used depends only on where the story is, so a reloaded save can never disagree with it.
void ABWGameMode::RefreshItems()
{
	const ABWPlayer* P = ABWPlayer::Get(this);
	const bool bKey = P && P->Carry.bKey;
	const TCHAR* Early = TEXT("Leave it. I came for the birds.");
	for (const auto& I : Items)
	{
		if (!IsValid(I)) continue;
		switch (I->Item)
		{
		case EBWItem::Truck: break;
		case EBWItem::Logbook:
			I->bLive = Ph >= EBWPhase::Hide;
			I->Why = TEXT("Visitors' logbook");
			break;
		case EBWItem::Radio:
			I->bLive = Ph >= EBWPhase::ToCabin && !bRadioTried && !bPower;
			I->Why = bPower                   ? TEXT("The ranger is on his way.")
			         : Ph < EBWPhase::ToCabin ? TEXT("Ranger's radio")
			                                  : TEXT("The radio is dead. It needs power from the mast.");
			break;
		case EBWItem::Lever:
			I->bLive = Ph >= EBWPhase::ToMast && !bPower && Ph != EBWPhase::Daybreak;
			I->Why = bPower ? TEXT("The generator is running.") : TEXT("Generator switch");
			break;
		case EBWItem::Key:
			I->bLive = bPower;
			I->Why = TEXT("A gate key and a radio. The generator comes first.");
			break;
		case EBWItem::GateLock:
			I->bLive = Ph == EBWPhase::WalkBack && bKey;
			I->SetActorHiddenInGame(Ph < EBWPhase::Omen || Ph >= EBWPhase::Ambush);
			I->Why = TEXT("Chained. You need the key.");
			break;
		case EBWItem::Note:
			I->bLive = Ph >= EBWPhase::Omen;
			I->Why = TEXT("Somebody's notes");
			break;
		case EBWItem::Recorder:
			I->bLive = Ph >= EBWPhase::Mast;
			I->Why = TEXT("Somebody's tape recorder. Not mine to touch.");
			break;
		case EBWItem::Tape:
			I->bLive = P && P->Carry.bRecorder;
			I->Why = TEXT("A reel of tape. \"T. Hale\" on the box.");
			break;
		case EBWItem::Deck:
			I->bLive = Ph == EBWPhase::Return;
			I->SetActorHiddenInGame(Ph >= EBWPhase::Siege);
			I->Why = TEXT("The amplifier for the mast speakers");
			break;
		default:
			I->bLive = Ph >= EBWPhase::Omen;
			I->Why = Early;
			if (const EBWPhase* From = Late.Find(I->Id))
			{
				I->bLive = Ph >= *From;
				I->SetActorHiddenInGame(!I->bLive);
			}
		}
	}
}

void ABWGameMode::UseItem(ABWPickup* P)
{
	ABWPlayer* Pl = ABWPlayer::Get(this);
	if (!P || !Pl || !P->bLive || P->IsHidden()) return;
	UBWAudio* A = UBWAudio::Get(this);
	const FBWItemDef& D = BWItemDef(P->Item);
	if (A) A->PlayAt(D.Sound, P->Aim(), 1.f);
	if (D.bTakes)
	{
		Pl->Give(P->Item, P->Amount);
		Run.Taken.AddUnique(P->Id);
		Pop(P->Item == EBWItem::Flares     ? FString::Printf(TEXT("+%d flares"), P->Amount)
		    : P->Item == EBWItem::FirstAid ? TEXT("+1 first aid kit   [{Heal}] to use")
		    : P->Item == EBWItem::Battery  ? TEXT("Flash batteries charged")
		    : P->Item == EBWItem::Recorder || P->Item == EBWItem::Tape
		        ? FString::Printf(TEXT("Tape %d of 3"), Pl->Carry.TapeCount())
			: BW::PoolOf(P->Item) >= 0 ? FString::Printf(TEXT("+%d %s"), P->Amount, *FString(D.Name).ToLower())
				                       : FString(D.Name));
		P->SetActorHiddenInGame(true);
		P->bLive = false;
		P->SetLifeSpan(.1f);
		Items.Remove(P);
	}
	switch (P->Item)
	{
	case EBWItem::Torch: Tell(TEXT("[{Torch}] turns the torch on and off")); break;
	case EBWItem::FlareGun:
		Tell(TEXT("[Left mouse] fires.  [{Reload}] reloads.  [{Camera}] camera  [{Flare}] flare gun  [{Spray}] bear spray"), 8.f);
		break;
	case EBWItem::Spray:
		if (Pl->Carry.bFlareGun)
			Tell(TEXT("[{Spray}] bear spray. Hold [Left mouse]. Short range, hits everything in front of you."), 7.f);
		break;
	case EBWItem::RevolverGun:
		Tell(TEXT("[{Revolver}] revolver. [Right mouse] aims. Six quick shots. Aim for the head."), 8.f);
		break;
	case EBWItem::ShotgunGun: Tell(TEXT("[{Shotgun}] shotgun. Best close up. [{Reload}] reloads. Aim for the head."), 8.f); break;
	case EBWItem::RifleGun:
		Tell(TEXT("[{Rifle}] rifle. Aim with [Right mouse]. Slow, but it reaches the far trees."), 8.f);
		break;
	case EBWItem::PistolGun:
		Tell(TEXT("[{Revolver}] changes between your handguns. The 1911 is quicker to load than the revolver."), 8.f);
		break;
	case EBWItem::MagnumGun: Tell(TEXT("[{Revolver}] Desert Eagle. Seven rounds that stop almost anything."), 8.f); break;
	case EBWItem::LeverRifle:
		Tell(TEXT("[{Rifle}] changes between your rifles. The lever rifle is faster than the bolt."), 8.f);
		break;
	case EBWItem::M14Rifle: Tell(TEXT("[{Rifle}] M14. Twenty rounds, as fast as you can pull the trigger."), 8.f); break;
	case EBWItem::AK47Gun:
	case EBWItem::MP5Gun:
		Tell(TEXT("[{Shotgun}] changes between shotgun and automatics. Hold [Left mouse] to keep firing. Short bursts hit more."),
		     9.f);
		break;
	case EBWItem::Logbook:
		bLogged = true;
		Save(Ph == EBWPhase::Hide && Pl->Carry.bTorch ? EBWPhase::ToCabin : Ph);
		break;
	case EBWItem::Radio:
		bRadioTried = true;
		Say(TEXT("You"), TEXT("Dead. The set runs off the generator at the mast."), 4.5f);
		P->bLive = false;
		break;
	case EBWItem::Note: OpenNote(P->Amount); break;
	case EBWItem::Recorder:
		if (A) A->Play(TEXT("TapeHale_0"), .8f);
		OpenNote(3);
		Tell(TEXT("[{Song}] plays birdsong. Small things run from it. Big ones stop. Then the tape has to rewind."), 14.f);
		break;
	case EBWItem::Tape:
		if (A) A->Play(P->Amount == 2 ? TEXT("TapeHale_1") : TEXT("TapeHale_2"), .8f);
		OpenNote(P->Amount == 2 ? 4 : 5);
		break;
	case EBWItem::Deck:
		World->SetDeck(true);
		Enter(EBWPhase::Siege);
		break;
	case EBWItem::Lever:
		if (Ph == EBWPhase::Siege) // it gave out in the middle of the tapes
		{
			bPower = true;
			P->bLive = false;
			World->SetPower(true);
			World->SetLever(1.f);
			if (A) A->PlayAt(TEXT("GenStart"), World->In(TEXT("mast"), FVector(260, 170, 60)), 1.f, 1.f, 6000.f);
			PlayTapes(true);
			SpawnAt = FMath::Max(SpawnAt, 5.f);
			HintTime = 0.f;
			Run.Aired = 1.f - SiegeLeft / SiegeAll;
			Run.Coughs = Coughs;
			Save(Ph);
			break;
		}
		bPower = Run.bPower = true;
		P->bLive = false;
		GenTime = .01f;
		World->SetPower(true);
		World->SetLever(1.f);
		if (A) A->PlayAt(TEXT("GenStart"), World->In(TEXT("mast"), FVector(260, 170, 60)), 1.f, 1.f, 6000.f);
		MothAt = 4.5f;
		for (auto& C : Cryptids)
			if (IsValid(C)) C->Leave(); // the wood goes quiet before it comes
		Say(TEXT("Ranger, from the mast speaker"), TEXT("...lo? Who's on the Hollow Pine set? That trail closed at dusk."), 5.f,
		    3.4f);
		Say(TEXT("You"), TEXT("There are things out here. They're hunting me."), 3.6f, .2f);
		Say(TEXT("Ranger"), TEXT("Then Hale wasn't lying. He went up in October and never signed out."), 5.4f, .3f);
		Say(TEXT("Ranger"),
		    TEXT("Take the gate key and the radio from beside the generator. Get to the trailhead. I'm on my way."), 5.8f, .3f);
		Save(Ph);
		break;
	case EBWItem::GateLock:
		World->SetChain(false);
		P->bLive = false;
		P->SetActorHiddenInGame(true);
		if (A) A->Play(TEXT("ChainRattle"));
		Enter(EBWPhase::Ambush);
		break;
	case EBWItem::Truck: Finish(true); break;
	default: break;
	}
}
