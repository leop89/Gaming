#pragma once
#include "CoreMinimal.h"
#include "Widgets/SLeafWidget.h"

struct FBWShotCard;
class ABWController;

/** The in-game display. It shows only what is needed now and lets the rest fade. */
class SBWHud : public SLeafWidget
{
public:
	SLATE_BEGIN_ARGS(SBWHud) {}

	SLATE_ARGUMENT(ABWController*, Owner) SLATE_END_ARGS() void Construct(const FArguments& A)
	{
		Owner = A._Owner;
		SetVisibility(EVisibility::HitTestInvisible);
		SetCanTick(true);
	}

	virtual FVector2D ComputeDesiredSize(float) const override { return FVector2D(100, 100); }

	virtual void Tick(const FGeometry& G, const double T, const float Dt) override;
	virtual int32 OnPaint(const FPaintArgs& Args, const FGeometry& G, const FSlateRect& Clip, FSlateWindowElementList& Out,
	                      int32 L, const FWidgetStyle& S, bool bEnabled) const override;
	static TSharedPtr<FSlateBrush> BrushFor(class UTexture2D* T);

private:
	void Finder(struct FBWPen& P, const class ABWPlayer& Pl, const class ABWGameMode& GM) const;
	void Vitals(struct FBWPen& P, const class ABWPlayer& Pl) const;
	void Goal(struct FBWPen& P, const class ABWPlayer& Pl, const class ABWGameMode& GM) const;
	void Card(struct FBWPen& P, const class ABWGameMode& GM) const;
	void Page(FBWPen& P, const ABWGameMode& GM) const;
	void LookBack(FBWPen& P, const FBWShotCard& C) const;
	TWeakObjectPtr<ABWController> Owner;
	float ShowHealth = 0, ShowAmmo = 0, LastHealth = 100, GoalAge = 0, Clock = 0;
	int32 LastAmmo = -1;
	FString LastGoal;
	mutable TMap<TWeakObjectPtr<class UTexture2D>, TSharedPtr<FSlateBrush>> Brushes, Prints;
};
