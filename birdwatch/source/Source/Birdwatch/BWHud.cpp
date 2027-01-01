#include "BWHud.h"
#include "BWGuns.h"
#include "BWStream.h"
#include "BWPen.h"
#include "BWController.h"
#include "BWGameMode.h"
#include "BWPlayer.h"
#include "BWBird.h"
#include "BWItems.h"
#include "BWSky.h"
#include "BWSave.h"
#include "BWScore.h"
#include "BWTuning.h"
#include "Engine/Texture2D.h"

using namespace BWStyle;

TSharedPtr<FSlateBrush> SBWHud::BrushFor(UTexture2D* T)
{
	if (!T) return nullptr;
	TSharedPtr<FSlateBrush> B = MakeShared<FSlateBrush>();
	B->SetResourceObject(T);
	B->ImageSize = FVector2D(768, 432);
	B->DrawAs = ESlateBrushDrawType::Image;
	return B;
}

void SBWHud::Tick(const FGeometry& G, const double T, const float Dt)
{
	Clock += Dt;
	GoalAge += Dt;
	const ABWGameMode* GM = Owner.IsValid() ? ABWGameMode::Get(Owner.Get()) : nullptr;
	const ABWPlayer* P = Owner.IsValid() ? Cast<ABWPlayer>(Owner->GetPawn()) : nullptr;
	if (!GM || !P) return;
	if (P->Carry.Health < LastHealth - .5f || P->Carry.Health < 45.f || P->HealT > 0.f) ShowHealth = 4.f;
	LastHealth = P->Carry.Health;
	ShowHealth = FMath::Max(0.f, ShowHealth - Dt);
	const int32 Am = P->Carry.Loaded + P->Carry.Flares * 10 + (int32)P->Tool * 1000 + P->Carry.FirstAid * 5000 +
	                 (BW::GunIndex(P->Tool) >= 0
	                      ? P->Carry.GunLoad[BW::GunIndex(P->Tool)] + P->Carry.GunAmmo[BW::Gun(BW::GunIndex(P->Tool)).Pool] * 100
	                      : 0) +
	                 (int32)(P->Carry.Spray * 20) * 50000 + (P->Carry.Battery < 95.f ? (int32)Clock * 7 : 0);
	if (Am != LastAmmo || P->IsAiming() || GM->Danger > .2f) ShowAmmo = 4.f;
	LastAmmo = Am;
	ShowAmmo = FMath::Max(0.f, ShowAmmo - Dt);
	const FString Ob = GM->Objective().Left(18);
	if (Ob != LastGoal)
	{
		LastGoal = Ob;
		GoalAge = 0.f;
	}
}

/** the eyelids from inside, 0 open to 1 shut */
static void Eyelids(FBWPen& P, float Lids)
{
	if (Lids <= .001f) return;
	const float W = P.Size.X, H = P.Size.Y;
	constexpr int32 N = 192;
	constexpr float Soft2 = 64.f; // lashes, out of focus
	P.Layer += 1;
	auto Px = [&](int32 i) { return FMath::RoundToFloat(W * P.K * i / N) / P.K; };
	for (int32 i = 0; i < N; ++i)
	{
		const float x = (i + .5f) / N * 2.f - 1.f, Gap = (1.f - Lids) * .84f * FMath::Sqrt(1.f - x * x * .58f), X0 = Px(i),
		            Wd = Px(i + 1) - X0, Up = H * (.5f - Gap), Low = H * (.5f + Gap * .92f);
		if (Up > 0.f) P.Box(X0, 0, Wd, Up, FLinearColor::Black);
		if (Low < H) P.Box(X0, Low, Wd, H - Low, FLinearColor::Black);
		if (Up > -Soft2) P.Fade(X0, Up, Wd, Soft2, 1.f, 0.f);
		if (Low < H + Soft2) P.Fade(X0, Low - Soft2, Wd, Soft2, 0.f, 1.f);
	}
	if (Lids > .995f) P.Box(0, 0, W, H, FLinearColor::Black);
}

int32 SBWHud::OnPaint(const FPaintArgs& Args, const FGeometry& G, const FSlateRect& Clip, FSlateWindowElementList& Out, int32 L,
                      const FWidgetStyle& S, bool bEnabled) const
{
	const ABWGameMode* GM = Owner.IsValid() ? ABWGameMode::Get(Owner.Get()) : nullptr;
	const ABWPlayer* Pl = Owner.IsValid() ? Cast<ABWPlayer>(Owner->GetPawn()) : nullptr;
	if (!GM || !Pl || Owner->Page() != EBWPage::None) return L;
	FBWPen P(Out, G, L + 1);
	const float W = P.Size.X, H = P.Size.Y;
	if (!GM->Playing())
	{
		P.Box(0, 0, W, H, FLinearColor(0, 0, 0, GM->FadeOut));
		return L + 2;
	}
	if (GM->Cine >= 0.f) // only what the eyes can do
	{
		if (GM->White > .004f) P.Box(0, 0, W, H, FLinearColor(1, 1, 1, FMath::Min(1.f, GM->White)));
		Eyelids(P, GM->Lids);
		P.Layer += 2;
		if (GM->Later > 0.f)
		{
			P.Alpha = GM->Later;
			P.Text(W / 2, H * .47f, TEXT("After dark"), 40, Ink, .5f, false);
			P.Alpha = 1.f;
		}
		if (GM->Cine > 3.f)
		{
			P.Alpha = .5f;
			P.Text(W - 60, H - 70, FBWKeys::Fill(TEXT("[{Use}] Skip")), 22, Soft, 1.f, false, true);
			P.Alpha = 1.f;
		}
		return P.Layer + 2;
	}
	if (Pl->IsAiming())
		Finder(P, *Pl, *GM);
	else if (Pl->IsAlive())
	{
		const bool bGun = Pl->Tool != EBWTool::Camera;
		const float R = bGun ? 2.5f : 1.8f;
		P.Box(W / 2 - R - 1, H / 2 - R - 1, R * 2 + 2, R * 2 + 2, FLinearColor(0, 0, 0, .45f));
		P.Box(W / 2 - R, H / 2 - R, R * 2, R * 2, bGun ? Accent : Soft);
	}
	P.Layer += 2;
	Goal(P, *Pl, *GM);
	Vitals(P, *Pl);
	// the recorder: ready, or rewinding
	if (Pl->Carry.bRecorder && !Pl->IsAiming() && Pl->IsAlive() && GM->Phase() < EBWPhase::Siege)
	{
		const bool bOk = GM->SongWait <= 0.f;
		P.Alpha = bOk ? .75f : .95f;
		const float X = W - 72, Y = H - 186;
		P.Text(X, Y, bOk ? FBWKeys::Label(EBWAct::Song) + TEXT("   birdsong") : FString(TEXT("Rewinding")), 24, bOk ? Ink : Soft,
		       1, false, true);
		if (!bOk)
		{
			P.Box(X - 182, Y + 36, 182, 8, Shade);
			P.Box(X - 180, Y + 38, 178 * (1.f - GM->SongWait / FMath::Max(GM->SongAll, 1.f)), 4, Soft);
		}
		P.Alpha = 1.f;
	}
	// hurt from which side
	if (Pl->HurtFlash > .05f && Pl->SinceHurt < 1.6f)
	{
		const float A = FMath::DegreesToRadians(Pl->HurtSide - 90.f);
		TArray<FVector2f> Arc;
		for (int32 i = -8; i <= 8; ++i)
		{
			const float a = A + i * .045f;
			Arc.Add(FVector2f(W / 2 + FMath::Cos(a) * 250, H / 2 + FMath::Sin(a) * 250));
		}
		FLinearColor C = Accent;
		C.A = Pl->HurtFlash;
		P.Lines(Arc, C, 9.f);
	}
	// what can be used
	if (Pl->Looking && Pl->IsAlive() && !Pl->IsAiming())
	{
		const FString T = Pl->Looking->Prompt();
		if (!T.IsEmpty())
		{
			const bool bOn = Pl->Looking->bLive;
			const FString KL = FBWKeys::Label(EBWAct::Use);
			const float KW = bOn ? FMath::Max(34.f, FBWPen::Measure(KL, 25, true).X + 16) : 0.f;
			const float TW = FBWPen::Measure(T, 27).X, X = W / 2 - TW / 2 - (bOn ? (KW + 20) / 2 : 0), Y = H * .60f;
			P.Box(X - 16, Y - 11, TW + KW + (bOn ? 52 : 32), 54, Panel);
			if (bOn)
			{
				P.Box(X, Y, KW, 34, Ink);
				++P.Layer;
				P.Text(X + KW / 2, Y + 1, KL, 25, FLinearColor(0, 0, 0, 1), .5f, true);
				--P.Layer;
				if (Pl->UseHold > 0.f) P.Box(X - 16, Y + 40, (TW + KW + 52) * Pl->UseHold, 4, Accent);
			}
			P.Text(X + (bOn ? KW + 16 : 0), Y, T, 27, bOn ? Ink : Soft);
		}
	}
	Card(P, *GM);
	P.Layer += 3;
	Page(P, *GM);
	if (GM->Note < 0 && GM->HintTime > 0.f && !GM->Hint.IsEmpty())
	{
		P.Alpha = FMath::Min(1.f, GM->HintTime * 1.5f);
		const float TW = FBWPen::Measure(GM->Hint, 27).X;
		P.Box(W / 2 - TW / 2 - 24, H - 214, TW + 48, 56, Panel);
		P.Text(W / 2, H - 204, GM->Hint, 27, Ink, .5f);
		P.Alpha = 1.f;
	}
	if (GM->Note < 0 && GM->Lines.Num() && (FBWStore::Settings().bSubtitles || GM->Lines[0].Who == TEXT("You")))
	{
		const FBWLine& Ln = GM->Lines[0];
		const FString Who = Ln.Who == TEXT("You") ? TEXT("") : Ln.Who + TEXT(":  ");
		const FString T = Who + Ln.Text;
		const float TW = FBWPen::Measure(T, 29).X;
		P.Box(W / 2 - TW / 2 - 18, H - 138, TW + 36, 52, Shade);
		P.Text(W / 2, H - 131, T, 29, Ink, .5f);
	}
	if (GM->ToastTime > 0.f)
	{
		P.Alpha = FMath::Min(1.f, GM->ToastTime * 2.f);
		P.Text(W / 2, H * .30f, GM->Toast, 28, Ink, .5f, true, true);
		P.Alpha = 1.f;
	}
	if (GM->TitleTime > 0.f)
	{
		P.Alpha = FMath::Clamp(FMath::Min(6.f - GM->TitleTime, GM->TitleTime) * .8f, 0.f, 1.f);
		P.Text(W / 2, H * .36f, TEXT("HOLLOW PINE TRAIL"), 62, Ink, .5f, true, true);
		P.Text(W / 2, H * .36f + 82, TEXT("6:40 in the morning"), 28, Soft, .5f, false, true);
		P.Alpha = 1.f;
	}
	if (GM->FadeOut > 0.f)
	{
		P.Layer += 2;
		P.Box(0, 0, W, H, FLinearColor(0, 0, 0, GM->FadeOut));
	}
	if (FBWStream::Guest())
	{
		P.Layer += 2;
		FBWStream::Tag(P);
	}
	Eyelids(P, GM->Lids);
	return P.Layer + 2;
}

void SBWHud::Finder(FBWPen& P, const ABWPlayer& Pl, const ABWGameMode& GM) const
{
	const float W = P.Size.X, H = P.Size.Y, A = FMath::Clamp((Pl.Raise - .5f) * 2.4f, 0.f, 1.f);
	if (GM.ShutterClosed())
	{
		P.Box(0, 0, W, H, FLinearColor::Black);
		return;
	}
	P.Alpha = A;
	const float M = 54.f;
	const FLinearColor Dim(0, 0, 0, .50f);
	P.Box(0, 0, W, M, Dim);
	P.Box(0, H - M, W, M, Dim);
	P.Box(0, M, M, H - 2 * M, Dim);
	P.Box(W - M, M, M, H - 2 * M, Dim);
	for (int32 i = 0; i < 4; ++i)
	{
		const float X = i % 2 ? W - M - 26 : M + 26, Y = i / 2 ? H - M - 26 : M + 26, sx = i % 2 ? -1 : 1, sy = i / 2 ? -1 : 1;
		P.Lines({FVector2f(X, Y + sy * 44), FVector2f(X, Y), FVector2f(X + sx * 44, Y)}, Soft, 2.5f);
	}
	const float Mm = 18.f / FMath::Tan(FMath::DegreesToRadians(Pl.Fov * .5f));
	P.Text(W - M - 48, H - M - 72, FString::Printf(TEXT("%d mm"), FMath::RoundToInt(Mm)), 28, Ink, 1.f, true, true);
	P.Text(M + 48, H - M - 72, FString::Printf(TEXT("Photos  %d"), GM.Run.Photos), 28, Soft, 0.f, false, true);
	const float Wd = BWT::F(TEXT("Camera.WideFov")), Te = BWT::F(TEXT("Camera.TeleFov"));
	const float z = FMath::Clamp(FMath::Loge(Wd / FMath::Max(Pl.Fov, 1.f)) / FMath::Loge(Wd / Te), 0.f, 1.f);
	P.Box(W - M - 208, H - M - 32, 160, 3, Faint);
	P.Box(W - M - 208 + z * 152, H - M - 37, 8, 13, Ink);
	const bool bDark = GM.Phase() >= EBWPhase::Hide && GM.Phase() < EBWPhase::Daybreak;
	if (bDark)
	{
		const float B = Pl.Carry.Battery / 100.f, Cost = BWT::F(TEXT("Camera.FlashCost")) / 100.f;
		P.Text(W / 2 - 96, H - M - 72, TEXT("Flash"), 24, B >= Cost ? Ink : Accent, 0.f, false, true);
		P.Box(W / 2 - 24, H - M - 56, 130, 9, Faint);
		P.Box(W / 2 - 24, H - M - 56, 130 * FMath::Min(1.f, B), 9, B >= Cost ? Ink : Accent);
	}
	if (Pl.Focus.bAny && Owner.IsValid())
	{
		FVector2D Sc;
		if (Owner->ProjectWorldLocationToScreen(Pl.Focus.At, Sc))
		{
			const FVector2D VS = FVector2D(P.Geo.GetLocalSize()) * P.Geo.Scale;
			int32 vx = 1, vy = 1;
			Owner->GetViewportSize(vx, vy);
			const float X = Sc.X / vx * W, Y = Sc.Y / vy * H;
			const float R = FMath::Clamp(
			    BWScore::Fraction(Pl.Focus.SizeCm, FVector::Dist(Pl.Focus.At, Pl.EyeLocation()), Pl.Fov, W / H) * H * .62f, 22.f,
			    H * .42f);
			const bool bOk = Pl.Focus.Quality > 0.f;
			const FLinearColor C = bOk ? Ink : Faint;
			const float s = R * .35f;
			for (int32 i = 0; i < 4; ++i)
			{
				const float sx = i % 2 ? 1 : -1, sy = i / 2 ? 1 : -1;
				P.Lines({FVector2f(X + sx * R, Y + sy * (R - s)), FVector2f(X + sx * R, Y + sy * R),
				         FVector2f(X + sx * (R - s), Y + sy * R)},
				        C, 2.4f);
			}
			if (bOk && Pl.Focus.Doing != EBWDoing::Sitting)
				P.Text(X, Y - R - 40, BW::DoingName(Pl.Focus.Doing), 24, Ink, .5f, false, true);
			if (bOk)
				P.Stars(X - 5 * 2.5f * 9.f / 2, Y + R + 14, BWScore::Stars(Pl.Focus.Quality), 9.f, Ink);
			else
				P.Text(X, Y + R + 10, TEXT("Zoom in"), 24, Soft, .5f, false, true);
		}
	}
	P.Alpha = 1.f;
}

void SBWHud::Vitals(FBWPen& P, const ABWPlayer& Pl) const
{
	const float H = P.Size.Y, W = P.Size.X;
	if (!Pl.IsAlive()) return;
	P.Alpha = FMath::Min(1.f, ShowHealth);
	if (P.Alpha > 0.f)
	{
		const float F = Pl.Carry.Health / 100.f;
		const float X = 72, Y = H - 92;
		P.Text(X, Y - 36, TEXT("Health"), 22, Soft, 0, false, true);
		P.Box(X - 2, Y - 2, 264, 14, Shade);
		P.Box(X, Y, 260 * FMath::Clamp(F, 0.f, 1.f), 10, F < .35f ? Accent : Ink);
		if (Pl.Carry.FirstAid > 0)
			P.Text(X + 276, Y - 13, FString::Printf(TEXT("%s   first aid  %d"), *FBWKeys::Label(EBWAct::Heal), Pl.Carry.FirstAid),
			       24, F < .5f ? Ink : Soft, 0, false, true);
	}
	if (Pl.Stamina < BWT::F(TEXT("Player.Stamina")) * .7f)
	{
		P.Alpha = .9f;
		P.Box(72, H - 66, 260 * Pl.Stamina / BWT::F(TEXT("Player.Stamina")), 3, Soft);
	}
	P.Alpha = Pl.IsAiming() ? 0.f : FMath::Min(1.f, ShowAmmo);
	if (P.Alpha > 0.f && Pl.Carry.bTorch)
	{
		const float X = W - 72, Y = H - 128;
		if (const int32 g = BW::GunIndex(Pl.Tool); g >= 0)
		{
			const int32 L = Pl.Carry.GunLoad[g], N = Pl.Carry.GunAmmo[BW::Gun(g).Pool];
			P.Text(X, Y, FString::Printf(TEXT("%d / %d"), L, N), 46, L + N ? Ink : Accent, 1, true, true);
			P.Text(X, Y + 58,
			       Pl.ReloadT > 0    ? FString(TEXT("Reloading"))
			       : L == 0 && N > 0 ? FBWKeys::Label(EBWAct::Reload) + TEXT("   reload")
			                         : FString(BW::Gun(g).Label),
			       24, Soft, 1, false, true);
		}
		else if (Pl.Tool == EBWTool::Flare)
		{
			P.Text(X, Y, FString::Printf(TEXT("%d / %d"), Pl.Carry.Loaded, Pl.Carry.Flares), 46,
			       Pl.Carry.Loaded + Pl.Carry.Flares ? Ink : Accent, 1, true, true);
			P.Text(X, Y + 58,
			       Pl.ReloadT > 0                            ? TEXT("Reloading")
			       : Pl.Carry.Loaded == 0 && Pl.Carry.Flares ? TEXT("R   reload")
			                                                 : TEXT("Flares"),
			       24, Soft, 1, false, true);
		}
		else
		{
			const bool bSp = Pl.Tool == EBWTool::Spray;
			const float F = bSp ? Pl.Carry.Spray : Pl.Carry.Battery / 100.f;
			P.Box(X - 182, Y + 38, 182, 12, Shade);
			P.Box(X - 180, Y + 40, 178 * FMath::Clamp(F, 0.f, 1.f), 8, F < .2f ? Accent : Ink);
			P.Text(X, Y + 58, bSp ? TEXT("Bear spray") : TEXT("Camera flash"), 24, Soft, 1, false, true);
		}
	}
	P.Alpha = 1.f;
}

void SBWHud::Goal(FBWPen& P, const ABWPlayer& Pl, const ABWGameMode& GM) const
{
	const float W = P.Size.X;
	const bool bBig = GoalAge < 5.f || GM.Phase() == EBWPhase::Siege || GM.Phase() == EBWPhase::Ambush ||
	                  BW::Morning(GM.Phase()) || GM.Phase() == EBWPhase::Storm;
	P.Alpha = Pl.IsAiming() ? .0f : bBig ? 1.f : .62f;
	const FString O = GM.Objective();
	if (!O.IsEmpty()) P.Box(72, 64, 4, 34, GoalAge < 5.f ? Accent : Soft);
	P.Text(90, 62, O, 29, Ink, 0, false, true);
	if (GM.Phase() == EBWPhase::FirstLight && !Pl.IsAiming())
	{
		float Y = 116;
		P.Text(90, Y, TEXT("Requests"), 22, Soft, 0, true, true);
		for (int32 i = 0; i < BW::NumRequests; ++i)
		{
			const bool bDone = GM.Run.Requests >> i & 1;
			Y += 32;
			if (bDone)
				P.Lines({FVector2f(90, Y + 14), FVector2f(96, Y + 21), FVector2f(107, Y + 6)}, Accent, 3.f);
			else
				P.Box(95, Y + 11, 7, 7, Soft);
			P.Text(120, Y, BW::RequestText(i), 23, bDone ? Faint : Ink, 0, false, true);
		}
		if (GM.Run.Species.Num() > 0)
			P.Text(W - 72, P.Size.Y - 96, FString::Printf(TEXT("Seed  %d"), GM.SeedLeft), 27, GM.SeedLeft ? Ink : Faint, 1, false,
			       true);
	}
	P.Alpha = 1.f;
	FVector At;
	FString Name;
	if (!GM.ObjectiveMarker(At, Name) || Pl.IsAiming()) return;
	const FVector D = At - Pl.EyeLocation();
	const float Rel = FMath::FindDeltaAngleDegrees(Pl.GetActorRotation().Yaw, D.Rotation().Yaw), M = D.Size() / 100.f;
	const float Cx = W / 2, Half = 300.f;
	P.Alpha = .8f;
	P.Box(Cx - Half, 74, Half * 2, 2, Faint);
	for (int32 a = 0; a < 360; a += 15)
	{
		const float R = FMath::FindDeltaAngleDegrees(Pl.GetActorRotation().Yaw, (float)a);
		if (FMath::Abs(R) > 62) continue;
		const float X = Cx + R / 62.f * Half;
		const bool b = a % 90 == 0;
		P.Box(X - 1, 74, 2, b ? 12 : 7, b ? Soft : Faint);
		if (b)
			P.Text(X, 88,
			       a == 0     ? TEXT("N")
			       : a == 90  ? TEXT("E")
			       : a == 180 ? TEXT("S")
			                  : TEXT("W"),
			       20, Soft, .5f, false, true);
	}
	const float X = Cx + FMath::Clamp(Rel / 62.f, -1.f, 1.f) * Half;
	P.Alpha = 1.f;
	P.Lines({FVector2f(X - 9, 56), FVector2f(X, 70), FVector2f(X + 9, 56)}, Accent, 4.f);
	P.Text(X, 24, M > 6.f ? FString::Printf(TEXT("%s  %d m"), *Name, FMath::RoundToInt(M)) : Name, 23, Ink, .5f, false, true);
}

// One of Hale's pages, held up to read.
void SBWHud::Page(FBWPen& P, const ABWGameMode& GM) const
{
	if (GM.Note < 0) return;
	const float W = P.Size.X, H = P.Size.Y, PW = 660.f, In = FMath::Clamp(GM.NoteTime * 5.f, 0.f, 1.f), X = W / 2 - PW / 2;
	const FLinearColor Dk(.022f, .024f, .040f, 1.f);
	TArray<FString> Parts;
	FString(BW::NoteText(GM.Note)).ParseIntoArray(Parts, TEXT("|"));
	int32 Rows = 0;
	for (const FString& S : Parts) Rows += FBWPen::Wrap(S, 28, PW - 112).Num();
	const float PH = 190.f + Rows * 28 * 1.42f + Parts.Num() * 16.f, Y = FMath::Max(120.f, H * .47f - PH / 2) + (1.f - In) * 40.f;
	P.Alpha = In;
	P.Box(X + 8, Y + 10, PW, PH, FLinearColor(0, 0, 0, .5f));
	++P.Layer;
	P.Box(X, Y, PW, PH, FLinearColor(.62f, .575f, .455f, 1.f));
	++P.Layer;
	for (float L = Y + 100; L < Y + PH - 30; L += 28 * 1.42f)
		P.Box(X + 26, L + 36, PW - 52, 1, FLinearColor(.25f, .33f, .42f, .28f));
	P.Box(X + 40, Y + 14, 1.5f, PH - 28, FLinearColor(.55f, .12f, .10f, .35f));
	++P.Layer;
	P.Text(X + 60, Y + 34, BW::NoteTitle(GM.Note), 30, Dk, 0, true);
	float Ty = Y + 100;
	for (const FString& S : Parts) Ty = P.Para(X + 60, Ty, S, 28, Dk, PW - 112) + 16;
	P.Text(X + PW - 34, Y + PH - 46, FBWKeys::Label(EBWAct::Use) + TEXT("   put away"), 23,
	       FLinearColor(.022f, .024f, .040f, .7f), 1, true);
	P.Alpha = 1.f;
	P.Layer += 1;
}

// The same print again, held up close. The eye goes past the bird.
void SBWHud::LookBack(FBWPen& P, const FBWShotCard& C) const
{
	UTexture2D* T = C.Photo.Picture.Get();
	if (!T || C.Age > 4.8f) return;
	const float W = P.Size.X, H = P.Size.Y, PW = FMath::Min(1040.f, W * .56f), HI = PW * 9 / 16, X = (W - PW) / 2, Y = H * .10f;
	P.Alpha = FMath::Clamp(C.Age * 4.f, 0.f, 1.f) * FMath::Clamp((4.8f - C.Age) * 2.5f, 0.f, 1.f);
	P.Box(X - 14, Y - 14, PW + 28, HI + 70, FLinearColor(.80f, .78f, .72f, 1));
	++P.Layer;
	TSharedPtr<FSlateBrush>& B = Prints.FindOrAdd(C.Photo.Picture);
	if (!B) B = BrushFor(T);
	const float t = FMath::Clamp((C.Age - .8f) / 2.6f, 0.f, 1.f), Z = FMath::Lerp(1.f, .40f, t * t * (3 - 2 * t));
	const FVector2f Mid(FMath::Lerp(.5f, (float)C.Photo.Spot.X, 1.f - Z), FMath::Lerp(.5f, (float)C.Photo.Spot.Y, 1.f - Z));
	const FVector2f Lo(FMath::Clamp(Mid.X - Z / 2, 0.f, 1.f - Z), FMath::Clamp(Mid.Y - Z / 2, 0.f, 1.f - Z));
	B->SetUVRegion(FBox2f(Lo, Lo + FVector2f(Z, Z)));
	P.Image(X, Y, PW, HI, B.Get());
	P.Text(X + 4, Y + HI + 10, C.Title, 28, FLinearColor(.02f, .02f, .018f, 1), 0, true);
	--P.Layer;
	P.Alpha = 1.f;
}

void SBWHud::Card(FBWPen& P, const ABWGameMode& GM) const
{
	const FBWShotCard& C = GM.Card;
	if (C.bLookBack)
	{
		LookBack(P, C);
		return;
	}
	if (C.Age > 3.4f || C.Title.IsEmpty()) return;
	const float W = P.Size.X, In = FMath::Clamp(C.Age * 5.f, 0.f, 1.f), Ot = FMath::Clamp((3.4f - C.Age) * 3.f, 0.f, 1.f);
	P.Alpha = In * Ot;
	UTexture2D* T = C.Photo.Picture.Get();
	const float E = 1.f - FMath::Square(1.f - In), PW = T ? 384 : 330, X = W - 72 - PW + (1 - E) * 60, Y = 128, HI = T ? 216 : 0,
	            HT = (C.Photo.Points ? 132 : 84) + (C.Detail.IsEmpty() ? 0 : 32);
	P.Box(X - 10, Y - 10, PW + 20, HI + HT + 12, T ? FLinearColor(.80f, .78f, .72f, .96f) : Panel);
	++P.Layer;
	const FLinearColor Dk(.02f, .02f, .018f, 1), Tx = T ? Dk : Ink, Ts = T ? FLinearColor(.02f, .02f, .018f, .75f) : Soft;
	if (T)
	{
		TSharedPtr<FSlateBrush>& B = Brushes.FindOrAdd(C.Photo.Picture);
		if (!B) B = BrushFor(T);
		P.Image(X, Y, PW, HI, B.Get());
	}
	P.Text(X + 6, Y + HI + 8, C.Title, 28, Tx, 0, true);
	P.Text(X + 6, Y + HI + 44, C.Note, 22, Ts);
	const float Dy = C.Detail.IsEmpty() ? 0 : 32;
	if (Dy > 0) P.Text(X + 6, Y + HI + 76, C.Detail, 22, Ts);
	if (C.Photo.Points)
	{
		P.Stars(X + 6, Y + HI + 82 + Dy, C.Photo.Stars, 11.f, Tx);
		P.Text(X + PW - 6, Y + HI + 76 + Dy, FString::Printf(TEXT("+%d"), C.Photo.Points), 30, Tx, 1, true);
	}
	--P.Layer;
	P.Alpha = 1.f;
}
