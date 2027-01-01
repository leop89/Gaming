#include "BWAudio.h"
#include "Birdwatch.h"
#include "BWSave.h"
#include "Kismet/GameplayStatics.h"
#include "Components/AudioComponent.h"
#include "Sound/SoundWave.h"
#include "Sound/SoundAttenuation.h"
#include "Engine/World.h"

UBWAudio* UBWAudio::Get(const UObject* O)
{
	UWorld* W = O ? O->GetWorld() : nullptr;
	return W ? W->GetSubsystem<UBWAudio>() : nullptr;
}

USoundWave* UBWAudio::Find(const TCHAR* Name)
{
	Used.Add(Name);
	if (TObjectPtr<USoundWave>* C = Cache.Find(Name)) return *C;
	USoundWave* S = LoadObject<USoundWave>(nullptr, *FString::Printf(TEXT("/Game/Audio/S_%s.S_%s"), Name, Name));
	if (!S)
	{
		UE_LOG(LogBirdwatch, Error, TEXT("Sound missing: %s"), Name);
		Missing.Add(Name);
	}
	Cache.Add(Name, S);
	return S;
}

USoundAttenuation* UBWAudio::Atten(float Radius)
{
	const int32 K = FMath::RoundToInt(Radius / 250.f);
	if (TObjectPtr<USoundAttenuation>* A = Attens.Find(K)) return *A;
	USoundAttenuation* A = NewObject<USoundAttenuation>(this);
	FSoundAttenuationSettings& S = A->Attenuation;
	S.bAttenuate = true;
	S.bSpatialize = true;
	S.AttenuationShape = EAttenuationShape::Sphere;
	S.AttenuationShapeExtents = FVector(Radius * .06f, 0, 0);
	S.FalloffDistance = Radius;
	S.DistanceAlgorithm = EAttenuationDistanceModel::NaturalSound;
	S.dBAttenuationAtMax = -46.f;
	S.bAttenuateWithLPF = true;
	S.LPFRadiusMin = Radius * .2f;
	S.LPFRadiusMax = Radius;
	S.LPFFrequencyAtMin = 20000.f;
	S.LPFFrequencyAtMax = 2200.f;
	Attens.Add(K, A);
	return A;
}

void UBWAudio::Play(const TCHAR* Name, float Vol, float Pitch)
{
	++Played;
	if (USoundWave* S = Find(Name)) UGameplayStatics::PlaySound2D(GetWorld(), S, Vol * FBWStore::Settings().Volume, Pitch);
}

void UBWAudio::PlayAt(const TCHAR* Name, const FVector& Loc, float Vol, float Pitch, float Radius)
{
	++Played;
	if (USoundWave* S = Find(Name))
		UGameplayStatics::PlaySoundAtLocation(GetWorld(), S, Loc, FRotator::ZeroRotator, Vol * FBWStore::Settings().Volume, Pitch,
		                                      0.f, Atten(Radius));
}

void UBWAudio::Loop(const TCHAR* Name, float Vol, float Fade, bool bMusic, float Pitch)
{
	FLoop* L = Loops.Find(Name);
	if (!L)
	{
		if (Vol <= 0.f) return;
		USoundWave* S = Find(Name);
		if (!S) return;
		UAudioComponent* C = UGameplayStatics::CreateSound2D(GetWorld(), S, .001f, 1.f, 0.f, nullptr, false, false);
		if (!C) return;
		C->bIsUISound = true;
		C->Play(bMusic ? 0.f : FMath::FRandRange(0.f, S->Duration * .5f));
		Keep.Add(C);
		L = &Loops.Add(Name);
		L->Comp = C;
		L->bMusic = bMusic;
	}
	L->Goal = Vol;
	L->Rate = FMath::Max(FMath::Abs(L->Goal - L->Vol), .02f) / FMath::Max(Fade, .02f);
	if (L->Comp.IsValid()) L->Comp->SetPitchMultiplier(Pitch);
}

UAudioComponent* UBWAudio::LoopOn(const TCHAR* Name, USceneComponent* Parent, float Vol, float Radius, bool bFollow)
{
	USoundWave* S = Find(Name);
	if (!S || !Parent) return nullptr;
	UAudioComponent* C =
	    UGameplayStatics::SpawnSoundAttached(S, Parent, NAME_None, FVector::ZeroVector, EAttachLocation::KeepRelativeOffset, true,
		                                     Vol * FBWStore::Settings().Volume, 1.f, 0.f, Atten(Radius));
	if (C && bFollow) Placed.Emplace(C, Vol);
	return C;
}

UAudioComponent* UBWAudio::LoopAt(const TCHAR* Name, const FVector& At, float Vol, float Radius)
{
	USoundWave* S = Find(Name);
	if (!S) return nullptr;
	UAudioComponent* C = UGameplayStatics::SpawnSoundAtLocation(GetWorld(), S, At, FRotator::ZeroRotator,
	                                                            Vol * FBWStore::Settings().Volume, 1.f, 0.f, Atten(Radius));
	if (C) Placed.Emplace(C, Vol);
	return C;
}

void UBWAudio::StopAll(float Fade)
{
	for (auto& L : Loops)
	{
		L.Value.Goal = 0.f;
		L.Value.Rate = FMath::Max(L.Value.Vol, .02f) / Fade;
	}
}

void UBWAudio::Tick(float Dt)
{
	const float Real = FMath::Min(FApp::GetDeltaTime(), .1f);
	const UBWSettings& St = FBWStore::Settings();
	Placed.RemoveAll([](const auto& P) { return !P.Key.IsValid(); });
	for (auto& P : Placed) P.Key->SetVolumeMultiplier(FMath::Max(P.Value * St.Volume, .0001f));
	for (auto It = Loops.CreateIterator(); It; ++It)
	{
		FLoop& L = It.Value();
		L.Vol = FMath::FInterpConstantTo(L.Vol, L.Goal, (float)Real, L.Rate);
		if (!L.Comp.IsValid())
		{
			It.RemoveCurrent();
			continue;
		}
		L.Comp->SetVolumeMultiplier(FMath::Max(L.Vol * St.Volume * (L.bMusic ? St.Music : 1.f), .0001f));
		if (L.Vol <= 0.f && L.Goal <= 0.f)
		{
			L.Comp->Stop();
			Keep.Remove(L.Comp.Get());
			It.RemoveCurrent();
		}
	}
}
