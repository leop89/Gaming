#pragma once
#include "CoreMinimal.h"

/** Every balance number lives in Content/Data/Tuning.json, so changing the game's feel needs no code. */
namespace BWT
{
void Load();
/** "Section.Name" */
float F(const TCHAR* Key);

inline int32 I(const TCHAR* Key) { return FMath::RoundToInt(F(Key)); }

/** picks Easy, Normal or Hard from "Section.Name" holding a list of three */
float D(const TCHAR* Key, int32 Difficulty);
bool Has(const TCHAR* Key);
int32 Count();
} // namespace BWT
