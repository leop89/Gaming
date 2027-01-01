// Key choices: defaults, swapping, and writing the player's own keys into on-screen hints.
#include "BWKeys.h"
#include "BWSave.h"
#include "GameFramework/PlayerController.h"

struct FBWKeyRow
{
	const TCHAR* Name;
	const TCHAR* Tag;
	FKey Default, Spare;
};

static const FBWKeyRow& Row(EBWAct A)
{
	static const FBWKeyRow R[] = {{TEXT("Walk forward"), TEXT("{Forward}"), EKeys::W, EKeys::Up},
	                              {TEXT("Walk back"), TEXT("{Back}"), EKeys::S, EKeys::Down},
	                              {TEXT("Step left"), TEXT("{Left}"), EKeys::A, EKeys::Left},
	                              {TEXT("Step right"), TEXT("{Right}"), EKeys::D, EKeys::Right},
	                              {TEXT("Run"), TEXT("{Sprint}"), EKeys::LeftShift, EKeys::RightShift},
	                              {TEXT("Jump"), TEXT("{Jump}"), EKeys::SpaceBar, EKeys::Invalid},
	                              {TEXT("Crouch"), TEXT("{Crouch}"), EKeys::LeftControl, EKeys::C},
	                              {TEXT("Pick up, use"), TEXT("{Use}"), EKeys::E, EKeys::Invalid},
	                              {TEXT("Reload"), TEXT("{Reload}"), EKeys::R, EKeys::Invalid},
	                              {TEXT("Torch"), TEXT("{Torch}"), EKeys::F, EKeys::Invalid},
	                              {TEXT("First aid"), TEXT("{Heal}"), EKeys::H, EKeys::Invalid},
	                              {TEXT("Hold the camera"), TEXT("{Camera}"), EKeys::One, EKeys::Invalid},
	                              {TEXT("Hold the flare gun"), TEXT("{Flare}"), EKeys::Two, EKeys::Invalid},
	                              {TEXT("Hold the bear spray"), TEXT("{Spray}"), EKeys::Three, EKeys::Invalid},
	                              {TEXT("Handguns, one after another"), TEXT("{Revolver}"), EKeys::Four, EKeys::Invalid},
	                              {TEXT("Shotgun and automatics"), TEXT("{Shotgun}"), EKeys::Five, EKeys::Invalid},
	                              {TEXT("Rifles, one after another"), TEXT("{Rifle}"), EKeys::Six, EKeys::Invalid},
	                              {TEXT("Play birdsong"), TEXT("{Song}"), EKeys::G, EKeys::Invalid}};
	static_assert(UE_ARRAY_COUNT(R) == (int32)EBWAct::Count, "one row for each action");
	return R[(int32)A];
}

const TCHAR* FBWKeys::Name(EBWAct A) { return Row(A).Name; }

FKey FBWKeys::Get(EBWAct A)
{
	TArray<FName>& K = FBWStore::Settings().Keys;
	// keys saved before jumping was added have no row for it: make room so the others keep their places
	if (K.Num() > (int32)EBWAct::Jump && K.Num() == (int32)EBWAct::Count - 2) K.Insert(FName(), (int32)EBWAct::Jump);
	if (K.IsValidIndex((int32)A) && !K[(int32)A].IsNone())
	{
		const FKey Mine(K[(int32)A]);
		if (Mine.IsValid()) return Mine;
	}
	return Row(A).Default;
}

bool FBWKeys::Taken(const FKey& K)
{
	for (int32 i = 0; i < (int32)EBWAct::Count; ++i)
		if (Get((EBWAct)i) == K) return true;
	return false;
}

bool FBWKeys::Set(EBWAct A, const FKey& K)
{
	const bool bThumb = K == EKeys::MiddleMouseButton || K == EKeys::ThumbMouseButton || K == EKeys::ThumbMouseButton2;
	if (!K.IsValid() || K == EKeys::Escape || K.IsGamepadKey() || K.IsTouch() || K.IsAnalog() || (K.IsMouseButton() && !bThumb))
		return false;
	TArray<FName>& L = FBWStore::Settings().Keys;
	TArray<FName> Now;
	for (int32 i = 0; i < (int32)EBWAct::Count; ++i) Now.Add(Get((EBWAct)i).GetFName());
	const FName Old = Now[(int32)A];
	for (int32 i = 0; i < Now.Num(); ++i)
		if (Now[i] == K.GetFName()) Now[i] = Old;
	Now[(int32)A] = K.GetFName();
	L = Now;
	FBWStore::SaveSettings();
	return true;
}

void FBWKeys::Reset()
{
	FBWStore::Settings().Keys.Reset();
	FBWStore::SaveSettings();
}

bool FBWKeys::IsDefault()
{
	for (int32 i = 0; i < (int32)EBWAct::Count; ++i)
		if (Get((EBWAct)i) != Row((EBWAct)i).Default) return false;
	return true;
}

FString FBWKeys::Label(EBWAct A)
{
	const FKey K = Get(A);
	if (K == EKeys::LeftShift) return TEXT("Shift");
	if (K == EKeys::LeftControl) return TEXT("Ctrl");
	if (K == EKeys::SpaceBar) return TEXT("Space");
	if (K == EKeys::MiddleMouseButton) return TEXT("Wheel click");
	if (K == EKeys::ThumbMouseButton) return TEXT("Mouse 4");
	if (K == EKeys::ThumbMouseButton2) return TEXT("Mouse 5");
	return K.GetDisplayName(false).ToString();
}

FString FBWKeys::Fill(const FString& Text)
{
	if (!Text.Contains(TEXT("{"))) return Text;
	FString T = Text;
	for (int32 i = 0; i < (int32)EBWAct::Count; ++i) T.ReplaceInline(Row((EBWAct)i).Tag, *Label((EBWAct)i));
	return T;
}

bool FBWKeys::Down(const APlayerController& C, EBWAct A)
{
	const FKey S = Row(A).Spare;
	return C.IsInputKeyDown(Get(A)) || (S.IsValid() && !Taken(S) && C.IsInputKeyDown(S));
}

bool FBWKeys::Hit(const APlayerController& C, EBWAct A) { return C.WasInputKeyJustPressed(Get(A)); }
