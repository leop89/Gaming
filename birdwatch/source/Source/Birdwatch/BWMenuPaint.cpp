// How each menu page is drawn.
#include "BWMenu.h"
#include "BWKeys.h"
#include "BWPen.h"
#include "BWHud.h"
#include "BWGameMode.h"
#include "BWPlayer.h"
#include "BWBird.h"
#include "BWSave.h"
#include "BWScore.h"
#include "BWAudio.h"

using namespace BWStyle;

int32 SBWMenu::OnPaint(const FPaintArgs& Args, const FGeometry& G, const FSlateRect& Clip, FSlateWindowElementList& Out, int32 L,
                       const FWidgetStyle& S, bool bEnabled) const
{
	FBWPen P(Out, G, L + 1);
	const float W = P.Size.X, H = P.Size.Y;
	const bool bEnd = Page == EBWPage::End;
	if (bEnd)
		P.Box(0, 0, W, H, FLinearColor(.004f, .006f, .005f, .97f));
	else if (Page == EBWPage::Confirm)
		P.Box(0, 0, W, H, FLinearColor(0, 0, 0, .74f));
	else if (Page == EBWPage::Title || Page == EBWPage::Main || Page == EBWPage::Difficulty) { P.FadeRight(0, 0, 900, H, .86f); }
	else
		P.Box(0, 0, W, H, FLinearColor(.004f, .006f, .005f, .82f));
	P.Layer += 1;
	P.Alpha = FMath::Clamp(Age * 5.f, .0f, 1.f);
	switch (Page)
	{
	case EBWPage::Title:
	case EBWPage::Main:
	case EBWPage::Difficulty: PaintTitle(P); break;
	case EBWPage::Settings: P.Text(120, 86, TEXT("Settings"), 50, Ink, 0, true); break;
	case EBWPage::Controls: PaintControls(P); break;
	case EBWPage::Notes: PaintNotes(P); break;
	case EBWPage::Credits: PaintCredits(P); break;
	case EBWPage::Pause: PaintPause(P); break;
	case EBWPage::End: PaintEnd(P); break;
	case EBWPage::Confirm:
		P.Box(W / 2 - 400, H / 2 - 130, 800, 262, FLinearColor(.010f, .014f, .012f, .97f));
		P.Box(W / 2 - 400, H / 2 - 130, 800, 4, Accent);
		++P.Layer;
		if (Owner.IsValid()) P.Para(W / 2, H / 2 - 84, Owner->Question, 32, Ink, 680, .5f);
		break;
	default: break;
	}
	PaintRows(P);
	return P.Layer + 4;
}

void SBWMenu::PaintRows(FBWPen& P) const
{
	for (int32 i = 0; i < Rows.Num(); ++i)
	{
		const FBWRow& R = Rows[i];
		const FBox2 B = RowBox(i, P.Size);
		const bool b = i == Sel;
		const int32 Px = Wide() ? 27 : Page == EBWPage::Title ? 32 : 33;
		const float Ty = B.Y + (B.H - Px * 1.3f) / 2;
		const bool bMid = Page == EBWPage::Confirm;
		if (Page == EBWPage::Title)
		{
			P.Text(B.X, Ty, R.Label, Px, FLinearColor(Ink.R, Ink.G, Ink.B, .62f + .38f * FMath::Sin(Clock * 2.6f)));
			continue;
		}
		if (b)
		{
			P.Box(B.X - 18, B.Y, B.W + 18, B.H, FLinearColor(Ink.R, Ink.G, Ink.B, .10f));
			P.Box(B.X - 18, B.Y, 5, B.H, Accent);
		}
		else if (bMid)
			P.Box(B.X - 18, B.Y, B.W + 18, B.H, FLinearColor(Ink.R, Ink.G, Ink.B, .04f));
		++P.Layer;
		P.Text(bMid ? B.X + B.W / 2 - 9 : B.X, Ty, R.Label, Px, b ? Ink : Soft, bMid ? .5f : 0.f, b);
		if (R.Slide)
		{
			const float t = R.Slide();
			P.Box(660, B.Y + B.H / 2 - 2, 300, 4, Faint);
			P.Box(660, B.Y + B.H / 2 - 2, 300 * t, 4, b ? Ink : Soft);
			P.Box(660 + 300 * t - 5, B.Y + B.H / 2 - 11, 10, 22, b ? Ink : Soft);
			P.Text(985, Ty, R.Value(), Px, b ? Ink : Soft);
		}
		else if (R.Key >= 0)
		{
			const FString V = R.Value();
			const float KW = FMath::Max(48.f, FBWPen::Measure(V, 24, true).X + 28);
			P.Frame(810 - KW / 2, B.Y + 2, KW, 37, b ? Ink : Faint, 2);
			P.Text(810, B.Y + 5, V, 24, R.Key == Catch ? Accent : b ? Ink : Soft, .5f, true);
		}
		else if (R.Value)
		{
			P.Text(655, Ty, TEXT("<"), Px, b ? Ink : Faint, .5f, true);
			P.Text(810, Ty, R.Value(), Px, b ? Ink : Soft, .5f);
			P.Text(965, Ty, TEXT(">"), Px, b ? Ink : Faint, .5f, true);
		}
		--P.Layer;
	}
	if (Rows.IsValidIndex(Sel) && !Rows[Sel].Help.IsEmpty())
	{
		if (Wide())
			P.Para(1190, 184, Rows[Sel].Help, 27, Soft, P.Size.X - 1190 - 90);
		else
		{
			const FBox2 B = RowBox(Rows.Num() - 1, P.Size);
			P.Text(120, B.Y + B.H + 30, Rows[Sel].Help, 25, Soft, 0, false, true);
		}
	}
}

void SBWMenu::PaintTitle(FBWPen& P) const
{
	const bool bT = Page == EBWPage::Title;
	const float Y = bT ? P.Size.Y - 420 : 150;
	P.Text(116, Y, TEXT("BIRDWATCH"), 122, Ink, 0, true, true);
	P.Box(124, Y + 158, 86, 5, Accent);
	if (Page == EBWPage::Difficulty)
		P.Text(120, Y + 186, TEXT("How hard should it be?"), 31, Ink);
	else if (!bT)
	{
		const UBWRecords& R = FBWStore::Records();
		P.Text(120, Y + 186,
		       R.BestScore > 0 ? FString::Printf(TEXT("Best score  %d     Escapes  %d"), R.BestScore, R.Escapes)
		                       : TEXT("They were watching you first."),
		       28, Soft, 0, false, true);
	}
}

void SBWMenu::PaintControls(FBWPen& P) const
{
	P.Text(120, 86, TEXT("Controls"), 50, Ink, 0, true);
	const float X = 1190;
	float Y = 176;
	P.Text(X, Y, TEXT("Always the same"), 31, Ink, 0, true);
	Y += 58;
	static const TCHAR* K[][2] = {{TEXT("Mouse"), TEXT("Look around")},
	                              {TEXT("Right mouse"), TEXT("Raise the camera, or aim")},
	                              {TEXT("Left mouse"), TEXT("Take the picture, fire, spray")},
	                              {TEXT("Wheel"), TEXT("Zoom, or change what you hold")},
	                              {TEXT("Esc"), TEXT("Pause")}};
	for (const auto& Q : K)
	{
		P.Text(X, Y, Q[0], 27, Ink, 0, true);
		P.Text(X + 180, Y, Q[1], 27, Soft);
		Y += 48;
	}
	const FString Tip = Catch >= 0 ? TEXT("Press the key you want. Esc keeps the old one.")
	                               : TEXT("To change a key, choose its row and press Enter or click. If another action has that "
	                                      "key, the two swap. Running scares birds. Crouching is quieter and steadier.");
	P.Para(X, Y + 30, Tip, 27, Catch >= 0 ? Accent : Soft, P.Size.X - X - 90);
}

void SBWMenu::PaintNotes(FBWPen& P) const
{
	const UBWRecords& R = FBWStore::Records();
	P.Text(120, 70, TEXT("Field notes"), 50, Ink, 0, true);
	constexpr int32 Across = 7;
	const float Gap = 18, W = (FMath::Min(P.Size.X, 1920.f) - 240 - (Across - 1) * Gap) / Across, H = W * 9 / 16;
	auto Frame = [&](int32 i, int32 Row, const FString& Name, bool bSeen)
	{
		const float X = 120 + i * (W + Gap), Y = 150 + Row * (H + 62);
		const TSharedPtr<FSlateBrush>* Pic = AlbumArt.Find(Name);
		P.Box(X, Y, W, H + 38, bSeen ? FLinearColor(.80f, .78f, .72f, 1) : FLinearColor(Ink.R, Ink.G, Ink.B, .06f));
		++P.Layer;
		if (bSeen && Pic)
			P.Image(X + 6, Y + 6, W - 12, H - 6, Pic->Get());
		else if (bSeen)
			P.Text(X + W / 2, Y + H / 2 - 12, TEXT("Seen, no picture kept"), 19, FLinearColor(.25f, .24f, .21f, 1), .5f);
		if (!bSeen) P.Text(X + W / 2, Y + H / 2 - 20, TEXT("?"), 38, Faint, .5f, true);
		P.Text(X + 8, Y + H + 6, bSeen ? Name : TEXT("Not yet photographed"), 20,
		       bSeen ? FLinearColor(.02f, .02f, .018f, 1) : Soft, 0, bSeen);
		--P.Layer;
	};
	int32 i = 0;
	for (const FString& K : ABWBird::All())
	{
		Frame(i % Across, i / Across, ABWBird::Nice(K), R.Seen.Contains(K));
		++i;
	}
	const int32 Last = (i + Across - 1) / Across;
	for (i = 0; i < (int32)EBWKind::Count; ++i)
		Frame(i, Last, BW::KindName((EBWKind)i), R.Seen.Contains(BW::KindName((EBWKind)i)));
	const float X = 120 + (int32)EBWKind::Count * (W + Gap) + 14, Y = 146 + Last * (H + 62);
	P.Text(X, Y, TEXT("Records"), 29, Ink, 0, true);
	P.Text(X, Y + 42, FString::Printf(TEXT("Best score  %d"), R.BestScore), 24, Soft);
	P.Text(X, Y + 76,
	       R.BestTime > 0 ? FString::Printf(TEXT("Fastest escape  %d:%02d"), (int32)R.BestTime / 60, (int32)R.BestTime % 60)
	                      : TEXT("Fastest escape  none"),
	       24, Soft);
	P.Text(X, Y + 110, FString::Printf(TEXT("Escapes  %d"), R.Escapes), 24, Soft);
}

void SBWMenu::PaintCredits(FBWPen& P) const
{
	P.Text(120, 86, TEXT("Credits"), 50, Ink, 0, true);
	float Y = 200;
	for (const TCHAR* L :
	     {TEXT("Made with Unreal Engine 5.9. Unreal Engine is a trademark of Epic Games, Inc."),
	      TEXT("Pine and broadleaf twigs, leaves and bark: Unreal Engine vegetation samples, Epic Games."),
	      TEXT("Hemlocks, shrubs and moss: Frostscape (Fab). Wood, metal and yard scrap: Quixel Megascans. "
	           "Pickup, bare maples, and the scans behind the skin: Epic Games."),
	      TEXT("Shotgun: \"Remington Pump-Action Shotgun\" by Gintoki1234 (gintoki1234.itch.io), CC BY 4.0, adapted. "
	           "Camera, firs, ferns, logs, rocks, furniture and tools: Poly Haven, CC0."),
	      TEXT("Fifteen small birds: built on \"Eurasian Robin\" by Nestaeric (Sketchfab), CC BY 4.0, reshaped and repainted. "
	           "Rifles, pistols and automatics: Stein Games, CC0."),
	      TEXT("Typeface: Roboto, Christian Robertson, Apache License 2.0."),
	      TEXT(
	          "Birdsong, forest, weather and wildlife recorded by the US National Park Service. More birds: G. McGrane and ezwa, "
	          "Wikimedia Commons, public domain."),
	      TEXT("Other sounds and music cut from CC0 recordings: Lavender's collection (Ben Burnes, rubberduck, Kenney, Team "
	           "Forbidden), "
	           "AntumDeluge / US Fish & Wildlife Service, Ogrebane, trazzz123. Spoken voices made with Kokoro."),
	      TEXT("The driver: City Sample, Epic Games."),
	      TEXT("Creatures, other birds, buildings, the revolver and most items: made for this game."),
	      TEXT("No bird is ever harmed in this game. The cryptids are another matter.")})
		Y = P.Para(120, Y, L, 24, Soft, FMath::Min(1400.f, P.Size.X - 240)) + 12;
}

void SBWMenu::PaintPause(FBWPen& P) const
{
	P.Text(120, 150, TEXT("Paused"), 62, Ink, 0, true);
	const ABWGameMode* G = Owner.IsValid() ? ABWGameMode::Get(Owner.Get()) : nullptr;
	if (!G) return;
	P.Text(120, 238, G->Objective(), 29, Soft);
	const float X = 820;
	float Y = 330;
	auto L = [&](const FString& A, const FString& B)
	{
		P.Text(X, Y, A, 28, Soft);
		P.Text(X + 480, Y, B, 28, Ink, 1, true);
		Y += 52;
	};
	P.Text(X, 270, TEXT("This walk"), 31, Ink, 0, true);
	L(TEXT("Time"), FString::Printf(TEXT("%d:%02d"), (int32)G->Run.Seconds / 60, (int32)G->Run.Seconds % 60));
	L(TEXT("Bird species"), FString::FromInt(G->Run.Species.Num()));
	L(TEXT("Cryptids photographed"), FString::FromInt(G->Run.Cryptids.Num()));
	L(TEXT("Cryptids beaten"), FString::FromInt(G->Run.DrivenOff));
	L(TEXT("Score so far"), FString::FromInt(BWScore::Final(G->Run, 0, false)));
}

void SBWMenu::PaintEnd(FBWPen& P) const
{
	const ABWGameMode* G = Owner.IsValid() ? ABWGameMode::Get(Owner.Get()) : nullptr;
	if (!G) return;
	const float W = P.Size.X;
	P.Text(116, 74, G->bWon ? TEXT("Morning") : TEXT("The woods kept you"), 74, Ink, 0, true);
	P.Box(122, 176, 86, 5, Accent);
	const int32 Beasts = G->Run.Cryptids.Num();
	const FString Won =
	    FString(TEXT("The birds sang and the valley emptied, just as Hale wrote it would. ")) +
	    (Beasts == 0 ? TEXT("You have his tapes, and no picture of what was out there. The ranger believes you anyway.")
		 : Beasts < (int32)EBWKind::Count
	         ? TEXT("With his tapes and your photographs, nobody can say he imagined it.")
	         : TEXT("You have his tapes and all five of them on film. They closed the trail for good the same afternoon."));
	float Y = FMath::Max(300.f, P.Para(120, 200, G->bWon ? Won : G->EndNote, 29, Soft, FMath::Min(1300.f, W - 240)) + 26);
	auto L = [&](const TCHAR* A, const FString& B, bool bNew = false)
	{
		P.Text(120, Y, A, 29, Soft);
		P.Text(620, Y, B, 29, Ink, 1, true);
		if (bNew) P.Text(646, Y + 2, TEXT("New record"), 24, Accent, 0, true);
		Y += 52;
	};
	const FBWScoreParts S = BWScore::Parts(G->Run, G->EndHealth, G->bWon);
	L(TEXT("Birds"), FString::FromInt(G->Run.BirdPoints));
	L(TEXT("Cryptid photographs"), FString::FromInt(G->Run.CryptidPoints));
	L(*FString::Printf(TEXT("Cryptids beaten   %d"), G->Run.DrivenOff), FString::FromInt(S.Driven));
	const FString Took = FString::Printf(TEXT("Time   %d:%02d"), (int32)G->Run.Seconds / 60, (int32)G->Run.Seconds % 60);
	L(*Took, FString::FromInt(S.Time), G->bNewTime);
	if (G->bWon) L(TEXT("Health left"), FString::FromInt(S.Health));
	if (G->Run.Retries) L(*FString::Printf(TEXT("Retries   %d"), G->Run.Retries), FString::FromInt(S.Retries));
	P.Box(120, Y + 4, 500, 2, Faint);
	Y += 16;
	P.Text(120, Y, TEXT("Score"), 38, Ink, 0, true);
	P.Text(620, Y, FString::FromInt(G->FinalScore), 38, Ink, 1, true);
	if (G->bNewBest) P.Text(646, Y + 9, TEXT("New record"), 24, Accent, 0, true);
	if (G->bWon) P.Text(870, Y - 60, BWScore::Grade(G->FinalScore), 130, Accent, .5f, true);
	const float PW = FMath::Min(330.f, (W - 1120) / 2.f - 20), PH = PW * 9 / 16;
	TArray<int32> Order;
	for (int32 i = 0; i < G->AlbumInfo.Num(); ++i) Order.Add(i);
	Order.Sort([&](int32 a, int32 b) { return G->AlbumInfo[a].Points > G->AlbumInfo[b].Points; });
	for (int32 i = 0; i < FMath::Min(6, Order.Num()); ++i)
	{
		UTexture2D* T = G->Album[Order[i]];
		const FBWPhoto& F = G->AlbumInfo[Order[i]];
		const float X = 1040 + (i % 2) * (PW + 34), Yp = 300 + (i / 2) * (PH + 62);
		P.Box(X - 8, Yp - 8, PW + 16, PH + 48, FLinearColor(.80f, .78f, .72f, 1));
		++P.Layer;
		TSharedPtr<FSlateBrush>& B = Brushes.FindOrAdd(T);
		if (!B) B = SBWHud::BrushFor(T);
		P.Image(X, Yp, PW, PH, B.Get());
		P.Text(X + 4, Yp + PH + 5, F.Name, 21, FLinearColor(.02f, .02f, .018f, 1), 0, true);
		--P.Layer;
	}
}
