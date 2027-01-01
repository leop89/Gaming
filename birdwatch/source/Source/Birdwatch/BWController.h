#pragma once
#include "CoreMinimal.h"
#include "GameFramework/PlayerController.h"
#include "BWController.generated.h"

UENUM() enum class EBWPage : uint8
{
	None,
	Title,
	Main,
	Difficulty,
	Settings,
	Controls,
	Notes,
	Credits,
	Pause,
	Confirm,
	End
};

/** Reads the keyboard and mouse, and owns the two display layers: the in-game display and the menus. */
UCLASS() class ABWController : public APlayerController
{
	GENERATED_BODY()
public:
	ABWController();
	virtual void BeginPlay() override;
	virtual void EndPlay(const EEndPlayReason::Type R) override;
	virtual void PlayerTick(float Dt) override;
	void Open(EBWPage P); // None returns to the game

	EBWPage Page() const { return Current; }

	EBWPage Came() const { return CameFrom; }

	void Ask(const FString& Question, const FString& Yes, TFunction<void()> Do);
	void Back();
	void Quit();
	FString Question, YesText;
	TFunction<void()> YesDo;
	bool bBot = false; // the automatic player is driving
	TSharedPtr<class SBWMenu> Menu;
	TSharedPtr<class SBWHud> Hud;

private:
	void Focus();
	EBWPage Current = EBWPage::None, CameFrom = EBWPage::Main, BeforeAsk = EBWPage::Main;
	bool bSwallow = false;
};
