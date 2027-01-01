#include "BWGameMode.h"
#include "BWGuns.h"
#include "Engine/StaticMeshActor.h"
#include "BWStream.h"
#include "Misc/App.h"
#include "Birdwatch.h"
#include "BWController.h"
#include "BWWorld.h"
#include "BWRanger.h"
#include "BWSky.h"
#include "BWStorm.h"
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

ABWGameMode::ABWGameMode()
{
	PrimaryActorTick.bCanEverTick = true;
	PrimaryActorTick.bTickEvenWhenPaused = false;
	DefaultPawnClass = ABWPlayer::StaticClass();
	PlayerControllerClass = ABWController::StaticClass();
}

ABWGameMode* ABWGameMode::Get(const UObject* O)
{
	UWorld* W = O ? O->GetWorld() : nullptr;
	return W ? W->GetAuthGameMode<ABWGameMode>() : nullptr;
}

void ABWGameMode::StartPlay()
{
	BWT::Load();
	FBWStore::bTestSlots = ABWBot::Wanted(); // checks and pictures never touch the player's own settings or records
	if (FBWStream::Guest()) FApp::SetUnfocusedVolumeMultiplier(1.f); // it has no window of its own to be in front
	World = GetWorld()->SpawnActor<ABWWorld>();
	World->Build();
	Sky = GetWorld()->SpawnActor<ABWSky>();
	Sky->Set(0.f);
	Storm = GetWorld()->SpawnActor<ABWStorm>();
	Preload();
	Super::StartPlay();
	FBWStore::Apply(GetWorld());
	UGameViewportClient::OnScreenshotCaptured().AddUObject(this, &ABWGameMode::OnPicture);
	MenuCam = GetWorld()->SpawnActor<ACameraActor>();
	MenuCam->GetCameraComponent()->SetFieldOfView(52.f);
	MenuCam->GetCameraComponent()->bConstrainAspectRatio = false;
	ToMenu();
	if (ABWController* PC = Cast<ABWController>(GetWorld()->GetFirstPlayerController())) PC->Open(EBWPage::Title);
	if (ABWBot::Wanted()) GetWorld()->SpawnActor<ABWBot>();
}

void ABWGameMode::Preload()
{
	auto Keep = [this](const FString& Path)
	{
		if (UObject* O = LoadObject<UObject>(nullptr, *Path)) Preloaded.Add(O);
	};
	for (int32 k = 0; k < (int32)EBWKind::Count; ++k)
	{
		const FString M = BW::KindKey((EBWKind)k), S = BW::KindSound((EBWKind)k);
		Keep(FString::Printf(TEXT("/Game/Creature/SK_%s.SK_%s"), *M, *M));
		for (const TCHAR* N :
		     {TEXT("Attack"), TEXT("Growl"), TEXT("Hurt"), TEXT("Shriek"), TEXT("Step_0"), TEXT("Step_1"), TEXT("Step_2")})
			Keep(FString::Printf(TEXT("/Game/Audio/S_%s_%s.S_%s_%s"), *S, N, *S, N));
	}
	for (int32 g = 0; g < BW::NGuns; ++g)
	{
		const FBWGun& G = BW::Gun(g);
		for (int32 i = 0; i < G.Shots; ++i)
		{
			const FString N = G.Shots > 1 ? FString::Printf(TEXT("%s_%d"), G.Shot, i) : FString(G.Shot);
			Keep(FString::Printf(TEXT("/Game/Audio/S_%s.S_%s"), *N, *N));
		}
		Keep(FString::Printf(TEXT("/Game/Audio/S_%s.S_%s"), G.Reload, G.Reload));
	}
	for (int32 i = 0; i < 3; ++i) Keep(FString::Printf(TEXT("/Game/Audio/S_Casing_%d.S_Casing_%d"), i, i));
	Keep(TEXT("/Game/Mat/M_BloodStain.M_BloodStain"));
	Keep(TEXT("/Game/Mat/M_BloodDrop.M_BloodDrop"));
	for (const TCHAR* N :
	     {TEXT("FlareShot"),     TEXT("FlareBurn"),      TEXT("FlareReload"),    TEXT("JumpUp"),        TEXT("JumpLand"),
	      TEXT("Flash"),         TEXT("Banish"),         TEXT("Hurt"),           TEXT("Sting"),         TEXT("Mus_Chase"),
	      TEXT("Mus_Tension"),   TEXT("Mus_Dread"),      TEXT("TapeSong"),       TEXT("TapeMast"),      TEXT("GenDie"),
	      TEXT("Amb_Dawn"),      TEXT("Page"),           TEXT("Storm_Wind"),     TEXT("Storm_Leaves"),  TEXT("Storm_Rain"),
	      TEXT("Storm_Drizzle"), TEXT("Storm_Strike"),   TEXT("Storm_Charge"),   TEXT("Thunder_Far_0"), TEXT("Thunder_Far_1"),
	      TEXT("Thunder_Far_2"), TEXT("Thunder_Near_0"), TEXT("Thunder_Near_1"), TEXT("EarRing"),       TEXT("BodyFall"),
	      TEXT("Groan"),         TEXT("Wend_Call_0"),    TEXT("Wend_Call_1"),    TEXT("Sasq_Breath_0"), TEXT("Sasq_Breath_1"),
	      TEXT("Sasq_Huff_0"),   TEXT("Sasq_Huff_1"),    TEXT("Sasq_Mutter"),    TEXT("Sasq_Knock_0"),  TEXT("Sasq_Knock_1"),
	      TEXT("Sasq_Knock_2"),  TEXT("Sasq_Whoop_0"),   TEXT("Sasq_Whoop_1")})
		Keep(FString::Printf(TEXT("/Game/Audio/S_%s.S_%s"), N, N));
}

// ---------------------------------------------------------------- starting, saving, ending
void ABWGameMode::Clear()
{
	for (auto& B : Birds)
		if (IsValid(B)) B->Destroy();
	for (auto& I : Items)
		if (IsValid(I)) I->Destroy();
	for (auto& C : Cryptids)
		if (IsValid(C)) C->Destroy();
	for (TActorIterator<ABWFlare> It(GetWorld()); It; ++It) It->Destroy();
	Birds.Reset();
	Items.Reset();
	Cryptids.Reset();
	Figure = Stalker = nullptr;
	StalkAt = 26.f;
	Lines.Reset();
	Queue.Reset();
	Hint.Reset();
	Toast.Reset();
	HintTime = ToastTime = 0.f;
	Card = FBWShotCard();
	if (UBWFx* F = UBWFx::Get(this)) F->Clear();
	if (GenSound)
	{
		GenSound->Stop();
		GenSound = nullptr;
	}
	PlayTapes(false);
	Fielded.Reset();
	bInField = bHushed = bAnswer = false;
	KnockAt = 22.f;
	if (Driver) Driver->Destroy();
	Driver = nullptr;
	if (Cine >= 0.f)
		if (ABWPlayer* P = ABWPlayer::Get(this)) P->EndCine(P->GetActorLocation(), 0.f);
	Cine = -1.f;
	Lids = White = Later = 0.f;
	if (Shape) Shape->Destroy();
	Shape = nullptr;
	if (Storm) Storm->Clear();
	if (World) World->Mend();
	Coughs = 0;
	SongLeft = SongWait = 0.f;
	Note = -1;
	SiegeLeft = FadeOut = Danger = QuietTime = AttackGap = EndTime = 0.f;
	MothAt = -1.f;
	MothFor = 0.f;
	bMothCame = false;
	if (Witness) Witness->Destroy();
	Witness = nullptr;
	PictureIn = 0;
	if (Sky) Sky->bDeep = false;
	bEnding = bWon = false;
	SiegeCount = Wendigos = 0;
	SpawnAt = 0.f;
}

void ABWGameMode::ToMenu()
{
	Clear();
	bPlaying = false;
	Ph = EBWPhase::FirstLight;
	Run = FBWRun();
	World->SetPower(false);
	World->SetTruck(false);
	World->SetGateOpen(0.f);
	World->SetChain(false);
	World->SetHideLantern(false);
	World->SetDeck(false);
	World->SetLever(0.f);
	Sky->Set(.08f);
	PlaceBirds();
	MenuTime = 0.f;
	if (ABWPlayer* P = ABWPlayer::Get(this))
	{
		P->Reset(FBWCarry(), World->PlaceAt(TEXT("start")), 0.f);
		P->Freeze(true);
	}
	if (APlayerController* PC = GetWorld()->GetFirstPlayerController()) PC->SetViewTarget(MenuCam);
	MenuScene(0.f);
}

void ABWGameMode::NewGame(int32 D)
{
	Difficulty = FMath::Clamp(D, 0, 2);
	FBWStore::ClearCheckpoint();
	Album.Reset();
	AlbumInfo.Reset();
	FBWCarry C;
	C.Health = BWT::F(TEXT("Player.Health"));
	const FVector S = World->PlaceAt(TEXT("start"));
	Begin(EBWPhase::FirstLight, C, FBWRun(), S, (World->TrailPoint(40.f) - S).Rotation().Yaw);
	TitleTime = 6.f;
}

void ABWGameMode::Continue()
{
	UBWCheckpoint& K = FBWStore::Checkpoint();
	if (!K.bValid)
	{
		NewGame(FBWStore::Settings().Difficulty);
		return;
	}
	Difficulty = K.Difficulty;
	FBWRun R = K.Run;
	if (bPlaying && Ph != EBWPhase::Lost) // a death was already counted when it happened
	{
		R.Retries = K.Run.Retries + 1;
		R.Seconds = FMath::Max(R.Seconds, Run.Seconds);
		K.Run.Retries = R.Retries;
		K.Run.Seconds = R.Seconds;
		FBWStore::SaveCheckpoint();
	}
	FBWCarry C = K.Carry;
	C.Health = FMath::Max(C.Health, 70.f);
	C.Battery = FMath::Max(C.Battery, 80.f);
	if (K.Phase >= EBWPhase::Ambush) // the last hours are long: a retry starts fit to fight
	{
		C.Health = 100.f;
		C.FirstAid = FMath::Max(C.FirstAid, 2);
		static const int32 Least[] = {18, 8, 8, 60};
		for (int32 g = 0; g < BW::NGuns; ++g)
			if (const int32 k = BW::Gun(g).Pool; C.HasGun(g)) C.GunAmmo[k] = FMath::Max(C.GunAmmo[k], Least[k]);
	}
	// never strand the player: the last stand needs something to stand with
	// a walk saved before the tapes were part of the story: join it at the nearest place that makes sense
	if (K.Phase == EBWPhase::WalkBack && !C.bRecorder) K.Phase = EBWPhase::Camp;
	if (K.Phase > EBWPhase::WalkBack && !C.bRecorder)
	{
		C.bRecorder = true;
		C.Tapes = 7;
		K.Phase = EBWPhase::Return;
		K.Location = World->TrailPoint(500.f);
	}
	if (C.bFlareGun)
	{
		C.Flares = FMath::Max(C.Flares, K.Phase >= EBWPhase::Ambush ? 6 : 3);
		C.FirstAid = FMath::Max(C.FirstAid, 1);
		if (K.Phase >= EBWPhase::Ambush) C.Spray = FMath::Max(C.Spray, .5f);
	}
	Begin(K.Phase, C, R, K.Location, K.Yaw);
}

void ABWGameMode::Save(EBWPhase P, bool bQuiet)
{
	ABWPlayer* Pl = ABWPlayer::Get(this);
	if (!Pl || bLoading) return;
	UBWCheckpoint& K = FBWStore::Checkpoint();
	K.bValid = true;
	K.Phase = P;
	K.Difficulty = Difficulty;
	K.Carry = Pl->Carry;
	K.Run = Run;
	K.Location = Pl->GetActorLocation();
	K.Yaw = Pl->GetActorRotation().Yaw;
	FBWStore::SaveCheckpoint();
	if (!bQuiet) Pop(TEXT("Progress saved"));
}

void ABWGameMode::Begin(EBWPhase P, const FBWCarry& C, const FBWRun& R, const FVector& At, float Yaw)
{
	Clear();
	Run = R;
	bPlaying = true;
	bLogged = P > EBWPhase::Hide;
	bRadioTried = P > EBWPhase::Cabin;
	bPower = P > EBWPhase::Mast || R.bPower;
	bWasSafe = false;
	NextBeat = Lesson = 0;
	SeedLeft = BW::Morning(P) ? BWT::I(TEXT("Bird.SeedCount")) : 0;
	for (FBWSeed& Sd : Seeds)
		if (Sd.Heap) Sd.Heap->Destroy();
	Seeds.Reset();
	if (P == EBWPhase::FirstLight) Haunted.Reset();
	LookAt = 0.f;
	Looked = 0;
	SafeGrace = 4.f;
	TitleTime = 0.f;
	ABWPlayer* Pl = ABWPlayer::Get(this);
	if (!Pl) return;
	Pl->Reset(C, At, Yaw);
	if (APlayerController* PC = GetWorld()->GetFirstPlayerController()) PC->SetViewTarget(Pl);
	World->SetPower(bPower);
	World->SetLever(bPower ? 1.f : 0.f);
	World->SetTruck(false);
	World->SetGateOpen(0.f);
	World->SetChain(P >= EBWPhase::Omen && P < EBWPhase::Ambush);
	World->SetHideLantern(P >= EBWPhase::Hide);
	World->SetDeck(P >= EBWPhase::Siege);
	Sky->Set(P == EBWPhase::FirstLight ? 0.f
	         : P == EBWPhase::Field    ? .08f
	         : P == EBWPhase::Storm    ? .10f
	         : P == EBWPhase::Daybreak ? .33f
	         : P == EBWPhase::Escape   ? .10f
	                                   : 1.f);
	if (P <= EBWPhase::Storm) PlaceBirds();
	// the night after a storm: wet, and never quite still
	if (P == EBWPhase::Omen) Storm->Jump(.34f, .22f, .9f);
	if (P > EBWPhase::Omen && P < EBWPhase::Daybreak) Storm->Jump(.10f, 0.f, .65f);
	if (P >= EBWPhase::Daybreak) Storm->Jump(.05f, 0.f, .4f);
	PlaceItems();
	bLoading = true;
	Enter(P);
	bLoading = false;
	// saved with the generator running: what the light draws in is still on its way
	if (P == EBWPhase::Mast && bPower) MothAt = 7.f;
	RefreshItems();
	if (P == EBWPhase::FirstLight) Save(P, true); // so "continue" is always true
}

void ABWGameMode::PlayerDown(EBWKind By)
{
	if (bEnding) return;
	static const TCHAR* Tip[] = {
	    TEXT("The Pale Crawler freezes in a flash. Raise the camera before it lunges."),
	    TEXT("Nightcrawlers come in threes. Bear spray holds them all at once."),
	    TEXT("The Mothman dives in a straight line. Step aside, then fire a flare as it climbs."),
	    TEXT("Sasquatch cannot turn in a charge. Wait, step sideways, then keep firing."),
	    TEXT("The Wendigo stands still while you look at it. Keep it in sight, back away, and burn it.")};
	EndNote = Tip[(int32)By];
	Finish(false);
}

void ABWGameMode::Finish(bool bWin)
{
	if (bEnding) return;
	bEnding = true;
	bWon = bWin;
	EndTime = 0.f;
	Ph = bWin ? EBWPhase::Won : EBWPhase::Lost;
	ABWPlayer* P = ABWPlayer::Get(this);
	EndHealth = P ? P->Carry.Health : 0.f;
	FinalScore = BWScore::Final(Run, P ? P->Carry.Health : 0.f, bWin);
	UBWRecords& R = FBWStore::Records();
	bNewBest = FinalScore > R.BestScore;
	if (bNewBest) R.BestScore = FinalScore;
	bNewTime = bWin && (R.BestTime <= 0.f || Run.Seconds < R.BestTime);
	if (bNewTime) R.BestTime = Run.Seconds;
	if (bWin) ++R.Escapes;
	for (const FString& S : Run.Species) R.Seen.AddUnique(S);
	for (const FString& S : Run.Cryptids) R.Seen.AddUnique(S);
	FBWStore::SaveRecords();
	if (bWin)
		FBWStore::ClearCheckpoint();
	else if (FBWStore::Checkpoint().bValid)
	{
		UBWCheckpoint& K = FBWStore::Checkpoint();
		++K.Run.Retries;
		K.Run.Seconds = FMath::Max(K.Run.Seconds, Run.Seconds);
		FBWStore::SaveCheckpoint();
	}
	if (UBWAudio* A = UBWAudio::Get(this)) A->Play(bWin ? TEXT("Win") : TEXT("Lose"));
	if (bWin && P) P->Freeze(true);
}

void ABWGameMode::SkipTo(EBWPhase P)
{
	FBWCarry C;
	C.bTorch = P >= EBWPhase::Hide;
	if (P > EBWPhase::Cabin)
	{
		C.bFlareGun = true;
		C.Loaded = 1;
		C.Flares = 5;
		C.Spray = 1;
		C.FirstAid = 2;
		C.Guns = P >= EBWPhase::Siege ? 511 : P > EBWPhase::Ambush ? 271 : P > EBWPhase::Mast ? 7 : 3;
		for (int32 g = 0; g < BW::NGuns; ++g)
			if (C.HasGun(g))
			{
				C.GunLoad[g] = BWT::I(*(FString(BW::Gun(g).Key) + TEXT(".Mag")));
				C.GunAmmo[BW::Gun(g).Pool] += C.GunLoad[g];
			}
	}
	C.bKey = P >= EBWPhase::Camp;
	C.bRecorder = P >= EBWPhase::WalkBack;
	C.Tapes = P >= EBWPhase::Return ? 7 : P == EBWPhase::ToTape ? 3 : P >= EBWPhase::WalkBack ? 1 : 0;
	FBWRun R;
	if (P > EBWPhase::FirstLight)
		R.Species = {TEXT("robin"), TEXT("cardinal"),  TEXT("bluejay"),  TEXT("chickadee"), TEXT("junco"),
		             TEXT("crow"),  TEXT("goldfinch"), TEXT("bluebird"), TEXT("oriole"),    TEXT("tanager")};
	const float M[] = {6, 150, 150, 186, 190, 192, 398, 404, 526, 540, 664, 806, 8, 258, 402, 532, 536, 800, 808, 808};
	static_assert(UE_ARRAY_COUNT(M) == (int32)EBWPhase::Lost + 1, "a place for each phase");
	const float S = M[(int32)P];
	const bool bField = P >= EBWPhase::Field && P <= EBWPhase::Omen;
	const FVector Mid = World->PlaceAt(TEXT("field")),
	              At = bField ? World->Ground(Mid + FVector(0, -1500, 0)) : World->TrailPoint(S);
	Begin(P, C, R, At, bField ? (Mid - At).Rotation().Yaw : (World->TrailPoint(S + 6.f) - At).Rotation().Yaw);
}

// ---------------------------------------------------------------- fighting
void ABWGameMode::HitCryptid(ABWCryptid* C, EBWHit How, float N, const FVector& From, const FVector& At)
{
	if (!IsValid(C) || !C->IsActive()) return;
	const bool bFig = C->bStatue;
	const bool bOff = C->Hit(How, N, From, At);
	if (How != EBWHit::Spray && How != EBWHit::Gun)
		if (UBWFx* F = UBWFx::Get(this))
			F->Sparks(C->Chest(), How == EBWHit::Flare ? 10 : 5, 210.f, FLinearColor(1.6f, 1.7f, 2.f), .5f, 2.2f);
	// the big ones take several hits: say so, or it feels as if nothing is happening
	if (!bOff && (How == EBWHit::Flare || How == EBWHit::Gun) && C->Kind >= EBWKind::Mothman)
	{
		const float Left = C->Nerve / FMath::Max(C->MaxNerve, 1.f);
		Pop(FString::Printf(TEXT("%s %s"), BW::KindName(C->Kind),
		                    Left > .6f   ? TEXT("felt that. Keep firing")
		                    : Left > .3f ? TEXT("is wavering")
		                                 : TEXT("is nearly down")));
	}
	if (bOff && !bFig)
	{
		++Run.DrivenOff;
		Pop(FString::Printf(TEXT("%s %s  +%d"), BW::KindName(C->Kind), C->IsDead() ? TEXT("killed") : TEXT("driven off"),
		                    Run.DrivenOff <= BWT::I(TEXT("Director.DrivenCap")) ? BWT::I(TEXT("Director.DrivenPoints")) : 0));
		QuietTime = 0.f;
	}
}

bool ABWGameMode::MayAttack(const ABWCryptid* C)
{
	if (bEnding || AttackGap > 0.f || SafeGrace > 0.f || Ph == EBWPhase::Daybreak || Ph == EBWPhase::Escape) return false;
	int32 N = 0;
	for (const auto& X : Cryptids)
		if (IsValid(X) && X != C && X->IsAttacking()) ++N;
	if (N >= BWT::D(TEXT("Director.MaxAttackers"), Difficulty)) return false;
	AttackGap = Difficulty == 0 ? 1.3f : .7f;
	return true;
}

int32 ABWGameMode::ActiveCount() const
{
	int32 N = 0;
	for (const auto& X : Cryptids)
		if (IsValid(X) && X->IsActive() && !X->Creeping()) ++N; // something only following you holds nothing up
	return N;
}

ABWCryptid* ABWGameMode::Spawn(EBWKind K, float Dist, float Side)
{
	ABWPlayer* P = ABWPlayer::Get(this);
	// the one that owns the gate always finds room
	if (!P || (K != EBWKind::Wendigo && ActiveCount() >= BWT::D(TEXT("Director.MaxActive"), Difficulty))) return nullptr;
	const FVector E = P->GetActorLocation(), F = P->GetActorForwardVector();
	FVector At = E;
	for (int32 i = 0; i < 24; ++i)
	{
		const float A = Side != 0.f && i < 12 ? Side + FMath::FRandRange(-22.f, 22.f) : FMath::FRandRange(60.f, 300.f);
		At = E + F.RotateAngleAxis(A, FVector::UpVector) * Dist * FMath::FRandRange(.9f, 1.2f);
		if (FMath::Abs(At.X) < 20500 && FMath::Abs(At.Y) < 20500 && !World->Blocked(At, 90.f) && !World->InSafeRoom(At) &&
		    FVector::Dist2D(At, World->PlaceAt(TEXT("pond"))) > 2500.f)
			break;
	}
	At = World->Ground(World->Resolve(At, 80.f));
	if (K == EBWKind::Mothman) At.Z += 1400.f;
	ABWCryptid* C = GetWorld()->SpawnActor<ABWCryptid>(At, (E - At).Rotation());
	C->Setup(K, Difficulty);
	Cryptids.Add(C);
	Seen.FindOrAdd(BW::KindName(K))++;
	QuietTime = 0.f;
	if (K != EBWKind::Mothman)
		if (UBWAudio* A = UBWAudio::Get(this))
			A->PlayAt(*FString::Printf(TEXT("Snap_%d"), FMath::RandRange(0, 2)), At, .9f, 1.f, 4500.f);
	return C;
}
