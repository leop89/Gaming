#pragma once
#include "CoreMinimal.h"
#include "GameFramework/GameModeBase.h"
#include "BWTypes.h"
#include "BWPlayer.h"
#include "BWKeys.h"
#include "BWNotes.h"
#include "BWGameMode.generated.h"

class ABWCryptid;
class ABWBird;
class ABWPickup;
class ABWWorld;
class ABWSky;
class ABWStorm;
class UTexture2D;

struct FBWLine
{
	FString Who, Text;
	float Time;
};

/** a handful of seed on the ground, or on its way there */
struct FBWSeed
{
	FVector At;
	float Age = 0.f, Fall = 0.f;
	class AStaticMeshActor* Heap = nullptr;
};

struct FBWShotCard
{
	FBWPhoto Photo;
	FString Title, Note, Detail;
	float Age = 99.f;
	bool bLookBack = false; // shown large, closing in on what is behind the bird
};

/** Runs the story: what the player must do, what comes out of the trees, and when. */
UCLASS() class ABWGameMode : public AGameModeBase
{
	GENERATED_BODY()
public:
	ABWGameMode();
	static ABWGameMode* Get(const UObject* O);
	virtual void StartPlay() override;
	virtual void Tick(float Dt) override;

	// runs
	void NewGame(int32 Difficulty);
	void Continue();
	void ToMenu();

	bool Playing() const { return bPlaying; }

	EBWPhase Phase() const { return Ph; }

	/** true for the one frame whose picture goes in the album, so the held camera stays out of it */
	bool TakingPicture() const { return bWantPicture; }

	/** the mirror is up: the viewfinder shows nothing */
	bool ShutterClosed() const { return bWantPicture && Witness; }

	ABWCryptid* SendStalker(bool bDay);
	void SkipTo(EBWPhase P); // used by checks and picture-taking only

	// called by the player and creatures
	void UseItem(ABWPickup* P);
	void HitCryptid(ABWCryptid* C, EBWHit How, float Nerve, const FVector& From, const FVector& At = FVector::ZeroVector);
	bool MayAttack(const ABWCryptid* C);
	void PhotoTaken(const FBWFocus& F, bool bTooDark);

	FVector SeedAt() const { return Seeds.Num() ? Seeds.Last().At : FVector::ZeroVector; }

	/** plays Hale's tape: small things run from it, big ones reel */
	void PlaySong();
	/** a page held up to read; -1 when there is none */
	int32 Note = -1;
	float NoteTime = 0.f;
	void OpenNote(int32 i);
	bool CloseNote();
	/** seconds until the recorder can play again, out of how many */
	float SongWait = 0.f, SongAll = 1.f;

	bool HasPower() const { return bPower; }

	// the storm's own scene: seconds since it took over, or -1
	float Cine = -1.f, Lids = 0.f, White = 0.f, Later = 0.f;

	bool HasFielded(const FString& K) const { return Fielded.Contains(K); }

	// for pictures
	void FallNow() { BeginKnockout(); }

	void HoldStorm(float T) { PhaseTime = FMath::Min(PhaseTime, T); }

	bool ThrowSeed(const FVector& From, const FVector& Dir);
	void PlayerDown(EBWKind By);
	ABWCryptid* Spawn(EBWKind K, float Distance, float Side = 0.f);

	// what the display shows
	FString Objective() const;
	bool ObjectiveMarker(FVector& Out, FString& Label) const;
	FString Hint;
	float HintTime = 0.f;
	FString Toast;
	float ToastTime = 0.f;
	TArray<FBWLine> Lines;
	FBWShotCard Card;
	float SiegeLeft = 0.f, SiegeAll = 1.f, FadeOut = 0.f, Danger = 0.f, TitleTime = 0.f;
	FString EndNote;
	FBWRun Run;
	int32 SeedLeft = 0;
	int32 Difficulty = 0, FinalScore = 0;
	float EndHealth = 0.f;
	bool bWon = false, bNewBest = false, bNewTime = false;
	UPROPERTY()
	TArray<TObjectPtr<UTexture2D>> Album;
	TArray<FBWPhoto> AlbumInfo;
	UPROPERTY()
	TArray<TObjectPtr<ABWCryptid>> Cryptids;
	int32 ActiveCount() const;
	TMap<FString, int32> Seen; // how often each kind appeared, for the checks
private:
	void Begin(EBWPhase P, const FBWCarry& C, const FBWRun& R, const FVector& At, float Yaw);
	void Enter(EBWPhase P);
	void BeginOmen();
	void BeginStorm();
	void StormWalk(float Dt);
	void BeginKnockout();
	void Knockout(float Dt);
	void EndKnockout();
	void ShowShape(float Metres);
	void TeachPhotos(const ABWPlayer* P);
	void DriveIn(float Dt);
	void Save(EBWPhase P, bool bQuiet = false);
	void RefreshItems();
	void PlaceWitness(const FVector& Subject, int32 Stage);
	void TickSeeds(float Dt);
	void LookBack(float Dt);
	void Darken(int32 Kinds);
	void Preload();
	void Clear();
	void PlaceItems();
	ABWPickup* Put(EBWItem I, int32 Id, const FVector& At, float Yaw, int32 N = 1);
	void PlaceBirds();
	void Story(float Dt);
	void Encounters(float Dt);
	void Shadow(float Dt);
	bool FireBeat(float Metres);
	void Siege(float Dt);
	void Song(float Dt);
	void GoSilent();
	void PlayTapes(bool bOn);
	void Mood(float Dt);
	void MenuScene(float Dt);
	void Finish(bool bWin);
	void Say(const TCHAR* Who, const TCHAR* Text, float Seconds, float Delay = 0.f);

	void Tell(const FString& Text, float Seconds = 5.f)
	{
		Hint = FBWKeys::Fill(Text);
		HintTime = Seconds;
	}

	void Pop(const FString& Text)
	{
		Toast = FBWKeys::Fill(Text);
		ToastTime = 2.8f;
	}

	void OnPicture(int32 W, int32 H, const TArray<FColor>& Px);
	EBWPhase Ph = EBWPhase::FirstLight;
	bool bPlaying = false, bLogged = false, bRadioTried = false, bPower = false, bWasSafe = false, bEnding = false,
	     bWantPicture = false, bLoading = false;
	float PhaseTime = 0, QuietTime = 0, AttackGap = 0, SpawnAt = 0, EndTime = 0, MenuTime = 0, SafeGrace = 0, MothAt = -1,
	      MothFor = 0, WitnessFor = 0, GenTime = 0;
	bool bInField = false, bMothCame = false, bWitnessed = false;
	int32 Coughs = 0;                         // how often the generator has given out while the tapes were playing
	float SongLeft = 0.f;                     // seconds of birdsong still to come from the recorder in your hand
	TArray<TWeakObjectPtr<ABWCryptid>> Heard; // what this playing has already stopped
	FVector NoteFrom = FVector::ZeroVector;
	TMap<int32, EBWPhase> Late; // supplies that turn up only on the second time round
	TSet<FString> Fielded;      // kinds photographed in the open field
	FVector CineFrom = FVector::ZeroVector;
	float CineYaw = 0.f, CinePitch = 0.f, CineTurn = 0.f, CineReach = 1.f;
	TArray<FBWSeed> Seeds;
	TArray<FBWPhoto> Haunted; // pictures with something standing in them
	float LookAt = 0.f;       // when the next of those is shown again
	int32 Looked = 0;
	int32 PictureIn = 0; // frames until the picture is taken
	int32 Lesson = 0;    // how far the photography lesson has got
	int32 NextBeat = 0, SiegeCount = 0;
	int32 Wendigos = 0; // how many have come to the gate
	bool BigOneHere() const;
	TArray<FBWLine> Queue;
	UPROPERTY()
	TArray<TObjectPtr<UObject>> Preloaded; // loaded before play starts, so nothing stops to load when a creature first appears
	UPROPERTY()
	TArray<TObjectPtr<ABWBird>> Birds;
	UPROPERTY()
	TArray<TObjectPtr<ABWPickup>> Items;
	UPROPERTY()
	TObjectPtr<ABWCryptid> Figure;
	UPROPERTY()
	TObjectPtr<ABWCryptid> Stalker; // the one that follows you from tree to tree
	float StalkAt = 0.f, KnockAt = 22.f;
	bool bAnswer = false, bHushed = false;
	float DriveTime = 0.f; // runs on only once you are near enough to see him
	UPROPERTY()
	TObjectPtr<class ABWRanger> Driver;
	UPROPERTY()
	TObjectPtr<ABWCryptid> Witness; // exists only while a photograph is being taken
	UPROPERTY()
	TObjectPtr<ABWWorld> World;
	UPROPERTY()
	TObjectPtr<ABWSky> Sky;
	UPROPERTY()
	TObjectPtr<ABWStorm> Storm;
	UPROPERTY()
	TObjectPtr<ABWCryptid> Shape; // seen by lightning, from the ground
	UPROPERTY()
	TObjectPtr<class ACameraActor> MenuCam;
	UPROPERTY()
	TObjectPtr<class UAudioComponent> GenSound;
	UPROPERTY()
	TObjectPtr<class UAudioComponent> TapeSound;
};
