// What the player is told to do next, and where the marker points.
#include "BWGameMode.h"
#include "BWController.h"
#include "BWWorld.h"
#include "BWSky.h"
#include "BWBird.h"
#include "BWCryptid.h"
#include "BWItems.h"
#include "BWAudio.h"
#include "BWSave.h"
#include "BWTuning.h"
#include "BWFx.h"
#include "Camera/CameraActor.h"
#include "Components/AudioComponent.h"

FString ABWGameMode::Objective() const
{
	switch (Ph)
	{
	case EBWPhase::FirstLight:
		return FString::Printf(TEXT("Photograph different birds   %d / %d"),
		                       FMath::Min(Run.Species.Num(), BWT::I(TEXT("Bird.SpeciesNeeded"))),
		                       BWT::I(TEXT("Bird.SpeciesNeeded")));
	case EBWPhase::Field:
	{
		const ABWPlayer* P = ABWPlayer::Get(this);
		if (Fielded.IsEmpty() && P && World && !World->InField(P->GetActorLocation()))
			return TEXT("Walk out into the open field");
		return FString::Printf(TEXT("Photograph the birds of the field   %d / %d"), Fielded.Num(),
		                       BWT::I(TEXT("Bird.FieldNeeded")));
	}
	case EBWPhase::Storm: return TEXT("Get to the bird hide!");
	case EBWPhase::Omen: return TEXT("Get to the bird hide");
	case EBWPhase::Hide:
	{
		const ABWPlayer* P = ABWPlayer::Get(this);
		return P && !P->Carry.bTorch ? TEXT("Take the torch") : TEXT("Write in the logbook");
	}
	case EBWPhase::ToCabin: return TEXT("Reach the ranger cabin");
	case EBWPhase::Cabin:
	{
		const ABWPlayer* P = ABWPlayer::Get(this);
		return P && !P->Carry.bFlareGun ? TEXT("Find something to protect yourself") : TEXT("Call for help on the radio");
	}
	case EBWPhase::ToMast: return TEXT("Go to the radio mast");
	case EBWPhase::Mast:
	{
		const ABWPlayer* P = ABWPlayer::Get(this);
		return !bPower              ? TEXT("Start the generator")
		       : P && P->Carry.bKey ? TEXT("Drive it away from the light")
		                            : TEXT("Take the gate key from the generator");
	}
	case EBWPhase::Camp: return TEXT("Find Hale's camp, past the mast");
	case EBWPhase::WalkBack: return TEXT("Unlock the gate at the trailhead");
	case EBWPhase::Ambush:
		return FString::Printf(TEXT("Fight them off     %d:%02d"), (int32)SiegeLeft / 60, (int32)SiegeLeft % 60);
	case EBWPhase::ToPond: return TEXT("Find the second tape in the boat");
	case EBWPhase::ToTape: return TEXT("Find the last tape in the cabin");
	case EBWPhase::Return: return TEXT("Play the tapes from the radio mast");
	case EBWPhase::Siege:
		return bPower ? FString::Printf(TEXT("Keep the tapes playing   %d:%02d"), (int32)SiegeLeft / 60, (int32)SiegeLeft % 60)
		              : FString(TEXT("Get the generator running again"));
	case EBWPhase::Daybreak: return TEXT("Walk out to the trailhead");
	case EBWPhase::Escape:
		return bHushed ? TEXT("Take the truck") : DriveTime < 7.9f ? TEXT("Go to the ranger's truck") : TEXT("");
	default: return TEXT("");
	}
}

bool ABWGameMode::ObjectiveMarker(FVector& Out, FString& Label) const
{
	if (!World || !bPlaying) return false;
	const ABWPlayer* P = ABWPlayer::Get(this);
	if (!P) return false;
	auto Item = [&](EBWItem I)
	{
		for (const auto& X : Items)
			if (IsValid(X) && X->Item == I && !X->IsHidden() && X->bLive)
			{
				Out = X->Aim();
				return true;
			}
		return false;
	};
	switch (Ph)
	{
	case EBWPhase::Field:
		if (!World->InField(P->GetActorLocation(), .92f))
		{
			Out = World->ToField(P->GetActorLocation()) + FVector(0, 0, 130);
			Label = TEXT("Open field");
			return true;
		}
		[[fallthrough]];
	case EBWPhase::FirstLight:
	{
		double Best = 1e12;
		for (const auto& B : Birds)
			if (IsValid(B) && B->Perched() &&
			    (Ph == EBWPhase::Field ? World->InField(B->GetActorLocation()) && !Fielded.Contains(B->Species)
			                           : !Run.Species.Contains(B->Species)))
			{
				const double D = FVector::DistSquared(B->GetActorLocation(), P->GetActorLocation());
				if (D < Best)
				{
					Best = D;
					Out = B->Centre();
				}
			}
		Label = TEXT("Birdsong");
		return Best < 1e12;
	}
	case EBWPhase::Storm:
	case EBWPhase::Omen:
		Out = World->PlaceAt(TEXT("hide")) + FVector(0, 0, 150);
		Label = TEXT("Hide");
		return true;
	case EBWPhase::Hide:
		Label = P->Carry.bTorch ? TEXT("Logbook") : TEXT("Torch");
		return Item(P->Carry.bTorch ? EBWItem::Logbook : EBWItem::Torch);
	case EBWPhase::ToCabin:
		Out = World->In(TEXT("cabin"), FVector(420, 0, 150));
		Label = TEXT("Cabin");
		return true;
	case EBWPhase::Cabin:
		Label = P->Carry.bFlareGun ? TEXT("Radio") : TEXT("Flare gun");
		return Item(P->Carry.bFlareGun ? EBWItem::Radio : EBWItem::FlareGun);
	case EBWPhase::ToMast:
		Out = World->In(TEXT("mast"), FVector(330, 20, 150));
		Label = TEXT("Mast");
		return true;
	case EBWPhase::Mast: Label = bPower ? TEXT("Gate key") : TEXT("Switch"); return Item(bPower ? EBWItem::Key : EBWItem::Lever);
	case EBWPhase::Camp: Label = TEXT("Camp"); return Item(EBWItem::Recorder);
	case EBWPhase::ToPond:
		Out = World->InBoat(FVector(0, -28, 50));
		Label = TEXT("Boat");
		return true;
	case EBWPhase::ToTape:
		if (World->InSafeRoom(P->GetActorLocation()))
		{
			Label = TEXT("Tape");
			return Item(EBWItem::Tape);
		}
		Out = World->In(TEXT("cabin"), FVector(420, 0, 150));
		Label = TEXT("Cabin");
		return true;
	case EBWPhase::Return: Label = TEXT("Speakers"); return Item(EBWItem::Deck);
	case EBWPhase::Daybreak:
	case EBWPhase::WalkBack:
		Out = World->PlaceAt(TEXT("gate")) + FVector(0, 0, 120);
		Label = TEXT("Gate");
		return true;
	case EBWPhase::Siege: Label = TEXT("Switch"); return !bPower && Item(EBWItem::Lever);
	case EBWPhase::Escape:
		if (!bHushed && DriveTime >= 7.9f) return false;
		Out = World->TruckAt() + FVector(0, 0, 130);
		Label = TEXT("Truck");
		return true;
	default: return false;
	}
}
