// Menu input: mouse and keyboard, and what a press does.
#include "BWMenu.h"
#include "BWStream.h"
#include "BWKeys.h"
#include "BWPen.h"
#include "BWHud.h"
#include "BWGameMode.h"
#include "BWPlayer.h"
#include "BWBird.h"
#include "BWSave.h"
#include "BWScore.h"
#include "BWAudio.h"
#include "ImageUtils.h"
#include "Misc/Paths.h"
#include "Engine/Texture2D.h"

using namespace BWStyle;

void SBWMenu::Snd(const TCHAR* N) const
{
	if (Owner.IsValid())
		if (UBWAudio* A = UBWAudio::Get(Owner.Get())) A->Play(N);
}

void SBWMenu::LoadAlbum()
{
	AlbumArt.Reset();
	AlbumPics.Reset();
	for (const auto& B : FBWStore::Records().BestPhoto)
	{
		const FString F = FBWStore::PhotoFile(B.Key);
		if (!FPaths::FileExists(F)) continue;
		UTexture2D* T = FImageUtils::ImportFileAsTexture2D(F);
		if (!T) continue;
		AlbumPics.Emplace(T);
		AlbumArt.Add(B.Key, SBWHud::BrushFor(T));
	}
}

void SBWMenu::Show(EBWPage P)
{
	Page = P;
	Age = 0;
	Drag = Catch = -1;
	if (P == EBWPage::Notes) LoadAlbum();
	Build();
	Sel = 0;
	if (P == EBWPage::Difficulty) Sel = FBWStore::Settings().Difficulty;
	while (Rows.IsValidIndex(Sel) && Rows[Sel].bHead) ++Sel;
}

// ---------------------------------------------------------------- input
SBWMenu::FBox2 SBWMenu::RowBox(int32 i, const FVector2f& Z) const
{
	switch (Page)
	{
	case EBWPage::Title: return {120, Z.Y - 210, 620, 60};
	case EBWPage::Settings: return {120, 170 + i * 53.f, 980, 48};
	case EBWPage::Controls: return {120, 166 + i * 41.f, 980, 39};
	case EBWPage::Notes:
	case EBWPage::Credits: return {120, Z.Y - 120, 420, 56};
	case EBWPage::Confirm: return {Z.X / 2 - 330 + i * 340.f, Z.Y / 2 + 36, 320, 60};
	case EBWPage::End: return {120, Z.Y - 200 + i * 66.f, 420, 58};
	default: return {120, (Page == EBWPage::Pause ? 330.f : 400.f) + i * 66.f, 420, 58};
	}
}

int32 SBWMenu::Pick(const FGeometry& G, const FPointerEvent& E, FVector2f* Loc) const
{
	const FVector2f S(G.GetLocalSize());
	const float K = FMath::Max(.01f, FMath::Min(S.Y / 1080.f, S.X / 1500.f));
	const FVector2f P = FVector2f(G.AbsoluteToLocal(E.GetScreenSpacePosition())) / K, Z = S / K;
	if (Loc) *Loc = P;
	for (int32 i = 0; i < Rows.Num(); ++i)
	{
		const FBox2 B = RowBox(i, Z);
		if (!Rows[i].bHead && P.X >= B.X && P.X <= B.X + B.W && P.Y >= B.Y && P.Y <= B.Y + B.H) return i;
	}
	return -1;
}

FReply SBWMenu::OnMouseMove(const FGeometry& G, const FPointerEvent& E)
{
	FVector2f P;
	const int32 i = Pick(G, E, &P);
	if (Drag >= 0 && Rows.IsValidIndex(Drag) && Rows[Drag].SetSlide)
	{
		Rows[Drag].SetSlide((P.X - 660.f) / 300.f);
		return FReply::Handled();
	}
	if (i >= 0 && i != Sel)
	{
		Sel = i;
		Snd(TEXT("UI_Hover"));
	}
	return FReply::Handled();
}

FReply SBWMenu::OnMouseButtonDown(const FGeometry& G, const FPointerEvent& E)
{
	if (Catch >= 0)
	{
		Caught(E.GetEffectingButton());
		return FReply::Handled();
	}
	if (E.GetEffectingButton() != EKeys::LeftMouseButton) return FReply::Handled();
	if (Page == EBWPage::Title)
	{
		Press(0);
		return FReply::Handled();
	}
	FVector2f P;
	const int32 i = Pick(G, E, &P);
	if (i < 0) return FReply::Handled();
	Sel = i;
	const FBWRow& R = Rows[i];
	if (R.SetSlide && P.X > 640.f && P.X < 980.f)
	{
		Drag = i;
		R.SetSlide((P.X - 660.f) / 300.f);
		return FReply::Handled().CaptureMouse(AsShared());
	}
	if (R.Step)
		Step(i, P.X < 690.f && P.X > 600.f ? -1 : 1);
	else
		Press(i);
	return FReply::Handled();
}

FReply SBWMenu::OnKeyDown(const FGeometry& G, const FKeyEvent& E)
{
	const FKey K = E.GetKey();
	if (FBWStream::Heard(K)) return FReply::Handled();
	if (Catch >= 0)
	{
		if (!E.IsRepeat()) Caught(K);
		return FReply::Handled();
	}
	if (K == EKeys::Up || K == EKeys::W)
		Move(-1);
	else if (K == EKeys::Down || K == EKeys::S)
		Move(1);
	else if (K == EKeys::Left || K == EKeys::A)
	{
		if (Page == EBWPage::Confirm)
			Move(-1);
		else
			Step(Sel, -1);
	}
	else if (K == EKeys::Right || K == EKeys::D)
	{
		if (Page == EBWPage::Confirm)
			Move(1);
		else
			Step(Sel, 1);
	}
	else if (K == EKeys::Enter || K == EKeys::SpaceBar || K == EKeys::E)
	{
		if (!E.IsRepeat()) Press(Sel);
	}
	else if (K == EKeys::Escape || K == EKeys::BackSpace)
	{
		if (!E.IsRepeat() && Owner.IsValid() && Page != EBWPage::Title && Page != EBWPage::Main && Page != EBWPage::End)
		{
			Snd(TEXT("UI_Back"));
			Owner->Back();
		}
	}
	else
		return FReply::Unhandled();
	return FReply::Handled();
}

void SBWMenu::Caught(const FKey& K)
{
	const bool bOk = FBWKeys::Set((EBWAct)Catch, K);
	Catch = -1;
	Snd(bOk ? TEXT("UI_Click") : TEXT("UI_Back"));
}

void SBWMenu::Move(int32 D)
{
	if (Rows.IsEmpty()) return;
	for (int32 n = 0; n < Rows.Num(); ++n)
	{
		Sel = (Sel + D + Rows.Num()) % Rows.Num();
		if (!Rows[Sel].bHead) break;
	}
	Snd(TEXT("UI_Hover"));
}

void SBWMenu::Step(int32 i, int32 D)
{
	if (Rows.IsValidIndex(i) && Rows[i].Step)
	{
		Rows[i].Step(D);
		Snd(TEXT("UI_Click"));
	}
}

void SBWMenu::Press(int32 i)
{
	if (!Rows.IsValidIndex(i)) return;
	if (Rows[i].Press)
	{
		Snd(Rows[i].Label == TEXT("Back") || Rows[i].Label.StartsWith(TEXT("No,")) ? TEXT("UI_Back") : TEXT("UI_Click"));
		TFunction<void()> F = Rows[i].Press;
		F();
	}
	else
		Step(i, 1);
}
