#pragma once
#include "CoreMinimal.h"

/** What Tom Hale wrote down in October. Together these pages explain what is out there and how to live through it. */
namespace BW
{
constexpr int32 NumNotes = 6;
const TCHAR* NoteTitle(int32 i);
const TCHAR* NoteText(int32 i); // paragraphs are separated by |
} // namespace BW
