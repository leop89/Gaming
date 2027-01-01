// The story minute by minute: goals, radio lines, encounters, the last stand, and the music that goes with them.
#include "BWGameMode.h"
#include "UnrealClient.h"
#include "BWController.h"
#include "BWWorld.h"
#include "BWRanger.h"
#include "BWSky.h"
#include "BWStorm.h"
#include "BWBird.h"
#include "BWCryptid.h"
#include "BWItems.h"
#include "BWAudio.h"
#include "BWSave.h"
#include "BWTuning.h"
#include "BWFx.h"
#include "Camera/CameraActor.h"
#include "Components/AudioComponent.h"

void ABWGameMode::Say(const TCHAR* Who, const TCHAR* Text, float Sec, float Delay)
{
	float At = Delay;
	for (const FBWLine& L : Queue) At += L.Time;
	if (Delay > 0.f) Queue.Add({TEXT(""), TEXT(""), Delay});
	Queue.Add({Who, Text, Sec});
}

// Awake in the dark, in the wet grass. Nothing sings, and something is already watching from the edge of the field.
void ABWGameMode::BeginOmen()
{
	UBWAudio* A = UBWAudio::Get(this);
	for (auto& B : Birds)
		if (IsValid(B)) B->Vanish();
	Save(EBWPhase::Omen, true);
	World->SetChain(true);
	Sky->Set(1.f);
	Storm->Often = 7.f; // it has moved off, but it still lights the hills
	if (A) A->Play(TEXT("Sting"), .6f);
	ABWPlayer* Pl = ABWPlayer::Get(this);
	if (!Pl) return;
	const FVector E = Pl->GetActorLocation();
	FVector At = E;
	const FVector ToHide = (World->PlaceAt(TEXT("hide")) - E).GetSafeNormal2D();
	for (float Dist : {2300.f, 1900.f, 2700.f})
	{
		bool bOk = false;
		for (float Ang : {38.f, -38.f, 52.f, -52.f, 26.f, -26.f, 70.f, -70.f})
		{
			At = World->Ground(E + ToHide.RotateAngleAxis(Ang, FVector::UpVector) * Dist);
			FHitResult H;
			if (!World->Blocked(At, 80.f) &&
			    !GetWorld()->LineTraceSingleByChannel(H, Pl->EyeLocation(), At + FVector(0, 0, 120), ECC_Visibility))
			{
				bOk = true;
				break;
			}
		}
		if (bOk) break;
	}
	Figure = GetWorld()->SpawnActor<ABWCryptid>(At, (E - At).Rotation());
	Figure->Setup(EBWKind::Crawler, Difficulty);
	Figure->StandAndStare();
	Cryptids.Add(Figure);
	Seen.FindOrAdd(TEXT("Figure"))++;
	Say(TEXT("You"), TEXT("It's dark. How long was I out?"), 3.8f, 1.f);
	Say(TEXT("You"), TEXT("No birds. Nothing's singing."), 3.4f, .5f);
	Say(TEXT("You"), TEXT("Something is out there. Watching me."), 3.8f, .6f);
	Tell(TEXT("The hide is close. Your camera still works: its flash lights the dark."), 9.f);
}

void ABWGameMode::Enter(EBWPhase P)
{
	const EBWPhase Was = Ph;
	Ph = P;
	PhaseTime = 0.f;
	QuietTime = 0.f;
	UBWAudio* A = UBWAudio::Get(this);
	if (A && P != Was && P != EBWPhase::Lost && P != EBWPhase::Won) A->Play(TEXT("Objective"), .7f);
	switch (P)
	{
	case EBWPhase::FirstLight:
		Tell(TEXT("[{Forward} {Left} {Back} {Right}] to walk.   Hold [Right mouse] to raise the camera."), 9.f);
		break;
	case EBWPhase::Field:
		Save(P);
		Sky->Glide(.08f, 20.f);
		Say(TEXT("You"), TEXT("That's the wood done. Now the open field, just through those trees."), 4.8f, .6f);
		break;
	case EBWPhase::Storm: BeginStorm(); break;
	case EBWPhase::Omen: BeginOmen(); break;
	case EBWPhase::Hide:
		World->SetHideLantern(true);
		Storm->Set(.2f, 0.f, 25.f);
		Storm->Often = 16.f;
		Say(TEXT("You"), TEXT("It doesn't come inside. Good. Think."), 4.f, .8f);
		break;
	case EBWPhase::ToCabin:
		Storm->Often = 0.f;
		Storm->Set(.10f, 0.f, 30.f);
		Storm->WetGoal = .65f;
		Save(P, true);
		Tell(TEXT("Your camera flash stuns what hunts you. Raise it and shoot."), 8.f);
		break;
	case EBWPhase::Cabin: Save(P); break;
	case EBWPhase::ToMast:
		Save(P);
		Tell(TEXT("Follow the trail posts to the radio mast."), 6.f);
		break;
	case EBWPhase::Mast: Save(P); break;
	case EBWPhase::Camp:
		Save(P);
		Say(TEXT("Ranger"), TEXT("Hale camped just off the trail, past the mast. See if he left anything."), 5.5f, 1.2f);
		Tell(TEXT("Run with [{Sprint}]. Jump with [{Jump}]. Step aside when something charges."), 7.f);
		break;
	case EBWPhase::WalkBack: Save(P); break;
	case EBWPhase::Ambush:
		Save(P);
		// the gate has an owner. Whatever followed you here thinks better of it.
		for (auto& C : Cryptids)
			if (IsValid(C) && C->Kind >= EBWKind::Mothman) C->Leave();
		Wendigos = 0;
		SiegeAll = SiegeLeft = BWT::D(TEXT("Director.AmbushSeconds"), Difficulty);
		SpawnAt = 9.f;
		SiegeCount = 0;
		Say(TEXT("Ranger"), TEXT("Stop. Don't take that road. The bridge is gone."), 4.6f, .8f);
		Say(TEXT("Ranger"), TEXT("Nobody can reach you before daylight. I'm sorry."), 4.4f, .3f);
		Say(TEXT("You"), TEXT("The chain. They heard the chain."), 3.4f, 1.f);
		break;
	case EBWPhase::ToPond:
		Save(P);
		for (auto& C : Cryptids)
			if (IsValid(C)) C->Leave();
		Say(TEXT("You"), TEXT("They're not guarding the road. They just don't stop. Not until morning."), 4.8f, 1.5f);
		Say(TEXT("Ranger"), TEXT("If those tapes work, the mast speakers reach the whole valley."), 5.f, .8f);
		Say(TEXT("You"), TEXT("Then I'll bring them morning. Boat first, then the cabin."), 4.6f, .4f);
		break;
	case EBWPhase::ToTape: Save(P); break;
	case EBWPhase::Return:
		Save(P);
		Say(TEXT("You"), TEXT("That's all three. Back up to the mast."), 4.f, 1.5f);
		break;
	case EBWPhase::Siege:
		Save(P);
		SiegeAll = SiegeLeft = BWT::D(TEXT("Director.SiegeSeconds"), Difficulty);
		SpawnAt = 9.f;
		SiegeLeft *= 1.f - Run.Aired;
		SiegeCount = 0;
		Coughs = Run.Coughs;
		for (auto& C : Cryptids)
			if (IsValid(C)) C->Leave();
		PlayTapes(true);
		Say(TEXT("Ranger"), TEXT("I can hear birds on this thing. Keep it playing!"), 4.6f, 4.f);
		Say(TEXT("You"), TEXT("They hate it. They're coming to shut it off."), 4.f, 1.f);
		break;
	case EBWPhase::Daybreak:
		Storm->Set(.05f, 0.f, 20.f);
		Storm->WetGoal = .4f;
		for (auto& C : Cryptids)
			if (IsValid(C)) C->Leave();
		if (TapeSound) TapeSound->FadeOut(9.f, 0.f);
		TapeSound = nullptr;
		Sky->Glide(.10f, 34.f);
		if (Birds.IsEmpty()) PlaceBirds();
		StalkAt = 30.f;
		Save(P);
		Say(TEXT("You"), TEXT("That's not the tape."), 3.6f, 5.f);
		Say(TEXT("You"), TEXT("That's them. They're singing."), 4.f, .8f);
		Say(TEXT("Ranger"), TEXT("Sun's up. We got a truck across the ford. Come down to the gate."), 5.2f, 3.f);
		Say(TEXT("You"), TEXT("What about Hale?"), 3.f, 3.f);
		Say(TEXT("Ranger"), TEXT("We found Hale's pack under the bridge. He nearly made it."), 5.f, 1.2f);
		break;
	case EBWPhase::Escape:
		World->SetTruck(true, 62.f);
		for (auto& C : Cryptids)
			if (IsValid(C)) C->Leave();
		if (Birds.IsEmpty()) PlaceBirds();
		if (Driver) Driver->Destroy();
		Driver = GetWorld()->SpawnActor<ABWRanger>();
		Driver->Drive(World->TruckRoot());
		DriveTime = 0.f;
		break;
	default: break;
	}
}

void ABWGameMode::Tick(float Dt)
{
	Super::Tick(Dt);
	Dt = FMath::Min(Dt, .1f);
	if (!World || !Sky) return;
	if (Note < 0) HintTime = FMath::Max(0.f, HintTime - Dt); // hints and voices wait until the page is put away
	ToastTime = FMath::Max(0.f, ToastTime - Dt);
	TitleTime = FMath::Max(0.f, TitleTime - Dt);
	Card.Age += Dt;
	if (PictureIn > 0 && --PictureIn == 0) FScreenshotRequest::RequestScreenshot(false);
	if (Witness)
	{
		WitnessFor += Dt;
		if ((WitnessFor > .12f && !bWantPicture) || WitnessFor > 1.f)
		{
			Witness->Destroy();
			Witness = nullptr;
			Sky->bDeep = false;
		}
	}
	AttackGap = FMath::Max(0.f, AttackGap - Dt);
	Cryptids.RemoveAll([](const TObjectPtr<ABWCryptid>& C) { return !IsValid(C) || C->Mood == EBWMood::Gone; });
	Birds.RemoveAll([](const TObjectPtr<ABWBird>& B) { return !IsValid(B); });
	if (Queue.Num() && Note < 0)
	{
		FBWLine& L = Queue[0];
		if (Lines.IsEmpty() || Lines[0].Text != L.Text)
		{
			Lines.Reset();
			if (!L.Text.IsEmpty())
			{
				Lines.Add(L);
				if (UBWAudio* A = UBWAudio::Get(this))
					if (L.Who.StartsWith(TEXT("Ranger")))
					{
						A->Play(TEXT("RadioOpen"), .7f);
						// each line has its own recording; the words are always on screen as well
						static const TCHAR* First[] = {TEXT("...lo"),      TEXT("Take"),       TEXT("-"),     TEXT("Get in"),
						                               TEXT("Then Hale"),  TEXT("Hale"),       TEXT("Stop"),  TEXT("Nobody"),
						                               TEXT("If those"),   TEXT("I can hear"), TEXT("Sun's"), TEXT("We found"),
						                               TEXT("Hollow Pine")};
						for (int32 i = 0; i < UE_ARRAY_COUNT(First); ++i)
							if (L.Text.StartsWith(First[i])) A->Play(*FString::Printf(TEXT("RadioVoice_%d"), i), .75f);
					}
			}
		}
		L.Time -= Dt;
		if (L.Time <= 0.f)
		{
			Queue.RemoveAt(0);
			Lines.Reset();
		}
	}
	Mood(Dt);
	if (!bPlaying)
	{
		MenuScene(Dt);
		return;
	}
	if (bEnding)
	{
		EndTime += Dt;
		FadeOut = FMath::Clamp((EndTime - (bWon ? .4f : 1.1f)) / 1.3f, 0.f, 1.f);
		if (EndTime > (bWon ? 2.0f : 2.7f))
		{
			bPlaying = false;
			if (ABWController* PC = Cast<ABWController>(GetWorld()->GetFirstPlayerController())) PC->Open(EBWPage::End);
		}
		return;
	}
	Run.Seconds += Dt;
	if (Cine >= 0.f) // the storm has you: nothing else happens
	{
		Knockout(Dt);
		return;
	}
	PhaseTime += Dt;
	Story(Dt);
	TickSeeds(Dt);
	World->Topple(Dt);
	Shadow(Dt);
	Song(Dt);
	if (Ph == EBWPhase::Siege || Ph == EBWPhase::Ambush)
		Siege(Dt);
	else
		Encounters(Dt);
}

// Shown the moment the camera goes up, and kept there until the first picture is taken.
void ABWGameMode::TeachPhotos(const ABWPlayer* P)
{
	if (Run.Species.Num() > 0) return;
	if (P->IsAiming())
	{
		if (Lesson == 0) Tell(TEXT("Scroll the wheel to zoom.   [Left mouse] takes the picture."), 1.5f);
		Lesson = 1;
		HintTime = FMath::Max(HintTime, 1.5f);
	}
	else
	{
		if (Lesson == 1) PhaseTime = FMath::Min(PhaseTime, 12.f);
		Lesson = 0;
		if (PhaseTime > 24.f && HintTime <= 0.f)
		{
			Tell(TEXT("Listen for birdsong and follow the marker. Walk softly: running scares birds away."), 8.f);
			PhaseTime = 0.f;
		}
	}
}

// A truck comes up the road with a man at the wheel. He climbs out, he speaks to you, you blink, and there is only his hat.
void ABWGameMode::DriveIn(float Dt)
{
	UBWAudio* A = UBWAudio::Get(this);
	constexpr float Stop = 7.f, Door = 7.9f, Blink = Door + 4.9f;
	const float Old = DriveTime;
	const ABWPlayer* You = ABWPlayer::Get(this);
	DriveTime += Dt;
	// he sits with the engine running until you come up to the gate; if you walk right up to him, it ends sooner
	if (Old < Door && You && FVector::Dist2D(You->GetActorLocation(), World->TruckAt()) > 1050.f)
		DriveTime = FMath::Min(DriveTime, Door - .01f);
	if (Driver && You && Old > Door + 2.f && Old < Blink - .2f &&
	    FVector::Dist2D(You->GetActorLocation(), Driver->StoodAt()) < 210.f)
		DriveTime = Blink - .17f;
	const float t = DriveTime;
	auto Now = [&](float At) { return Old < At && t >= At; };
	World->SetTruck(true, FMath::Max(4.2f, 62.f - 62.f * (1.f - FMath::Square(1.f - FMath::Clamp(t / Stop, 0.f, 1.f)))));
	World->SetGateOpen(FMath::SmoothStep(0.f, 1.f, (t - 4.5f) / 2.2f));
	// the door moves with his arm: a shove, a pause while he turns, then out of his way
	const float d = t - Door;
	auto Key = [&](float a, float b, float Deg) { return Deg * FMath::SmoothStep(a, b, d); };
	World->SetTruckDoor(Key(.5f, 1.05f, 22.f) + Key(1.35f, 2.65f, 22.f));
	if (Now(4.5f) && A) A->PlayAt(TEXT("GateOpen"), World->PlaceAt(TEXT("gate")), 1.f);
	if (!Driver) return;
	if (Now(Door)) Driver->StepOut();
	if (Now(Door + .5f) && A) A->PlayAt(TEXT("Door"), World->TruckAt() + FVector(0, 0, 100), 1.f, .9f, 3000.f);
	for (float Foot : {1.95f, 2.35f, 2.8f})
		if (Now(Door + Foot) && A)
			A->PlayAt(*FString::Printf(TEXT("Step_Leaf_%d"), FMath::RandRange(0, 3)), World->Ground(Driver->StoodAt()), .8f, .9f,
			          2600.f);
	if (Now(Door + 2.2f))
	{
		Say(TEXT("The driver"), TEXT("There you are. It's all right now. You can come"), 4.f);
		if (UBWAudio* Au = UBWAudio::Get(this)) Au->Play(TEXT("DriverVoice"), .9f);
	}
	// one blink
	Lids = FMath::SmoothStep(Blink - .16f, Blink, t) * (1.f - FMath::SmoothStep(Blink + .22f, Blink + .50f, t));
	if (Now(Blink + .08f))
	{
		Driver->Vanish();
		Queue.Reset();
		Lines.Reset();
		bHushed = true; // the dawn chorus stops with him
		for (auto& B : Birds)
			if (IsValid(B)) B->Vanish();
		if (A)
		{
			A->Play(TEXT("EarRing"), .28f, 1.1f);
			A->Play(TEXT("Sting"), .45f, .8f);
		}
		// and up the trail, where you came from, somebody has been watching all along
		const FVector Far = World->TrailPoint(World->TrailLength() - 46.f);
		if (ABWCryptid* X = GetWorld()->SpawnActor<ABWCryptid>(World->Ground(World->Resolve(Far, 90.f)), FRotator::ZeroRotator))
		{
			X->Setup(EBWKind::Sasquatch, Difficulty);
			X->SetActorRotation((World->TruckAt() - X->GetActorLocation()).GetSafeNormal2D().Rotation());
			X->bStatue = true;
			Cryptids.Add(X);
		}
		Say(TEXT("You"), TEXT("Hello?"), 2.f, 1.6f);
		Say(TEXT("You"), TEXT("He was right there."), 2.8f, .5f);
		Say(TEXT("Ranger"), TEXT("Hollow Pine, this is Cole. I'm still at the ford. Who's driving my truck?"), 6.2f, 1.2f);
		Say(TEXT("You"), TEXT("The keys are in it."), 3.f, 1.f);
	}
	if (Now(Blink + 1.2f))
	{
		const FVector T = World->TruckAt();
		Put(EBWItem::Truck, 60, T + FRotator(0, World->PlaceYaw(TEXT("gate")), 0).RotateVector(FVector(40, -92, 120)), 0);
	}
}

void ABWGameMode::Story(float Dt)
{
	ABWPlayer* P = ABWPlayer::Get(this);
	if (!P) return;
	const FVector E = P->GetActorLocation();
	const bool bSafe = World->InSafeRoom(E);
	UBWAudio* A = UBWAudio::Get(this);
	RefreshItems();
	if (Note >= 0)
	{
		NoteTime += Dt;
		QuietTime = 0.f;
		SafeGrace = FMath::Max(SafeGrace, 1.5f); // nothing jumps on someone who is reading
		if (NoteTime > 1.f && FVector::Dist2D(E, NoteFrom) > 240.f) CloseNote();
	}
	if (bSafe)
		SafeGrace = FMath::Max(SafeGrace, 3.f);
	else
		SafeGrace = FMath::Max(0.f, SafeGrace - Dt);
	if (GenTime > 0.f) GenTime += Dt;
	if (bPower && !GenSound && A)
		GenSound = A->LoopAt(TEXT("GenLoop"), World->In(TEXT("mast"), FVector(260, 170, 60)), .55f, 5200);
	switch (Ph)
	{
	case EBWPhase::FirstLight:
		TeachPhotos(P);
		if (Run.Species.Num() >= BWT::I(TEXT("Bird.SpeciesNeeded")) && Card.Age > 3.2f) Enter(EBWPhase::Field);
		break;
	case EBWPhase::Field:
		if (!bInField && World->InField(E, .8f))
		{
			bInField = true;
			Say(TEXT("You"), TEXT("Oh, look at this. They're everywhere."), 3.8f, .4f);
		}
		if (Fielded.Num() >= BWT::I(TEXT("Bird.FieldNeeded")) && Card.Age > 3.6f && World->InField(E, .95f))
			Enter(EBWPhase::Storm);
		break;
	case EBWPhase::Storm: StormWalk(Dt); break;
	case EBWPhase::Omen:
		if (IsValid(Figure) && Figure->bStatue && (PhaseTime > 13.f || FVector::Dist2D(Figure->GetActorLocation(), E) < 1050.f))
			Figure->Hit(EBWHit::Flash, 0.f, E);
		if (bSafe && World->TrailMetres(E) < 260.f) Enter(EBWPhase::Hide);
		break;
	case EBWPhase::Hide:
		LookBack(Dt);
		if (P->Carry.bTorch && bLogged) { Enter(EBWPhase::ToCabin); }
		break;
	case EBWPhase::ToCabin:
		if (bSafe && World->TrailMetres(E) > 330.f) Enter(EBWPhase::Cabin);
		break;
	case EBWPhase::Cabin:
		if (P->Carry.bFlareGun && bRadioTried) Enter(EBWPhase::ToMast);
		break;
	case EBWPhase::ToMast:
		if (FVector::Dist2D(E, World->PlaceAt(TEXT("mast"))) < 1150.f) Enter(EBWPhase::Mast);
		break;
	case EBWPhase::Mast:
		if (MothAt > 0.f)
		{
			MothAt -= Dt;
			if (MothAt <= 0.f)
			{
				if (A) A->Play(TEXT("Sting"), .6f);
				bMothCame = true;
				Spawn(EBWKind::Mothman, 2600.f, 150.f);
				Tell(TEXT("Something is drawn to the light. Step aside when it dives, then use the flare gun."), 7.f);
			}
		}
		if (bMothCame)
		{
			MothFor += Dt;
			bool bHere = false;
			for (const auto& C : Cryptids) bHere |= IsValid(C) && C->Kind == EBWKind::Mothman && C->IsActive();
			// the way back opens once it is beaten, or once you have stood up to it long enough
			if (P->Carry.bKey && (!bHere || MothFor > 40.f)) Enter(EBWPhase::Camp);
		}
		break;
	case EBWPhase::Camp:
		if (P->Carry.bRecorder) Enter(EBWPhase::WalkBack);
		break;
	case EBWPhase::ToPond:
		if (P->Carry.Tapes & 2) Enter(P->Carry.Tapes & 4 ? EBWPhase::Return : EBWPhase::ToTape);
		break;
	case EBWPhase::ToTape:
		if (P->Carry.Tapes & 4) Enter(EBWPhase::Return);
		break;
	case EBWPhase::Daybreak:
		if (FVector::Dist2D(E, World->PlaceAt(TEXT("gate"))) < 3400.f && PhaseTime > 5.f) Enter(EBWPhase::Escape);
		break;
	case EBWPhase::Escape: DriveIn(Dt); break;
	default: break;
	}
}

// Set pieces, by distance along the trail. N is the number on Normal; Easy meets one fewer of a group. None at all means only
// the sound of something moving: the wood should be quiet more often than not.
struct FBWBeat
{
	float At;
	EBWPhase In;
	EBWKind K;
	int32 N;
	float Dist, Side;
};

static const FBWBeat Beats[] = {{214, EBWPhase::ToCabin, EBWKind::Crawler, 1, 1900, 25},
                                {262, EBWPhase::ToCabin, EBWKind::Crawler, 0, 1300, 150},
                                {304, EBWPhase::ToCabin, EBWKind::Nightcrawler, 2, 1700, 60},
                                {362, EBWPhase::ToCabin, EBWKind::Crawler, 2, 1900, -40},
                                {428, EBWPhase::ToMast, EBWKind::Crawler, 0, 1200, -120},
                                {462, EBWPhase::ToMast, EBWKind::Nightcrawler, 3, 1800, 30},
                                {566, EBWPhase::Camp, EBWKind::Crawler, 0, 1100, 170},
                                {606, EBWPhase::Camp, EBWKind::Sasquatch, 1, 2300, 10},
                                {684, EBWPhase::WalkBack, EBWKind::Nightcrawler, 0, 1200, -140},
                                {704, EBWPhase::WalkBack, EBWKind::Crawler, 2, 1800, 45},
                                {756, EBWPhase::WalkBack, EBWKind::Wendigo, 0, 2600, 35},
                                // the second time round, over ground last seen in sunshine
                                {34, EBWPhase::ToPond, EBWKind::Crawler, 0, 1200, 160},
                                {66, EBWPhase::ToPond, EBWKind::Nightcrawler, 3, 1800, 30},
                                {112, EBWPhase::ToPond, EBWKind::Crawler, 0, 1100, -150},
                                {142, EBWPhase::ToPond, EBWKind::Sasquatch, 1, 2300, -15},
                                {214, EBWPhase::ToPond, EBWKind::Crawler, 3, 1900, -50},
                                {286, EBWPhase::ToTape, EBWKind::Crawler, 2, 1900, 40},
                                {334, EBWPhase::ToTape, EBWKind::Mothman, 1, 2600, 160},
                                {376, EBWPhase::ToTape, EBWKind::Nightcrawler, 0, 1200, 130},
                                {424, EBWPhase::Return, EBWKind::Nightcrawler, 3, 1800, -30},
                                {468, EBWPhase::Return, EBWKind::Sasquatch, 1, 2300, 20},
                                {508, EBWPhase::Return, EBWKind::Crawler, 0, 1200, 140}};

/** the trail is a loop, so only the stretch the player is meant to be on counts */
static FVector2f Stretch(EBWPhase P)
{
	switch (P)
	{
	case EBWPhase::ToCabin: return FVector2f(180, 402);
	case EBWPhase::ToPond: return FVector2f(0, 300);
	case EBWPhase::ToTape: return FVector2f(240, 420);
	case EBWPhase::Return: return FVector2f(396, 560);
	default: return P <= EBWPhase::Mast ? FVector2f(396, 540) : FVector2f(520, 9999);
	}
}

bool ABWGameMode::FireBeat(float M)
{
	constexpr int32 Num = UE_ARRAY_COUNT(Beats);
	while (NextBeat < Num && Beats[NextBeat].In < Ph) ++NextBeat;
	if (NextBeat >= Num || Beats[NextBeat].In != Ph || M < Beats[NextBeat].At) return false;
	// one thing at a time, with a breath in between. Someone who ran past the smaller ones does not meet them all at once.
	while (NextBeat + 1 < Num && Beats[NextBeat + 1].In == Ph && M >= Beats[NextBeat + 1].At) ++NextBeat;
	const FBWBeat& B = Beats[NextBeat];
	const bool bBig = B.N > 0 && B.K >= EBWKind::Mothman;
	if (ActiveCount() > 0)
	{
		if (bBig) // the wood empties before it comes
			for (auto& C : Cryptids)
				if (IsValid(C)) C->Leave();
		return bBig;
	}
	if (QuietTime < BWT::D(TEXT("Director.Breath"), Difficulty)) return false;
	++NextBeat;
	UBWAudio* A = UBWAudio::Get(this);
	const ABWPlayer* P = ABWPlayer::Get(this);
	if (B.N == 0)
	{
		const FVector At = P->GetActorLocation() + P->GetActorForwardVector().RotateAngleAxis(B.Side, FVector::UpVector) * B.Dist;
		if (A) A->PlayAt(*FString::Printf(TEXT("Snap_%d"), NextBeat % 3), World->Ground(At, 40.f), 1.2f, .85f, 4500.f);
		if (B.K == EBWKind::Wendigo) // something by the gate has learned a voice
		{
			if (A) A->PlayAt(TEXT("Wend_Call_0"), World->Ground(At, 230.f), 1.f, 1.f, 9000.f);
			Say(TEXT("Somebody ahead"), TEXT("Help me. Over here. Help me."), 4.4f);
			Say(TEXT("You"), TEXT("That's not a person."), 2.8f, .9f);
		}
		QuietTime = 0.f;
		return true;
	}
	const int32 N = Difficulty == 0 ? FMath::Max(1, B.N - 1) : B.N;
	for (int32 i = 0; i < N; ++i) Spawn(B.K, B.Dist, B.Side + i * 24.f);
	if (B.K == EBWKind::Sasquatch)
	{
		if (IsValid(Stalker)) Stalker->Leave(); // the follower makes way for the one that means it
		StalkAt = 70.f;
		Tell(TEXT("It cannot turn while charging. Step sideways, then keep firing."), 6.f);
		if (A) A->Play(TEXT("Sting"), .5f);
	}
	if (B.K == EBWKind::Nightcrawler && Seen.FindRef(BW::KindName(B.K)) <= N)
		Tell(TEXT("Nightcrawlers. Fast, but one flash sends them reeling."), 5.f);
	return true;
}

/** Bigfoot follows. The morning after, it only watches from far off among the trees; after dark it closes in whenever your back
 * is turned. */
void ABWGameMode::Shadow(float Dt)
{
	const ABWPlayer* P = ABWPlayer::Get(this);
	if (!P) return;
	const bool bDay = Ph == EBWPhase::Daybreak,
	           bNight = Ph == EBWPhase::ToCabin || Ph == EBWPhase::ToMast || Ph == EBWPhase::Camp || Ph == EBWPhase::WalkBack ||
			            Ph == EBWPhase::ToPond || Ph == EBWPhase::ToTape || Ph == EBWPhase::Return;
	// the valley knows he is about: somebody knocks on a tree, a long way off, and sometimes something answers
	if (bNight && !World->InSafeRoom(P->GetActorLocation()) && (KnockAt -= Dt) <= 0.f)
	{
		bAnswer = !bAnswer && FMath::FRand() < .6f;
		KnockAt = bAnswer ? FMath::FRandRange(3.5f, 6.f) : FMath::FRandRange(38.f, 80.f);
		if (UBWAudio* A = UBWAudio::Get(this))
		{
			const FVector At = P->GetActorLocation() + FMath::VRand().GetSafeNormal2D() * FMath::FRandRange(5000.f, 9000.f);
			if (FMath::FRand() < .38f)
				A->PlayAt(*FString::Printf(TEXT("Sasq_Whoop_%d"), FMath::RandRange(0, 1)), World->Ground(At, 200.f), .9f,
				          FMath::FRandRange(.92f, 1.04f), 16000.f);
			else
				A->PlayAt(*FString::Printf(TEXT("Sasq_Knock_%d"), FMath::RandRange(0, 2)), World->Ground(At, 200.f), .85f,
				          FMath::FRandRange(.88f, 1.06f), 14000.f);
		}
	}
	if (IsValid(Stalker) && Stalker->IsActive())
	{
		if ((!bDay && !bNight && Ph != EBWPhase::Cabin && Ph != EBWPhase::Mast) || (Stalker->bShy && !bDay)) Stalker->Leave();
		return;
	}
	if (Stalker) // killed or gone: another takes up the trail in time
	{
		Stalker = nullptr;
		StalkAt = Difficulty == 0 ? 60.f : Difficulty == 1 ? 45.f : 32.f;
	}
	if ((!bDay && !bNight) || World->InSafeRoom(P->GetActorLocation()) || ActiveCount() > 0) return;
	StalkAt -= Dt;
	if (StalkAt <= 0.f) SendStalker(bDay);
}

ABWCryptid* ABWGameMode::SendStalker(bool bDay)
{
	Stalker = Spawn(EBWKind::Sasquatch, bDay ? 3300.f : 2900.f, 180.f);
	if (!Stalker) return nullptr;
	Stalker->bStalker = true;
	Stalker->bShy = bDay;
	return Stalker;
}

void ABWGameMode::Encounters(float Dt)
{
	if (Ph < EBWPhase::ToCabin || Ph == EBWPhase::Cabin || Ph >= EBWPhase::Siege || Note >= 0) return;
	const ABWPlayer* P = ABWPlayer::Get(this);
	if (!P || World->InSafeRoom(P->GetActorLocation())) return;
	if (ActiveCount() == 0) QuietTime += Dt;
	const FVector2f In = Stretch(Ph);
	float Off = 0.f;
	const float M = World->TrailMetres(P->GetActorLocation(), &Off, In.X, In.Y);
	if (Ph != EBWPhase::Mast && Off < 4000.f && FireBeat(M)) return;
	if (Ph == EBWPhase::Return && M > 526.f) return; // the box is right there: let them reach it
	// dawdling is not safe either
	if (QuietTime > BWT::D(TEXT("Director.RoamGap"), Difficulty) && !(Ph == EBWPhase::Mast && bPower))
		Spawn(FMath::RandRange(0, 2) == 0 ? EBWKind::Nightcrawler : EBWKind::Crawler, 1900.f, FMath::RandBool() ? 140.f : -140.f);
}

bool ABWGameMode::BigOneHere() const
{
	for (const auto& C : Cryptids)
		if (IsValid(C) && C->IsActive() && !C->Creeping() && C->Kind >= EBWKind::Mothman) return true;
	return false;
}

void ABWGameMode::Siege(float Dt)
{
	ABWPlayer* P = ABWPlayer::Get(this);
	if (!P) return;
	const bool bGate = Ph == EBWPhase::Ambush;
	const float D = FVector::Dist2D(P->GetActorLocation(), World->PlaceAt(bGate ? TEXT("gate") : TEXT("mast")));
	if (bGate || (bPower && D < 4200.f))
		SiegeLeft -= Dt;
	else if (bPower && HintTime <= 0.f)
		Tell(TEXT("They will reach the box if nobody is there. Get back to the mast."), 3.f);
	if (SiegeLeft <= 0.f)
	{
		SiegeLeft = 0.f;
		Enter(bGate ? EBWPhase::ToPond : EBWPhase::Daybreak);
		return;
	}
	if (!bGate)
	{
		// the sky turns while the tapes play
		const float Lit = FMath::SmoothStep(.35f, 1.f, 1.f - SiegeLeft / SiegeAll);
		Sky->Glide(FMath::Lerp(1.f, .33f, Lit), 20.f);
		const int32 Max = Difficulty == 0 ? 1 : 2;
		if (bPower && Coughs < Max && 1.f - SiegeLeft / SiegeAll > float(Coughs + 1) / (Max + 1) + .06f) GoSilent();
	}
	if (bGate && SiegeAll - SiegeLeft > 11.f && !BigOneHere() &&
	    (Wendigos == 0 || (Difficulty == 2 && Wendigos == 1 && SiegeLeft < SiegeAll * .35f)))
	{
		++Wendigos;
		if (ABWCryptid* X = Spawn(EBWKind::Wendigo, 2200.f, FMath::RandBool() ? 38.f : -38.f))
			if (UBWAudio* A = UBWAudio::Get(this)) A->PlayAt(TEXT("Wend_Call_1"), X->HeadAt(), 1.f, .94f, 9000.f);
		Say(TEXT("In the trees"), TEXT("Come here. Come here."), 3.f);
		Tell(TEXT("It stands still while you look at it. Keep it in sight. It hates fire."), 7.f);
	}
	SpawnAt -= Dt;
	if (!bGate && bPower && ActiveCount() >= 3) SpawnAt = FMath::Max(SpawnAt, 1.f); // the birdsong holds the rest back
	if (SpawnAt <= 0.f)
	{
		SpawnAt =
		    BWT::D(bGate ? TEXT("Director.SiegeGap") : TEXT("Director.TapeGap"), Difficulty) * FMath::FRandRange(.85f, 1.15f);
		if (!bGate && !bPower) SpawnAt *= .6f; // silence is what they are waiting for
		const float K = 1.f - SiegeLeft / SiegeAll;
		++SiegeCount;
		const float Side = FMath::FRandRange(-75.f, 75.f);
		// never two of the great ones at once; and at the gate it is only ever the Wendigo
		const bool bRoom = !bGate && !BigOneHere();
		if (K > .3f && SiegeCount % 6 == 0 && bRoom)
			Spawn(EBWKind::Sasquatch, 2300.f, Side);
		else if (K > .5f && SiegeCount % 5 == 0 && bRoom)
			Spawn(EBWKind::Mothman, 2600.f, Side);
		else if (SiegeCount % 2)
			Spawn(EBWKind::Crawler, 1900.f, Side);
		else
			for (int32 i = 0; i < 2; ++i) Spawn(EBWKind::Nightcrawler, 1800.f, Side + i * 20.f);
	}
}

// The speakers on the mast. Both hands of the story meet here: the sound that keeps them off, and the engine that carries it.
void ABWGameMode::PlayTapes(bool bOn)
{
	if (TapeSound) TapeSound->FadeOut(bOn ? .1f : .5f, 0.f);
	TapeSound = nullptr;
	if (!bOn) return;
	if (UBWAudio* A = UBWAudio::Get(this))
		TapeSound = A->LoopAt(TEXT("TapeMast"), World->PlaceAt(TEXT("mast")) + FVector(0, 0, 640), .9f, 16000.f);
}

void ABWGameMode::GoSilent()
{
	++Coughs;
	bPower = false;
	PlayTapes(false);
	World->SetPower(false);
	World->SetLever(0.f);
	if (GenSound) GenSound->Stop();
	GenSound = nullptr;
	if (UBWAudio* A = UBWAudio::Get(this))
	{
		A->PlayAt(TEXT("GenDie"), World->In(TEXT("mast"), FVector(260, 170, 60)), 1.f, 1.f, 6000.f);
		A->Play(TEXT("Sting"), .5f);
	}
	SpawnAt = FMath::Min(SpawnAt, 3.f);
	Queue.Reset();
	Say(TEXT("You"), Coughs == 1 ? TEXT("No. No, no. The generator!") : TEXT("Not again!"), 3.f, .5f);
	Tell(TEXT("It's gone quiet. Throw the generator switch again."), 6.f);
}

void ABWGameMode::OpenNote(int32 i)
{
	Note = i;
	NoteTime = 0.f;
	if (const ABWPlayer* P = ABWPlayer::Get(this)) NoteFrom = P->GetActorLocation();
}

bool ABWGameMode::CloseNote()
{
	if (Note < 0 || NoteTime < .35f) return false;
	Note = -1;
	if (UBWAudio* A = UBWAudio::Get(this)) A->Play(TEXT("Page"), .6f, .9f);
	return true;
}

void ABWGameMode::PlaySong()
{
	if (!bPlaying || bEnding) return;
	if (Ph >= EBWPhase::Siege || SongWait > 0.f)
	{
		Pop(Ph >= EBWPhase::Siege ? TEXT("The recorder is wired to the mast") : TEXT("Still rewinding"));
		return;
	}
	SongWait = SongAll = BWT::D(TEXT("Director.SongGap"), Difficulty);
	SongLeft = BWT::F(TEXT("Director.SongSeconds"));
	Heard.Reset();
	if (UBWAudio* A = UBWAudio::Get(this)) A->Play(TEXT("TapeSong"), .85f);
}

void ABWGameMode::Song(float Dt)
{
	SongWait = FMath::Max(0.f, SongWait - Dt);
	if (SongLeft <= 0.f) return;
	SongLeft -= Dt;
	const ABWPlayer* P = ABWPlayer::Get(this);
	if (!P) return;
	const FVector E = P->EyeLocation();
	const float R = BWT::F(TEXT("Director.SongReach"));
	for (int32 i = Cryptids.Num() - 1; i >= 0; --i)
	{
		ABWCryptid* C = Cryptids[i];
		if (!IsValid(C) || !C->IsActive() || C->bStatue || Heard.Contains(C)) continue;
		if (FVector::Dist(C->GetActorLocation(), E) > R * (C->Kind == EBWKind::Mothman ? 1.5f : 1.f)) continue;
		Heard.Add(C);
		if (C->Creeping())
			C->Leave();
		else if (C->Kind == EBWKind::Crawler || C->Kind == EBWKind::Nightcrawler)
			HitCryptid(C, EBWHit::Spray, 9999.f, E);
		else
			C->Reel(E, 3.2f);
	}
}

void ABWGameMode::Mood(float Dt)
{
	UBWAudio* A = UBWAudio::Get(this);
	if (!A) return;
	const float N = Sky->Night();
	const ABWPlayer* P = ABWPlayer::Get(this);
	float Near = 0.f;
	bool bChase = false;
	if (P && bPlaying)
		for (const auto& C : Cryptids)
			if (IsValid(C) && C->IsActive())
			{
				const float D = FVector::Dist(C->GetActorLocation(), P->GetActorLocation());
				// the music does not give away something creeping up on you until it is close
				Near = FMath::Max(Near, FMath::Clamp(1.f - (D - 500.f) / (C->Creeping() ? 700.f : 1900.f), 0.f, 1.f));
				bChase |= C->IsAttacking() && D < 2400.f;
			}
	const bool bSafe = P && bPlaying && N > .5f && World->InSafeRoom(P->GetActorLocation());
	const bool bHush = bPlaying && (Ph == EBWPhase::Omen || Ph == EBWPhase::Storm);
	Danger = BW::Ease(Danger, bSafe ? 0.f : bChase ? 1.f : Near * .6f, bChase ? 3.5f : .7f, Dt);
	Sky->Dread = bPlaying ? Danger * .55f : 0.f;
	const float In = bSafe ? .3f : 1.f;
	const bool bAfter = bPlaying && (Ph == EBWPhase::Daybreak || Ph == EBWPhase::Escape);
	const bool bDay = (N < .3f || bAfter) && !bHush;
	A->Loop(TEXT("Amb_Dawn"), bAfter && !bHushed ? .8f : 0.f, bHushed ? .15f : 7.f);
	if (bHushed) A->Loop(TEXT("Amb_Silence"), .6f, 1.f);
	A->Loop(TEXT("Amb_Day"), bDay ? FMath::Lerp(.75f, .28f, FMath::Clamp(N / .24f, 0.f, 1.f)) : 0.f, 1.4f);
	A->Loop(TEXT("Amb_Silence"), bHush && Ph == EBWPhase::Omen ? .7f : 0.f, 2.f);
	A->Loop(TEXT("Amb_Night"), !bDay && !bHush ? .8f * In : 0.f, 3.f);
	const bool bDark = bPlaying && !bEnding && !bDay && Cine < 0.f;
	const bool bStand = (Ph == EBWPhase::Siege || Ph == EBWPhase::Ambush) && SiegeCount > 0;
	A->Loop(TEXT("Mus_Menu"), !bPlaying ? .30f : bAfter ? .20f : 0.f, 4.f, true);
	A->Loop(TEXT("Mus_Safe"), bSafe ? .55f : 0.f, 2.5f, true);
	A->Loop(TEXT("Mus_Dread"), bDark && !bSafe ? .34f + .16f * Near : 0.f, 3.f, true);
	A->Loop(TEXT("Mus_Tension"), bDark && !bSafe ? .55f * Near : 0.f, 2.f, true);
	A->Loop(TEXT("Mus_Chase"), bDark && !bSafe && (Danger > .72f || bStand) ? (bStand ? .40f : .5f) : 0.f, bChase ? .5f : 3.f,
	        true);
	if (bWasSafe != bSafe) { bWasSafe = bSafe; }
}

void ABWGameMode::MenuScene(float Dt)
{
	if (!MenuCam) return;
	MenuTime += Dt;
	const float a = MenuTime * .035f;
	const FVector H = World->PlaceAt(TEXT("pond")); // a slow drift along the pond's edge, looking across water to the hide
	const FVector At = World->Ground(
	    H + FVector(FMath::Cos(2.5f + FMath::Sin(a) * .10f) * 2700.f, FMath::Sin(2.5f + FMath::Sin(a) * .10f) * 1850.f, 0));
	const FVector C(At.X, At.Y, FMath::Max(At.Z, World->WaterZ) + 145.f + FMath::Sin(a * 1.7f) * 12.f);
	const FVector To = H + FVector(-500, -900, 120) - C;
	MenuCam->SetActorLocationAndRotation(C,
	                                     FRotator(To.Rotation().Pitch + 1.f, To.Rotation().Yaw + FMath::Sin(a * .8f) * 3.f, 0));
}
