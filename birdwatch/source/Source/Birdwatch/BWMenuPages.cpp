// What is on each menu page: every button and setting, and what it does.
#include "BWMenu.h"
#include "BWKeys.h"
#include "BWPen.h"
#include "BWHud.h"
#include "BWGameMode.h"
#include "BWPlayer.h"
#include "BWBird.h"
#include "BWSave.h"
#include "BWStream.h"
#include "BWScore.h"
#include "BWAudio.h"

using namespace BWStyle;

void SBWMenu::Btn(const TCHAR* L, const TCHAR* H, TFunction<void()> F, bool bMain)
{
	FBWRow R;
	R.Label = L;
	R.Help = H;
	R.Press = MoveTemp(F);
	R.bMain = bMain;
	Rows.Add(MoveTemp(R));
}

void SBWMenu::BuildMain()
{
	const TWeakObjectPtr<ABWController> W = Owner;
	const TWeakObjectPtr<ABWGameMode> G(ABWGameMode::Get(Owner.Get()));
	if (FBWStore::Checkpoint().bValid)
		Btn(
		    TEXT("Continue"), TEXT("Carry on from your last save"),
		    [G, W]
		    {
			    W->Open(EBWPage::None);
			    G->Continue();
		    },
		    true);
	Btn(
	    TEXT("New walk"), TEXT("Start at the trailhead, first light"), [W] { W->Open(EBWPage::Difficulty); },
	    !FBWStore::Checkpoint().bValid);
	Btn(TEXT("Field notes"), TEXT("Everything you have photographed, and your records"), [W] { W->Open(EBWPage::Notes); });
	Btn(TEXT("Settings"), TEXT("Picture, sound, mouse and difficulty"), [W] { W->Open(EBWPage::Settings); });
	Btn(TEXT("Controls"), TEXT("Every key, and changing them"), [W] { W->Open(EBWPage::Controls); });
	if (FBWStream::CanStart())
		Btn(TEXT("Stream to a friend"), TEXT("They play in a web browser. You get a link and a password to send them"),
		    [W]
		    {
			    W->Ask(TEXT("Close this game and start the stream?"), TEXT("Start"),
				       [W]
				       {
				           FBWStream::Start();
				           W->Quit();
			           });
		    });
	Btn(TEXT("Credits"), TEXT("Who and what made this"), [W] { W->Open(EBWPage::Credits); });
	if (!FBWStream::Guest())
		Btn(TEXT("Quit"), TEXT("Back to Windows"), [W] { W->Ask(TEXT("Quit Birdwatch?"), TEXT("Quit"), [W] { W->Quit(); }); });
}

void SBWMenu::BuildDifficulty()
{
	const TWeakObjectPtr<ABWController> W = Owner;
	const TWeakObjectPtr<ABWGameMode> G(ABWGameMode::Get(Owner.Get()));
	auto Start = [G, W](int32 D)
	{
		if (!G.IsValid()) return;
		FBWStore::Settings().Difficulty = D;
		FBWStore::SaveSettings();
		W->Open(EBWPage::None);
		G->NewGame(D);
	};
	static const TCHAR* N[] = {TEXT("Easy"), TEXT("Normal"), TEXT("Hard")};
	static const TCHAR* H[] = {TEXT("Fewer creatures, plenty of flares. Start here."),
	                           TEXT("They hit harder and come more often."),
	                           TEXT("Little to find, and no patience in the woods.")};
	for (int32 i = 0; i < 3; ++i)
		Btn(
		    N[i], H[i],
		    [W, Start, i]
		    {
			    if (FBWStore::Checkpoint().bValid)
				    W->Ask(TEXT("Start a new walk? Your saved one will be lost."), TEXT("Start new walk"),
					       [Start, i] { Start(i); });
			    else
				    Start(i);
		    },
		    i == 0);
	Btn(TEXT("Back"), TEXT(""), [W] { W->Back(); });
}

void SBWMenu::BuildPause()
{
	const TWeakObjectPtr<ABWController> W = Owner;
	const TWeakObjectPtr<ABWGameMode> G(ABWGameMode::Get(Owner.Get()));
	Btn(TEXT("Resume"), TEXT(""), [W] { W->Open(EBWPage::None); }, true);
	Btn(TEXT("Settings"), TEXT(""), [W] { W->Open(EBWPage::Settings); });
	Btn(TEXT("Controls"), TEXT(""), [W] { W->Open(EBWPage::Controls); });
	Btn(TEXT("Restart from last save"), TEXT("Logbooks save. So does every step of the story"),
	    [G, W]
	    {
		    W->Ask(TEXT("Go back to your last save? You will lose what you did since."), TEXT("Restart"),
			       [G, W]
			       {
			           W->Open(EBWPage::None);
			           if (G.IsValid()) G->Continue();
		           });
	    });
	Btn(TEXT("Main menu"), TEXT(""),
	    [G, W]
	    {
		    W->Ask(TEXT("Leave this walk? You can continue from your last save."), TEXT("Main menu"),
			       [G, W]
			       {
			           if (G.IsValid()) G->ToMenu();
			           W->Open(EBWPage::Main);
		           });
	    });
}

void SBWMenu::BuildControls()
{
	const TWeakObjectPtr<ABWController> W = Owner;
	for (int32 i = 0; i < (int32)EBWAct::Count; ++i)
	{
		FBWRow R;
		R.Label = FBWKeys::Name((EBWAct)i);
		R.Key = i;
		R.Value = [this, i] { return Catch == i ? FString(TEXT("Press a key")) : FBWKeys::Label((EBWAct)i); };
		R.Press = [this, i] { Catch = i; };
		Rows.Add(MoveTemp(R));
	}
	Btn(TEXT("Reset keys"), TEXT(""), [] { FBWKeys::Reset(); });
	Btn(TEXT("Back"), TEXT(""), [W] { W->Back(); }, true);
}

void SBWMenu::BuildEnd()
{
	const TWeakObjectPtr<ABWController> W = Owner;
	const TWeakObjectPtr<ABWGameMode> G(ABWGameMode::Get(Owner.Get()));
	if (G->bWon)
		Btn(TEXT("Walk again"), TEXT(""), [W] { W->Open(EBWPage::Difficulty); }, true);
	else
		Btn(
		    TEXT("Try again"), TEXT(""),
		    [G, W]
		    {
			    W->Open(EBWPage::None);
			    G->Continue();
		    },
		    true);
	Btn(TEXT("Main menu"), TEXT(""),
	    [G, W]
	    {
		    G->ToMenu();
		    W->Open(EBWPage::Main);
	    });
}

void SBWMenu::Build()
{
	Rows.Reset();
	const TWeakObjectPtr<ABWController> W = Owner;
	if (!W.IsValid() || !ABWGameMode::Get(W.Get())) return;
	switch (Page)
	{
	case EBWPage::Title: Btn(TEXT("Press Enter or click to begin"), TEXT(""), [W] { W->Open(EBWPage::Main); }, true); break;
	case EBWPage::Main: BuildMain(); break;
	case EBWPage::Difficulty: BuildDifficulty(); break;
	case EBWPage::Settings: BuildSettings(); break;
	case EBWPage::Controls: BuildControls(); break;
	case EBWPage::Notes:
	case EBWPage::Credits: Btn(TEXT("Back"), TEXT(""), [W] { W->Back(); }, true); break;
	case EBWPage::Pause: BuildPause(); break;
	case EBWPage::Confirm:
		Btn(TEXT("No, go back"), TEXT(""), [W] { W->Back(); }, true);
		Btn(*W->YesText, TEXT(""),
		    [W]
		    {
			    TFunction<void()> F = W->YesDo;
			    if (F) F();
		    });
		break;
	case EBWPage::End: BuildEnd(); break;
	default: break;
	}
}

void SBWMenu::AddPick(const TCHAR* L, const TCHAR* H, int32 UBWSettings::* V, TArray<FString> N, bool bApply)
{
	const TWeakObjectPtr<ABWController> W = Owner;
	FBWRow R;
	R.Label = L;
	R.Help = H;
	R.Value = [V, N] { return N[FMath::Clamp(FBWStore::Settings().*V, 0, N.Num() - 1)]; };
	R.Step = [V, N, W, bApply](int32 D)
	{
		int32& X = FBWStore::Settings().*V;
		X = (X + D + N.Num()) % N.Num();
		FBWStore::SaveSettings();
		if (bApply && W.IsValid()) FBWStore::Apply(W->GetWorld());
	};
	Rows.Add(MoveTemp(R));
}

void SBWMenu::AddSlide(const TCHAR* L, const TCHAR* H, float UBWSettings::* V, float A, float B, TFunction<FString(float)> F)
{
	FBWRow R;
	R.Label = L;
	R.Help = H;
	R.Value = [V, F] { return F(FBWStore::Settings().*V); };
	R.Slide = [V, A, B] { return (FBWStore::Settings().*V - A) / (B - A); };
	R.SetSlide = [V, A, B](float t) { FBWStore::Settings().*V = FMath::Lerp(A, B, FMath::Clamp(t, 0.f, 1.f)); };
	R.Step = [V, A, B](int32 D)
	{
		float& X = FBWStore::Settings().*V;
		X = FMath::Clamp(X + D * (B - A) / 20.f, A, B);
		FBWStore::SaveSettings();
	};
	Rows.Add(MoveTemp(R));
}

void SBWMenu::AddFlag(const TCHAR* L, const TCHAR* H, bool UBWSettings::* V)
{
	FBWRow R;
	R.Label = L;
	R.Help = H;
	R.Value = [V] { return FString(FBWStore::Settings().*V ? TEXT("On") : TEXT("Off")); };
	R.Step = [V](int32)
	{
		bool& X = FBWStore::Settings().*V;
		X = !X;
		FBWStore::SaveSettings();
	};
	Rows.Add(MoveTemp(R));
}

void SBWMenu::BuildSettings()
{
	const TWeakObjectPtr<ABWController> W = Owner;
	auto Set = [W]
	{
		FBWStore::SaveSettings();
		if (W.IsValid()) FBWStore::Apply(W->GetWorld());
	};
	auto Pc = [](float v) { return FString::Printf(TEXT("%d%%"), FMath::RoundToInt(v * 100)); };
	AddPick(TEXT("Difficulty"), TEXT("How tough the creatures are. Applies to your next new walk."), &UBWSettings::Difficulty,
	        {TEXT("Easy"), TEXT("Normal"), TEXT("Hard")}, false);
	AddPick(TEXT("Picture quality"), TEXT("Lower this first if the game feels slow. High suits this kind of computer."),
	        &UBWSettings::Quality, {TEXT("Low"), TEXT("Medium"), TEXT("High"), TEXT("Ultra")}, true);
	AddPick(TEXT("Frame rate limit"), TEXT("60 is smooth and quiet. Unlimited works your graphics card harder."),
	        &UBWSettings::FrameCap, {TEXT("Unlimited"), TEXT("60"), TEXT("30"), TEXT("120")}, true);
	AddPick(TEXT("Window"), TEXT("Full screen, or a window you can move."), &UBWSettings::Fullscreen,
	        {TEXT("Windowed"), TEXT("Full screen")}, true);
	AddPick(TEXT("VSync"), TEXT("Stops the picture tearing when you turn. Turn it off if the mouse feels slow."),
	        &UBWSettings::VSync, {TEXT("Off"), TEXT("On")}, true);
	AddSlide(TEXT("Field of view"), TEXT("How much you see at once. Raise it if you feel motion sick."), &UBWSettings::Fov, 65,
	         105, [](float v) { return FString::Printf(TEXT("%d degrees"), FMath::RoundToInt(v)); });
	AddSlide(TEXT("Brightness"), TEXT("Raise it if you cannot make out trees at night."), &UBWSettings::Brightness, 0, 1, Pc);
	AddSlide(TEXT("Look speed"), TEXT("How fast the view turns when you move the mouse."), &UBWSettings::LookSpeed, .2f, 3.f,
	         [](float v) { return FString::Printf(TEXT("%.1f"), v); });
	AddFlag(TEXT("Invert look"), TEXT("Pushing the mouse forward looks down instead of up."), &UBWSettings::bInvert);
	AddSlide(TEXT("Volume"), TEXT("Everything you hear."), &UBWSettings::Volume, 0, 1, Pc);
	AddSlide(TEXT("Music"), TEXT("Music only. Sounds that warn you are not affected."), &UBWSettings::Music, 0, 1, Pc);
	AddFlag(TEXT("Screen shake"), TEXT("Shakes the view when something hits you or lands hard."), &UBWSettings::bShake);
	AddFlag(TEXT("Subtitles"), TEXT("Shows the ranger's radio calls as text."), &UBWSettings::bSubtitles);
	FBWRow R;
	R.Label = TEXT("Reset to defaults");
	R.Help = TEXT("Puts every setting on this page back as it was.");
	R.Press = [W, Set]
	{
		W->Ask(TEXT("Put all settings back to their defaults?"), TEXT("Reset"),
		       [W, Set]
		       {
			       FBWStore::ResetSettings();
			       Set();
			       W->Open(EBWPage::Settings);
		       });
	};
	Rows.Add(MoveTemp(R));
	FBWRow Bk;
	Bk.Label = TEXT("Back");
	Bk.bMain = true;
	Bk.Press = [W] { W->Back(); };
	Rows.Add(MoveTemp(Bk));
}
