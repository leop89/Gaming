#include "BWTuning.h"
#include "Birdwatch.h"
#include "Misc/FileHelper.h"
#include "Misc/Paths.h"
#include "Serialization/JsonSerializer.h"
#include "Dom/JsonObject.h"

static TMap<FString, TArray<float>> GTune;

void BWT::Load()
{
	GTune.Reset();
	FString Text;
	const FString Path = FPaths::ProjectContentDir() / TEXT("Data/Tuning.json");
	if (!FFileHelper::LoadFileToString(Text, *Path))
	{
		UE_LOG(LogBirdwatch, Error, TEXT("Tuning file missing: %s"), *Path);
		return;
	}
	TSharedPtr<FJsonObject> Root;
	if (!FJsonSerializer::Deserialize(TJsonReaderFactory<>::Create(Text), Root) || !Root.IsValid())
	{
		UE_LOG(LogBirdwatch, Error, TEXT("Tuning file is not valid JSON"));
		return;
	}
	for (const auto& Section : Root->Values)
	{
		const TSharedPtr<FJsonObject>* Obj;
		if (!Section.Value->TryGetObject(Obj)) continue;
		for (const auto& Pair : (*Obj)->Values)
		{
			TArray<float> V;
			const TArray<TSharedPtr<FJsonValue>>* List;
			double Num;
			if (Pair.Value->TryGetArray(List))
			{
				for (const auto& X : *List) V.Add((float)X->AsNumber());
			}
			else if (Pair.Value->TryGetNumber(Num))
				V.Add((float)Num);
			if (V.Num()) GTune.Add(FString(Section.Key) + TEXT(".") + FString(Pair.Key), V);
		}
	}
}

static const TArray<float>* Find(const TCHAR* Key)
{
	if (GTune.IsEmpty()) BWT::Load();
	const TArray<float>* V = GTune.Find(Key);
	if (!V) UE_LOG(LogBirdwatch, Error, TEXT("Tuning value missing: %s"), Key);
	return V;
}

float BWT::F(const TCHAR* Key)
{
	const TArray<float>* V = Find(Key);
	return V ? (*V)[0] : 0.f;
}

float BWT::D(const TCHAR* Key, int32 Difficulty)
{
	const TArray<float>* V = Find(Key);
	return V ? (*V)[FMath::Clamp(Difficulty, 0, V->Num() - 1)] : 0.f;
}

bool BWT::Has(const TCHAR* Key)
{
	if (GTune.IsEmpty()) Load();
	return GTune.Contains(Key);
}

int32 BWT::Count()
{
	if (GTune.IsEmpty()) Load();
	return GTune.Num();
}
