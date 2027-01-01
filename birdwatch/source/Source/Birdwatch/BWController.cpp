#include "BWController.h"
#include "BWGuns.h"
#include "BWStream.h"
#include "BWGameMode.h"
#include "BWPlayer.h"
#include "BWSave.h"
#include "BWMenu.h"
#include "BWKeys.h"
#include "BWHud.h"
#include "BWAudio.h"
#include "BWTuning.h"
#include "Engine/GameViewportClient.h"
#include "Kismet/GameplayStatics.h"
#include "Kismet/KismetSystemLibrary.h"
#include "Framework/Application/SlateApplication.h"

ABWController::ABWController()
{
	bShouldPerformFullTickWhenPaused = true;
	PrimaryActorTick.bTickEvenWhenPaused = true;
}

void ABWController::BeginPlay()
{
	Super::BeginPlay();
	UGameViewportClient* V = GetWorld()->GetGameViewport();
	if (!V || !FSlateApplication::IsInitialized()) return;
	SAssignNew(Hud, SBWHud).Owner(this);
	SAssignNew(Menu, SBWMenu).Owner(this);
	V->AddViewportWidgetContent(Hud.ToSharedRef(), 5);
	V->AddViewportWidgetContent(Menu.ToSharedRef(), 10);
	Menu->SetVisibility(EVisibility::Collapsed);
}

void ABWController::EndPlay(const EEndPlayReason::Type R)
{
	if (UGameViewportClient* V = GetWorld() ? GetWorld()->GetGameViewport() : nullptr)
	{
		if (Hud) V->RemoveViewportWidgetContent(Hud.ToSharedRef());
		if (Menu) V->RemoveViewportWidgetContent(Menu.ToSharedRef());
	}
	Hud.Reset();
	Menu.Reset();
	Super::EndPlay(R);
}

void ABWController::Open(EBWPage P)
{
	if (P == EBWPage::Settings || P == EBWPage::Controls)
	{
		if (Current != EBWPage::Settings && Current != EBWPage::Controls && Current != EBWPage::Confirm) CameFrom = Current;
	}
	Current = P;
	const bool bMenu = P != EBWPage::None;
	ABWGameMode* GM = ABWGameMode::Get(this);
	const bool bPause = bMenu && GM && GM->Playing();
	UGameplayStatics::SetGamePaused(this, bPause);
	bSwallow = !bMenu;
	if (Menu)
	{
		Menu->SetVisibility(bMenu ? EVisibility::Visible : EVisibility::Collapsed);
		Menu->Show(P);
	}
	bShowMouseCursor = bMenu;
	Focus();
}

void ABWController::Focus()
{
	if (bBot || !FSlateApplication::IsInitialized()) return;
	if (Current == EBWPage::None)
	{
		FInputModeGameOnly M;
		SetInputMode(M);
	}
	else
	{
		FInputModeGameAndUI M;
		M.SetHideCursorDuringCapture(false);
		if (Menu) M.SetWidgetToFocus(Menu);
		SetInputMode(M);
	}
}

void ABWController::Ask(const FString& Q, const FString& Y, TFunction<void()> Do)
{
	BeforeAsk = Current;
	Question = Q;
	YesText = Y;
	YesDo = MoveTemp(Do);
	Open(EBWPage::Confirm);
}

void ABWController::Back()
{
	switch (Current)
	{
	case EBWPage::Settings:
		FBWStore::SaveSettings();
		Open(CameFrom);
		break;
	case EBWPage::Controls: Open(CameFrom); break;
	case EBWPage::Confirm: Open(BeforeAsk); break;
	case EBWPage::Difficulty:
	case EBWPage::Notes:
	case EBWPage::Credits: Open(EBWPage::Main); break;
	case EBWPage::Pause: Open(EBWPage::None); break;
	default: break;
	}
}

void ABWController::Quit()
{
	FBWStore::SaveSettings();
	UKismetSystemLibrary::QuitGame(this, this, EQuitPreference::Quit, false);
}

void ABWController::PlayerTick(float Dt)
{
	Super::PlayerTick(Dt);
	ABWGameMode* GM = ABWGameMode::Get(this);
	ABWPlayer* P = Cast<ABWPlayer>(GetPawn());
	if (!GM || !P || bBot) return;
	if (FBWStream::Guest())
		for (const FKey& K : {EKeys::Insert, EKeys::Home, EKeys::End})
			if (WasInputKeyJustPressed(K)) FBWStream::Heard(K);
	if (Current == EBWPage::None && GM->Playing() && !FSlateApplication::Get().IsActive() && !FBWStream::Guest())
	{
		Open(EBWPage::Pause); // switched to another window: nothing may hunt you while you are away
		return;
	}
	if (Current == EBWPage::None && GM->Playing())
	{
		if (WasInputKeyJustPressed(EKeys::Escape) || (WasInputKeyJustPressed(EKeys::P) && !FBWKeys::Taken(EKeys::P)))
		{
			UBWAudio* A = UBWAudio::Get(this);
			if (A) A->Play(TEXT("UI_Click"));
			Open(EBWPage::Pause);
			return;
		}
		const UBWSettings& S = FBWStore::Settings();
		auto Dn = [&](EBWAct K) { return FBWKeys::Down(*this, K); };
		auto Hit = [&](EBWAct K) { return FBWKeys::Hit(*this, K); };
		FBWInput& I = P->In;
		I.Move = FVector2D((Dn(EBWAct::Forward) ? 1 : 0) - (Dn(EBWAct::Back) ? 1 : 0),
		                   (Dn(EBWAct::Right) ? 1 : 0) - (Dn(EBWAct::Left) ? 1 : 0));
		float X = 0, Y = 0;
		GetInputMouseDelta(X, Y);
		const float K = BWT::F(TEXT("Player.LookScale")) * S.LookSpeed;
		I.Look += FVector2D(X * K, Y * K * (S.bInvert ? -1.f : 1.f));
		I.bSprint = Dn(EBWAct::Sprint);
		I.bCrouch = Dn(EBWAct::Crouch);
		I.bAim = IsInputKeyDown(EKeys::RightMouseButton);
		const bool bL = IsInputKeyDown(EKeys::LeftMouseButton);
		if (!bL) bSwallow = false;
		I.bFire = bL && !bSwallow;
		I.bFirePressed |= WasInputKeyJustPressed(EKeys::LeftMouseButton) && !bSwallow;
		I.bUse = Dn(EBWAct::Use);
		I.bJump |= Hit(EBWAct::Jump);
		I.bUsePressed |= Hit(EBWAct::Use);
		I.bReload |= Hit(EBWAct::Reload);
		I.bTorch |= Hit(EBWAct::Torch);
		I.bHeal |= Hit(EBWAct::Heal);
		I.bSong |= Hit(EBWAct::Song);
		if (Hit(EBWAct::Camera)) I.Tool = 0;
		if (Hit(EBWAct::Flare)) I.Tool = 1;
		if (Hit(EBWAct::Spray)) I.Tool = 2;
		// one key for each kind of gun; pressing it again brings up the next of that kind
		static const EBWAct Kinds[] = {EBWAct::Revolver, EBWAct::Shotgun, EBWAct::Rifle};
		for (int32 k = 0; k < 3; ++k)
			if (Hit(Kinds[k])) I.Tool = (int32)BW::NextGun(P->Carry, P->Tool, k);
		if (WasInputKeyJustPressed(EKeys::MouseScrollUp)) I.Zoom += 1.f;
		if (WasInputKeyJustPressed(EKeys::MouseScrollDown)) I.Zoom -= 1.f;
		// away from the camera's eyepiece the wheel changes what is in hand
		if (FMath::Abs(I.Zoom) > .1f && !P->IsAiming())
		{
			int32 T = (int32)P->Tool;
			const int32 All = (int32)EBWTool::Count;
			for (int32 i = 0; i < All; ++i)
			{
				T = (T + (I.Zoom > 0 ? All - 1 : 1)) % All;
				if (P->HasTool((EBWTool)T)) break;
			}
			if (T != (int32)P->Tool) I.Tool = T;
			I.Zoom = 0.f;
		}
	}
	else if (Current != EBWPage::None && Menu && !Menu->HasKeyboardFocus() &&
	         (FSlateApplication::Get().IsActive() || FBWStream::Guest()))
		FSlateApplication::Get().SetKeyboardFocus(Menu);
}
