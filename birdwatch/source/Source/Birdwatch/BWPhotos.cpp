// Scoring a photograph and keeping the picture for the album.
#include "BWGameMode.h"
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

void ABWGameMode::PhotoTaken(const FBWFocus& F, bool bTooDark)
{
	++Run.Photos;
	Card = FBWShotCard();
	Card.Age = 0.f;
	const bool bBeast = F.Name.StartsWith(TEXT("!"));
	const FString Name = bBeast ? F.Name.RightChop(1) : F.Name;
	if (!F.bAny)
	{
		Card.Title = TEXT("Nothing in frame");
		return;
	}
	if (F.Quality <= 0.f)
	{
		Card.Title = TEXT("Too far away");
		Card.Note = TEXT("Scroll the wheel to zoom in");
		return;
	}
	if (bTooDark)
	{
		Card.Title = TEXT("Too dark");
		Card.Note = TEXT("Flash still charging");
		return;
	}
	TArray<FString>& List = bBeast ? Run.Cryptids : Run.Species;
	const bool bNew = !List.Contains(Name);
	int32 Base = BWT::I(TEXT("Bird.Points"));
	if (bBeast)
		for (int32 k = 0; k < (int32)EBWKind::Count; ++k)
			if (Name == BW::KindName((EBWKind)k)) Base = BWT::I(*FString::Printf(TEXT("%s.Points"), BW::KindKey((EBWKind)k)));
	// a repeat pays only for the part that beats your best shot of the same subject, so points cannot be farmed
	const int32 Worth = BWScore::PhotoPoints(F.Quality, Base, false, 0) +
	                    (bBeast ? 0 : BWScore::PoseBonus(F.Doing) + BWScore::CompanyBonus(F.Others));
	int32& Kept = Run.BestShot.FindOrAdd(Name);
	const bool bBetter = !bNew && Worth > Kept;
	int32 Pts = FMath::Max(0, Worth - Kept) + (bNew && !bBeast ? BWT::I(TEXT("Bird.NewSpecies")) : 0);
	Kept = FMath::Max(Kept, Worth);
	if (bNew)
	{
		List.Add(Name);
		FBWStore::Records().Seen.AddUnique(Name); // yours from now on, even if you quit before the end
		FBWStore::SaveRecords();
	}
	const int32 Kinds = Run.Species.Num(), Need = BWT::I(TEXT("Bird.SpeciesNeeded"));
	if (!bBeast && Ph == EBWPhase::Field && World->InField(F.At, 1.1f)) Fielded.Add(Name);
	if (!bBeast && BW::Morning(Ph))
	{
		// what the club asked for: each pays once
		const int32 Did = BWScore::Requests(F.Doing, F.Others, BWScore::Stars(F.Quality)) & ~Run.Requests;
		Run.Requests |= Did;
		for (int32 i = 0; i < BW::NumRequests; ++i)
			if (Did >> i & 1)
			{
				Pts += BWT::I(TEXT("Bird.Request"));
				Pop(FString::Printf(TEXT("Request done: %s"), BW::RequestText(i)));
			}
		// it is there from the third bird on, a little nearer each time. You find out later, in the hide.
		if (bNew && Ph == EBWPhase::FirstLight && (Kinds == 3 || Kinds == Need - 2 || Kinds == Need))
			PlaceWitness(F.At, Kinds == Need ? 2 : Kinds == 3 ? 0 : 1);
		if (bNew && Ph == EBWPhase::FirstLight) Darken(Kinds);
	}
	(bBeast ? Run.CryptidPoints : Run.BirdPoints) += Pts;
	FBWPhoto P;
	P.Name = bBeast ? Name : ABWBird::Nice(Name);
	P.Points = Pts;
	P.Worth = Worth + (Witness ? 1 : 0); // that one always goes in the field notes
	P.Stars = BWScore::Stars(F.Quality);
	if (Witness)
	{
		P.bHaunted = true;
		if (const ABWPlayer* Pl = ABWPlayer::Get(this))
		{
			const FVector L = Pl->Eye->GetComponentRotation().UnrotateVector(Witness->GetActorLocation() + FVector(0, 0, 200) -
			                                                                 Pl->EyeLocation());
			const float T = FMath::Tan(FMath::DegreesToRadians(Pl->Fov * .5f));
			P.Spot = FVector2D(.5 + .5 * L.Y / L.X / T, .5 - .5 * L.Z / L.X / T * 16. / 9.);
		}
	}
	if (!bBeast)
	{
		Card.Detail = BW::DoingName(F.Doing);
		if (F.Others > 0)
			Card.Detail +=
			    FString::Printf(TEXT("%s%d in the picture"), Card.Detail.IsEmpty() ? TEXT("") : TEXT(", "), F.Others + 1);
	}
	P.bNew = bNew;
	P.bCryptid = bBeast;
	Card.Photo = P;
	Card.Title = P.Name;
	Card.Note = bNew      ? (bBeast ? TEXT("First ever photograph") : TEXT("New species"))
	            : bBetter ? TEXT("Your best one yet")
	                      : TEXT("Already in your notes");
	if (UBWAudio* A = UBWAudio::Get(this)) A->Play(TEXT("UI_Good"), .8f);
	if (bNew || bBetter)
	{
		bWantPicture = true;
		// the thing in the background needs a few frames to be drawn; the viewfinder is black meanwhile, as a real one is
		PictureIn = Witness ? 5 : 0;
		if (PictureIn == 0) FScreenshotRequest::RequestScreenshot(false);
	}
	if (Figure && bBeast && Figure->bStatue) Figure->Hit(EBWHit::Flash, 0.f, F.At);
}

/** The morning gets on: hints, a sun that climbs a little, and where to go next. */
void ABWGameMode::Darken(int32 Kinds)
{
	const int32 Need = BWT::I(TEXT("Bird.SpeciesNeeded"));
	if (Kinds >= Need) return; // the story takes over
	if (Kinds == 1) Tell(TEXT("[Left mouse] with the camera down throws seed. Birds fly in to eat it."), 8.f);
	if (Kinds == 2) Tell(TEXT("Catch them singing, feeding or flying: those pictures are worth more."), 7.f);
	if (Kinds >= 3) Sky->Glide(FMath::Lerp(.03f, .08f, float(Kinds - 3) / FMath::Max(1, Need - 4)), 25.f);
	if (Kinds < Need - 1) return;
	Say(TEXT("You"), TEXT("One more, then out to the open field. That's where the good ones are."), 4.4f, 3.4f);
}

// In the hide, with the door shut, you go back through the pictures.
void ABWGameMode::LookBack(float Dt)
{
	if (Haunted.IsEmpty() || Looked >= Haunted.Num()) return;
	if (LookAt <= 0.f) LookAt = 6.f;
	LookAt -= Dt;
	if (LookAt > 0.f) return;
	Card = FBWShotCard();
	Card.Photo = Haunted[Looked];
	Card.Photo.Points = 0;
	Card.Title = Card.Photo.Name;
	Card.bLookBack = true;
	Card.Age = 0.f;
	++Looked;
	LookAt = 5.2f;
	if (UBWAudio* A = UBWAudio::Get(this)) A->Play(Looked == Haunted.Num() ? TEXT("Sting") : TEXT("Shutter"), .5f);
	Say(TEXT("You"),
	    Haunted.Num() == 1       ? TEXT("There. Behind it.")
	    : Looked == 1            ? TEXT("This was hours ago. It was already there.")
	    : Looked < Haunted.Num() ? TEXT("Closer.")
	                             : TEXT("It was following me the whole morning."),
	    4.2f, .8f);
}

// It is there only in the photograph: something tall, far behind the bird, looking at the camera.
void ABWGameMode::PlaceWitness(const FVector& Subject, int32 Stage)
{
	const ABWPlayer* P = ABWPlayer::Get(this);
	if (!P || Witness) return;
	const FVector E = P->EyeLocation();
	const FRotator View = P->Eye->GetComponentRotation();
	const float HalfH = P->Fov * .5f, HalfV = HalfH * 9.f / 16.f, ToBird = FVector::Dist2D(E, Subject);
	float Best = .75f;
	FVector At;
	for (float Back = 900.f; Back <= 7600.f; Back += 200.f)
		for (float Side : {-.42f, .42f, -.52f, .52f, -.32f, .32f})
		{
			const float D = ToBird + Back;
			const FVector Q = World->Ground(E + FRotator(0, View.Yaw + HalfH * Side, 0).Vector() * D);
			// its face is about 225 cm up; it has to land inside the frame
			const float Up = FMath::RadiansToDegrees(FMath::Atan2(Q.Z + 225.f - E.Z, D)) - View.Pitch;
			const float Miss =
			    FMath::Abs(Up / FMath::Max(HalfV, .5f) - .25f) + FMath::Abs(D - (Stage == 0   ? 7000.f
				                                                                 : Stage == 1 ? 5800.f
				                                                                              : 4600.f)) *
			                                                         .00012f; // far enough to be unsure of, near enough to see
			if (Miss >= Best || World->Blocked(Q, 60.f)) continue;
			FHitResult H;
			FCollisionQueryParams C;
			C.AddIgnoredActor(P);
			if (GetWorld()->LineTraceSingleByChannel(H, E, Q + FVector(0, 0, 225), ECC_Visibility, C)) continue;
			Best = Miss;
			At = Q;
		}
	if (Best >= .75f) return;
	Witness = GetWorld()->SpawnActor<ABWCryptid>(At, (E - At).Rotation());
	Witness->Setup(EBWKind::Sasquatch, Difficulty);
	Witness->bStatue = true;
	Sky->bDeep = true;
	WitnessFor = 0.f;
	if (Stage < 2) return;
	bWitnessed = true;
}

void ABWGameMode::OnPicture(int32 W, int32 H, const TArray<FColor>& Px)
{
	if (!bWantPicture || W < 8 || H < 8) return;
	bWantPicture = false;
	const int32 w = 768, h = 432;
	const int32 CW = FMath::Min(W, H * 16 / 9), CH = CW * 9 / 16, X0 = (W - CW) / 2, Y0 = (H - CH) / 2;
	TArray<FColor> Crop;
	Crop.SetNumUninitialized(CW * CH);
	for (int32 y = 0; y < CH; ++y) FMemory::Memcpy(&Crop[y * CW], &Px[(y + Y0) * W + X0], CW * 4);
	TArray<FColor> Small;
	FImageUtils::ImageResize(CW, CH, Crop, w, h, Small, false);
	for (FColor& C : Small) C.A = 255;
	UTexture2D* T = UTexture2D::CreateTransient(w, h, PF_B8G8R8A8);
	if (!T) return;
	T->SRGB = true;
	void* D = T->GetPlatformData()->Mips[0].BulkData.Lock(LOCK_READ_WRITE);
	FMemory::Memcpy(D, Small.GetData(), w * h * 4);
	T->GetPlatformData()->Mips[0].BulkData.Unlock();
	T->UpdateResource();
	// keep the best picture of each subject for the field notes
	int32& Kept = FBWStore::Records().BestPhoto.FindOrAdd(Card.Photo.Name);
	if (Card.Photo.Worth > Kept)
	{
		Kept = Card.Photo.Worth;
		FImageUtils::SaveImageByExtension(*FBWStore::PhotoFile(Card.Photo.Name), FImageView(Small.GetData(), w, h), 88);
		FBWStore::SaveRecords();
	}
	Card.Photo.Picture = T;
	Album.Add(T);
	FBWPhoto P = Card.Photo;
	P.Picture = T;
	AlbumInfo.Add(P);
	if (P.bHaunted) Haunted.Add(P);
	if (Album.Num() > 12)
	{
		int32 Worst = 0;
		for (int32 i = 1; i < AlbumInfo.Num(); ++i)
			if (AlbumInfo[Worst].bHaunted || (!AlbumInfo[i].bHaunted && AlbumInfo[i].Points < AlbumInfo[Worst].Points)) Worst = i;
		Album.RemoveAt(Worst);
		AlbumInfo.RemoveAt(Worst);
	}
}
