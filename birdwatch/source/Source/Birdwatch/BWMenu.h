#pragma once
#include "CoreMinimal.h"
#include "Widgets/SLeafWidget.h"
#include "BWController.h"
#include "BWSave.h"

/** One row of a menu page. */
struct FBWRow
{
	FString Label, Help;
	TFunction<FString()> Value;
	TFunction<void()> Press;
	TFunction<void(int32)> Step;
	TFunction<float()> Slide;
	TFunction<void(float)> SetSlide;
	bool bHead = false, bMain = false;
	int32 Key = -1; // this row chooses the key for an action (see BWKeys)
};

/** Every menu page: title, main, settings, controls, field notes, credits, pause, confirm and end. Works by mouse and by
 * keyboard. */
class SBWMenu : public SLeafWidget
{
public:
	SLATE_BEGIN_ARGS(SBWMenu) {}

	SLATE_ARGUMENT(ABWController*, Owner) SLATE_END_ARGS() void Construct(const FArguments& A)
	{
		Owner = A._Owner;
		SetCanTick(true);
	}

	void Show(EBWPage P);

	virtual FVector2D ComputeDesiredSize(float) const override { return FVector2D(100, 100); }

	virtual bool SupportsKeyboardFocus() const override { return true; }

	virtual void Tick(const FGeometry& G, const double T, const float Dt) override
	{
		Clock += Dt;
		Age += Dt;
	}

	virtual int32 OnPaint(const FPaintArgs& Args, const FGeometry& G, const FSlateRect& Clip, FSlateWindowElementList& Out,
	                      int32 L, const FWidgetStyle& S, bool bEnabled) const override;
	virtual FReply OnMouseMove(const FGeometry& G, const FPointerEvent& E) override;
	virtual FReply OnMouseButtonDown(const FGeometry& G, const FPointerEvent& E) override;

	virtual FReply OnMouseButtonDoubleClick(const FGeometry& G, const FPointerEvent& E) override
	{ return OnMouseButtonDown(G, E); }

	virtual FReply OnMouseButtonUp(const FGeometry& G, const FPointerEvent& E) override
	{
		Drag = -1;
		return FReply::Handled().ReleaseMouseCapture();
	}

	virtual FReply OnKeyDown(const FGeometry& G, const FKeyEvent& E) override;
	// also used by the automatic checks, which press every button on every page
	void Press(int32 i);
	void Step(int32 i, int32 Dir);
	void Move(int32 Dir);
	TArray<FBWRow> Rows;
	int32 Sel = 0;
	EBWPage Page = EBWPage::None;

private:
	void Build();
	void BuildMain();
	void BuildDifficulty();
	void BuildSettings();
	void BuildControls();
	void BuildPause();
	void BuildEnd();
	void Btn(const TCHAR* Label, const TCHAR* Help, TFunction<void()> Do, bool bMain = false);
	void AddPick(const TCHAR* L, const TCHAR* H, int32 UBWSettings::* V, TArray<FString> Names, bool bApply);
	void AddSlide(const TCHAR* L, const TCHAR* H, float UBWSettings::* V, float A, float B, TFunction<FString(float)> F);
	void AddFlag(const TCHAR* L, const TCHAR* H, bool UBWSettings::* V);

	struct FBox2
	{ float X, Y, W, H; };

	FBox2 RowBox(int32 i, const FVector2f& Size) const;
	int32 Pick(const FGeometry& G, const FPointerEvent& E, FVector2f* Local = nullptr) const;
	void PaintTitle(struct FBWPen& P) const;
	void PaintRows(struct FBWPen& P) const;
	void PaintControls(struct FBWPen& P) const;
	void PaintNotes(struct FBWPen& P) const;
	void PaintCredits(struct FBWPen& P) const;
	void PaintEnd(struct FBWPen& P) const;
	void PaintPause(struct FBWPen& P) const;
	void Snd(const TCHAR* N) const;
	void Caught(const FKey& K);

	bool Wide() const { return Page == EBWPage::Settings || Page == EBWPage::Controls; }

	void LoadAlbum();
	TWeakObjectPtr<ABWController> Owner;
	TMap<FString, TSharedPtr<FSlateBrush>> AlbumArt;
	TArray<TStrongObjectPtr<UTexture2D>> AlbumPics;
	float Clock = 0, Age = 0;
	int32 Drag = -1, Catch = -1; // the row being dragged, the action waiting for a key
	mutable TMap<TWeakObjectPtr<class UTexture2D>, TSharedPtr<FSlateBrush>> Brushes;
};
