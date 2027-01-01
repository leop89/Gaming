#pragma once
#include "CoreMinimal.h"
#include "Rendering/DrawElements.h"
#include "Styling/CoreStyle.h"
#include "Fonts/FontMeasure.h"
#include "Framework/Application/SlateApplication.h"

/** The game's one visual style: one typeface, a few colours, one accent. Everything on screen is drawn with this pen, in a
 * 1080-line layout. */
namespace BWStyle
{
const FLinearColor Ink(.86f, .84f, .77f, 1.f), Soft(.86f, .84f, .77f, .66f), Faint(.86f, .84f, .77f, .22f),
    Accent(.88f, .235f, .035f, 1.f), Panel(.006f, .009f, .008f, .80f), Shade(0.f, 0.f, 0.f, .55f), Good(.30f, .55f, .20f, 1.f);
}

struct FBWPen
{
	FSlateWindowElementList& Out;
	const FGeometry& Geo;
	int32 Layer;
	float K;
	FVector2f Size;
	float Alpha = 1.f;

	FBWPen(FSlateWindowElementList& O, const FGeometry& G, int32 L) : Out(O), Geo(G), Layer(L)
	{
		const FVector2f S(G.GetLocalSize());
		K = FMath::Min(S.Y / 1080.f, S.X / 1500.f);
		Size = S / FMath::Max(K, .01f);
	}

	static FSlateFontInfo Font(int32 Pt, bool bBold = false)
	{ return FCoreStyle::GetDefaultFontStyle(bBold ? "Bold" : "Regular", Pt); }

	FLinearColor Tint(const FLinearColor& C) const { return FLinearColor(C.R, C.G, C.B, C.A * Alpha); }

	FPaintGeometry At(float X, float Y, float W, float H) const
	{ return Geo.ToPaintGeometry(FVector2f(W * K, H * K), FSlateLayoutTransform(FVector2f(X * K, Y * K))); }

	void Box(float X, float Y, float W, float H, const FLinearColor& C)
	{
		FSlateDrawElement::MakeBox(Out, Layer, At(X, Y, W, H), FCoreStyle::Get().GetBrush("GenericWhiteBox"),
		                           ESlateDrawEffect::None, Tint(C));
	}

	/** dark on the left, clear on the right, for text over a picture */
	void FadeRight(float X, float Y, float W, float H, float A)
	{
		TArray<FSlateGradientStop> S;
		for (int32 i = 0; i <= 8; ++i)
			S.Add(FSlateGradientStop(FVector2f(W * K * i / 8.f, 0), FLinearColor(0, 0, 0, A * FMath::Pow(1.f - i / 8.f, 1.3f))));
		FSlateDrawElement::MakeGradient(Out, Layer, At(X, Y, W, H), S, Orient_Vertical);
	}

	/** black that fades down (or up) a column: Top and Low are how solid it is at each end */
	void Fade(float X, float Y, float W, float H, float Top, float Low)
	{
		TArray<FSlateGradientStop> S;
		for (int32 i = 0; i <= 6; ++i)
			S.Add(FSlateGradientStop(FVector2f(0, H * K * i / 6.f),
			                         FLinearColor(0, 0, 0, FMath::Lerp(Top, Low, FMath::SmoothStep(0.f, 1.f, i / 6.f)))));
		FSlateDrawElement::MakeGradient(Out, Layer, At(X, Y, W, H), S, Orient_Horizontal);
	}

	void Frame(float X, float Y, float W, float H, const FLinearColor& C, float T = 2.f)
	{
		Box(X, Y, W, T, C);
		Box(X, Y + H - T, W, T, C);
		Box(X, Y, T, H, C);
		Box(X + W - T, Y, T, H, C);
	}

	void Image(float X, float Y, float W, float H, const FSlateBrush* B)
	{
		if (B) FSlateDrawElement::MakeBox(Out, Layer, At(X, Y, W, H), B, ESlateDrawEffect::None, Tint(FLinearColor::White));
	}

	static FVector2f Measure(const FString& S, int32 Px, bool bBold = false)
	{
		if (!FSlateApplication::IsInitialized()) return FVector2f(S.Len() * Px * .5f, Px);
		const FVector2f M(FSlateApplication::Get().GetRenderer()->GetFontMeasureService()->Measure(S, Font(40, bBold)));
		return M * (Px / 53.33f);
	}

	/** Px is the text height in layout pixels. Align: 0 left, .5 centre, 1 right */
	void Text(float X, float Y, const FString& S, int32 Px, const FLinearColor& C, float Align = 0.f, bool bBold = false,
	          bool bShadow = false)
	{
		if (S.IsEmpty()) return;
		const FVector2f M = Measure(S, Px, bBold);
		const int32 Pt = FMath::Max(6, FMath::RoundToInt(Px * K * .75f * Geo.Scale));
		const FSlateFontInfo F = Font(Pt, bBold);
		const float X0 = X - M.X * Align;
		const FPaintGeometry P =
		    Geo.ToPaintGeometry(FVector2f(M.X * K + 40, M.Y * K + 8),
			                    FSlateLayoutTransform(1.f / FMath::Max(Geo.Scale, .01f), FVector2f(X0 * K, Y * K)));
		if (bShadow)
		{
			const FPaintGeometry Q = Geo.ToPaintGeometry(
			    FVector2f(M.X * K + 40, M.Y * K + 8),
			    FSlateLayoutTransform(1.f / FMath::Max(Geo.Scale, .01f), FVector2f((X0 + 1.5f) * K, (Y + 1.5f) * K)));
			FSlateDrawElement::MakeText(Out, Layer, Q, S, F, ESlateDrawEffect::None, Tint(FLinearColor(0, 0, 0, .85f)));
		}
		FSlateDrawElement::MakeText(Out, Layer + (bShadow ? 1 : 0), P, S, F, ESlateDrawEffect::None, Tint(C));
	}

	static TArray<FString> Wrap(const FString& S, int32 Px, float W, bool bBold = false)
	{
		TArray<FString> Words, L;
		S.ParseIntoArray(Words, TEXT(" "));
		FString Cur;
		for (const FString& Wd : Words)
		{
			const FString Try = Cur.IsEmpty() ? Wd : Cur + TEXT(" ") + Wd;
			if (!Cur.IsEmpty() && Measure(Try, Px, bBold).X > W)
			{
				L.Add(Cur);
				Cur = Wd;
			}
			else
				Cur = Try;
		}
		if (!Cur.IsEmpty()) L.Add(Cur);
		return L;
	}

	float Para(float X, float Y, const FString& S, int32 Px, const FLinearColor& C, float W, float Align = 0.f,
	           bool bBold = false, bool bShadow = false)
	{
		for (const FString& L : Wrap(S, Px, W, bBold))
		{
			Text(X, Y, L, Px, C, Align, bBold, bShadow);
			Y += Px * 1.42f;
		}
		return Y;
	}

	void Lines(const TArray<FVector2f>& P, const FLinearColor& C, float T = 2.f)
	{
		TArray<FVector2f> Q;
		for (const FVector2f& A : P) Q.Add(A * K);
		FSlateDrawElement::MakeLines(Out, Layer, Geo.ToPaintGeometry(), Q, ESlateDrawEffect::None, Tint(C), true, T * K);
	}

	void Stars(float X, float Y, int32 N, float S, const FLinearColor& C)
	{
		for (int32 i = 0; i < 5; ++i)
		{
			const float cx = X + i * S * 2.5f + S;
			// an earned star is filled by drawing it inside itself; an unearned one stays a thin outline
			for (float Scale : {1.f, .70f, .42f, .18f})
			{
				TArray<FVector2f> P;
				for (int32 k = 0; k <= 10; ++k)
				{
					const float a = -PI / 2 + k * PI / 5, r = (k % 2 ? S * .42f : S) * Scale;
					P.Add(FVector2f(cx + FMath::Cos(a) * r, Y + S + FMath::Sin(a) * r));
				}
				Lines(P, i < N ? C : BWStyle::Faint, i < N ? FMath::Max(2.6f, S * .34f) : 1.4f);
				if (i >= N) break;
			}
		}
	}
};
