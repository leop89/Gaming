#include "BWStream.h"
#include "BWBot.h"
#include "BWPen.h"
#include "HAL/PlatformProcess.h"
#include "Misc/CommandLine.h"
#include "Misc/Parse.h"
#include "Misc/Paths.h"

bool FBWStream::bPhone = false;

bool FBWStream::Guest()
{
	static const bool b = FParse::Param(FCommandLine::Get(), TEXT("BWStream"));
	return b;
}

FString FBWStream::Script()
{
	const FString Dir = FPaths::ConvertRelativePathToFull(FPaths::ProjectDir());
	for (const TCHAR* Up : {TEXT("../../../"), TEXT("")}) // beside the finished game's folder, or in the project itself
	{
		FString F = Dir / Up / TEXT("Stream to a friend.bat");
		FPaths::CollapseRelativeDirectories(F);
		if (FPaths::FileExists(F)) return F;
	}
	return FString();
}

bool FBWStream::CanStart() { return !Guest() && !ABWBot::Wanted() && !Script().IsEmpty(); }

void FBWStream::Start()
{
	FString F = Script();
	if (F.IsEmpty()) return;
	FPaths::MakePlatformFilename(F);
	const FString Args = FString::Printf(TEXT("/c start \"Birdwatch stream\" \"%s\""), *F);
	FPlatformProcess::CreateProc(TEXT("cmd.exe"), *Args, true, true, true, nullptr, 0, *FPaths::GetPath(F), nullptr);
}

bool FBWStream::Heard(const FKey& K)
{
	if (!Guest()) return false;
	const bool bTouch = K == EKeys::Insert || K == EKeys::Home;
	if (!bTouch && K != EKeys::End) return false;
	bPhone = bTouch;
	return true;
}

void FBWStream::Tag(FBWPen& P)
{
	const FLinearColor Red(.80f, .018f, .012f);
	const float X = P.Size.X / 1920.f, Y = P.Size.Y / 1080.f;
	if (bPhone)
	{
		P.Box(836 * X, 1053 * Y, 248 * X, 15 * Y, Red);
		return;
	}
	P.Box(1404 * X, 1015 * Y, 92 * X, 36 * Y, Red);
	++P.Layer;
	P.Text(1450 * X, 1018 * Y, TEXT("LIVE"), 22, FLinearColor::White, .5f, true);
	--P.Layer;
}
