// Pictures of every screen, creature and item, and the frame-rate test. Development tools; the player never sees them.
#include "BWGuns.h"
#include "BWTuning.h"
#include "BWBot.h"
#include "Engine/PointLight.h"
#include "Components/PointLightComponent.h"
#include "BWGameMode.h"
#include "BWController.h"
#include "BWPlayer.h"
#include "BWWorld.h"
#include "BWSky.h"
#include "BWStorm.h"
#include "BWBird.h"
#include "BWCryptid.h"
#include "BWItems.h"
#include "BWFx.h"
#include "BWSave.h"
#include "Camera/CameraActor.h"
#include "Camera/CameraComponent.h"
#include "EngineUtils.h"
#include "UnrealClient.h"
#include "ImageUtils.h"
#include "Engine/GameViewportClient.h"
#include "Misc/FileHelper.h"
#include "HAL/FileManager.h"

void ABWBot::Cam(const FVector& A, const FVector& B, float Fov)
{
	if (!Rig)
	{
		Rig = GetWorld()->SpawnActor<ACameraActor>();
		Rig->GetCameraComponent()->bConstrainAspectRatio = false;
	}
	Rig->SetActorLocationAndRotation(A, (B - A).Rotation());
	Rig->GetCameraComponent()->SetFieldOfView(Fov);
	C->SetViewTarget(Rig);
}

void ABWBot::Snap(const FString& N, bool bUI)
{
	static bool bBound = false;
	if (!bBound)
	{
		bBound = true;
		UGameViewportClient::OnScreenshotCaptured().AddUObject(this, &ABWBot::Captured);
	}
	Pending = N;
	FScreenshotRequest::RequestScreenshot(bUI);
}

void ABWBot::Captured(int32 Wd, int32 Ht, const TArray<FColor>& Px)
{
	if (Pending.IsEmpty()) return;
	TArray<FColor> C2 = Px;
	for (FColor& K : C2) K.A = 255;
	TArray64<uint8> Png;
	FImageUtils::PNGCompressImageArray(Wd, Ht, C2, Png);
	FFileHelper::SaveArrayToFile(Png, *(OutDir / Pending + TEXT(".png")));
	Pending.Reset();
}

void ABWBot::BuildShots()
{
	auto Add = [&](const FString& N, float Wt, bool bUI, TFunction<void()> F, TFunction<void(float)> E = nullptr)
	{
		FShot S;
		S.Name = N;
		S.Set = MoveTemp(F);
		S.Wait = Wt;
		S.bUI = bUI;
		S.Each = MoveTemp(E);
		List.Add(MoveTemp(S));
	};
	auto Game = [this](EBWPhase Ph)
	{
		C->Open(EBWPage::None);
		GM->Difficulty = 0;
		GM->SkipTo(Ph);
		P->Carry.Health = 100.f;
	};
	Add(TEXT("01_title"), 7, true, [this] { C->Open(EBWPage::Title); });
	Add(TEXT("02_menu"), 1.2f, true, [this] { C->Open(EBWPage::Main); });
	Add(TEXT("03_difficulty"), 1, true, [this] { C->Open(EBWPage::Difficulty); });
	Add(TEXT("04_settings"), 1, true, [this] { C->Open(EBWPage::Settings); });
	Add(TEXT("05_controls"), 1, true, [this] { C->Open(EBWPage::Controls); });
	Add(TEXT("06_notes"), 1, true, [this] { C->Open(EBWPage::Notes); });
	Add(TEXT("07_credits"), 1, true, [this] { C->Open(EBWPage::Credits); });
	Add(TEXT("10_morning"), 3.2f, true, [Game] { Game(EBWPhase::FirstLight); });
	Add(TEXT("11_trail"), 2.5f, false,
	    [this]
	    {
		    const FVector A = W->TrailPoint(70) + FVector(0, 0, 165);
		    Cam(A, W->TrailPoint(82) + FVector(0, 0, 150), 74);
	    });
	Add(
	    TEXT("12_viewfinder"), 3.0f, true,
	    [this, Game]
	    {
		    Game(EBWPhase::FirstLight);
		    const FBWPerch& Q = W->Perches[1];
		    const FVector T = W->TrailPoint(Q.Trail - 4);
		    P->SetActorLocation(W->Ground(T, 92));
	    },
	    [this](float)
	    {
		    const FBWPerch& Q = W->Perches[1];
		    P->In.bAim = true;
		    const FRotator R = (Q.Location + FVector(0, 0, 8) - P->EyeLocation()).Rotation();
		    C->SetControlRotation(R);
		    if (Clock > .6f && P->Fov > 12.f && FMath::Fmod(Clock, .15f) < .02f) P->In.Zoom = 1;
	    });
	Add(
	    TEXT("13_photo_card"), 1.0f, true,
	    [this]
	    {
		    GM->Run.Species = {
		        TEXT("robin"),     TEXT("bluejay"),  TEXT("chickadee"), TEXT("junco"),  TEXT("crow"),
		        TEXT("goldfinch"), TEXT("bluebird"), TEXT("oriole"),    TEXT("tanager")}; // so this is the last one
		    P->In.bAim = P->In.bFirePressed = true;
	    },
	    [this](float) { P->In.bAim = true; });
	Add(TEXT("13_look_back"), 9.4f, true,
	    [this, Game]
	    {
		    Game(EBWPhase::Hide);
		    P->SetActorLocation(W->In(TEXT("hide"), FVector(20, 40, 110)));
	    });
	Add(
	    TEXT("13_seed"), 9.f, false,
	    [this, Game]
	    {
		    Game(EBWPhase::FirstLight);
		    float M = 42;
		    for (const FBWPerch& Q : W->Perches)
			    if (Q.bGround && Q.Species == TEXT("junco"))
			    {
				    M = Q.Trail;
				    break;
			    }
		    P->SetActorLocation(W->Ground(W->TrailPoint(M - 16), 92));
		    C->SetControlRotation(FRotator(-6, (W->TrailPoint(M - 6) - W->TrailPoint(M - 16)).Rotation().Yaw, 0));
		    GM->ThrowSeed(P->EyeLocation(), C->GetControlRotation().Vector());
	    },
	    [this](float)
	    {
		    const FVector A = GM->SeedAt(), D = (P->GetActorLocation() - A).GetSafeNormal2D();
		    Cam(W->Ground(A + D * 230.f, 55.f), A + FVector(0, 0, 10), 34);
	    });
	int32 k = 0;
	for (const FString& S : ABWBird::All())
	{
		Add(TEXT("14_bird_") + S, 2.2f, false,
		    [this, S, Game, k]
		    {
			    if (k == 0)
			    {
				    Game(EBWPhase::FirstLight);
				    P->SetActorLocation(W->TrailPoint(500));
			    }
			    for (TActorIterator<ABWBird> It(GetWorld()); It; ++It)
				    if (It->Species == S)
				    {
					    const float L = ABWBird::LengthCm(S);
					    const FVector To =
					        (W->TrailPoint(W->TrailMetres(It->GetActorLocation())) - It->GetActorLocation()).GetSafeNormal2D();
					    const bool bWade = S == TEXT("heron"); // from the water, clear of the reeds
					    const FVector Out = bWade ? (W->PlaceAt(TEXT("pond")) - It->GetActorLocation()).GetSafeNormal2D() : To;
					    Cam(It->Centre() + Out * L * 7.f +
						        FVector(0, 0, L * (S == TEXT("sparrow") || S == TEXT("junco") ? 5.f : .5f)),
						    It->Centre(), 14);
					    return;
				    }
		    });
		++k;
	}
	Add(TEXT("15_pond"), 2.5f, false,
	    [this]
	    {
		    const FVector H = W->PlaceAt(TEXT("pond"));
		    const FVector A = W->Ground(H + FVector(-1500, 1350, 0));
		    Cam(FVector(A.X, A.Y, FMath::Max(A.Z, W->WaterZ) + 150), W->PlaceAt(TEXT("hide")) + FVector(0, 0, 120), 60);
	    });
	// the open field, then what comes over it
	for (int32 v = 0; v < 6; ++v)
	{
		static const TCHAR* FN[] = {TEXT("16_field_path"), TEXT("16_field"),       TEXT("16_field_low"),
		                            TEXT("16_field_tree"), TEXT("16_field_fence"), TEXT("16_swallows")};
		Add(
		    FN[v], v ? 2.6f : 5.f, v < 2,
		    [this, Game, v]
		    {
			    if (v == 0) Game(EBWPhase::Field);
			    if (v == 1) Game(EBWPhase::Field);
			    const FVector M = W->PlaceAt(TEXT("field"));
			    if (v == 0)
			    {
				    const FVector At = W->Ground(FVector(-1050, -6100, 0), 92);
				    P->SetActorLocation(At);
				    C->SetControlRotation(FRotator(-2, (M - At).Rotation().Yaw, 0));
			    }
			    const FVector F = W->Ground(M);
			    if (v == 2) Cam(W->Ground(M + FVector(900, 300, 0), 42), F + FVector(-600, -300, 60), 62);
			    if (v == 3)
				    Cam(W->Ground(M + FVector(1200, -900, 0), 165), W->Ground(W->PlaceAt(TEXT("fieldtree"))) + FVector(0, 0, 380),
					    68);
			    if (v == 4) Cam(W->Ground(FVector(-2100, -3300, 0), 150), W->Ground(FVector(-3361, -3377, 0), 90), 44);
		    },
		    [this, v](float)
		    {
			    if (v != 5) return;
			    double Best = 1e12;
			    for (TActorIterator<ABWBird> It(GetWorld()); It; ++It)
				    if (It->Species == TEXT("swallow") && !It->Perched())
				    {
					    const FVector E = W->Ground(W->PlaceAt(TEXT("field")), 165), X = It->Centre();
					    const double D = FVector::DistSquared(E, X);
					    if (D < Best) Cam(E, X, 12);
					    Best = FMath::Min(Best, D);
				    }
		    });
	}
	Add(
	    TEXT("17_storm"), 12.2f, true, [Game] { Game(EBWPhase::Storm); },
	    [this](float)
	    {
		    GM->HoldStorm(12.4f);
		    C->SetControlRotation(FRotator(3, 100, 0));
	    });

	struct FWhen
	{
		const TCHAR* N;
		float T;
	};

	for (const FWhen& X :
	     {FWhen{TEXT("18_charge"), .9f}, FWhen{TEXT("18_strike"), 1.06f}, FWhen{TEXT("18_thrown"), 1.42f},
	      FWhen{TEXT("18_ground"), 2.75f}, FWhen{TEXT("18_shape_far"), 4.82f}, FWhen{TEXT("18_shape_near"), 7.22f},
	      FWhen{TEXT("18_after_dark"), 11.f}, FWhen{TEXT("19_wake"), 16.6f}, FWhen{TEXT("19_sky"), 19.3f},
	      FWhen{TEXT("19_hands"), 22.6f}, FWhen{TEXT("19_rise"), 24.6f}, FWhen{TEXT("19_awake"), 28.6f}})
	{
		const float T = X.T;
		Add(
		    X.N, 60.f, true,
		    [this, Game]
		    {
			    Game(EBWPhase::Storm);
			    ABWSky::Get(this)->Set(.14f);
			    ABWStorm::Get(this)->Jump(1.f, 1.f, .8f);
			    for (TActorIterator<ABWBird> It(GetWorld()); It; ++It) It->Destroy();
			    C->SetControlRotation(FRotator(0, 100, 0));
		    },
		    [this, T](float)
		    {
			    if (GM->Phase() == EBWPhase::Storm && GM->Cine < 0.f && Clock > 2.5f) GM->FallNow();
			    if (Clock > 2.5f + T) Clock = 61.f;
		    });
	}
	Add(TEXT("20_omen"), 2.4f, true, [Game] { Game(EBWPhase::Omen); });
	Add(TEXT("21_figure"), 1.f, false,
	    [this]
	    {
		    for (TActorIterator<ABWCryptid> It(GetWorld()); It; ++It) Cam(P->EyeLocation(), It->Chest(), 9);
	    });
	Add(TEXT("22_dusk"), 1.5f, false,
	    [this]
	    {
		    ABWSky::Get(this)->Set(.52f);
		    Cam(W->TrailPoint(150) + FVector(0, 0, 165), W->TrailPoint(162) + FVector(0, 0, 160), 74);
	    });
	Add(
	    TEXT("23_hide_inside"), 3.f, true,
	    [this, Game]
	    {
		    Game(EBWPhase::Hide);
		    P->SetActorLocation(W->In(TEXT("hide"), FVector(20, 40, 110)));
	    },
	    [this](float) { C->SetControlRotation((W->In(TEXT("hide"), FVector(-105, -110, 85)) - P->EyeLocation()).Rotation()); });
	Add(TEXT("24_torch_trail"), 3.f, true, [Game] { Game(EBWPhase::ToCabin); });
	for (int32 v = 0; v < 4; ++v) // Bigfoot by day and by torch, whole and close
	{
		static const TCHAR* VN[] = {TEXT("32_bigfoot_day"), TEXT("32_bigfoot_face_day"), TEXT("32_bigfoot_face_torch"),
		                            TEXT("32_bigfoot_side")};
		Add(
		    VN[v], 2.4f, false,
		    [this, Game, v]
		    {
			    Game(EBWPhase::ToMast);
			    ABWSky::Get(this)->Set(v == 2 ? 1.f : .10f);
			    const FVector A = W->TrailPoint(416), B = W->TrailPoint(420);
			    P->SetActorLocation(W->Ground(v == 2 ? A : W->TrailPoint(408), 92));
			    C->SetControlRotation((B + FVector(0, 0, 40) - A).Rotation());
			    if (ABWCryptid* X = GM->Spawn(EBWKind::Sasquatch, 300))
			    {
				    X->SetActorLocationAndRotation(B, FRotator(0, (A - B).Rotation().Yaw, 0));
				    X->bStatue = true;
			    }
		    },
		    [this, v](float)
		    {
			    const FVector A = W->TrailPoint(416), B = W->TrailPoint(420), F = (A - B).GetSafeNormal2D(), R(-F.Y, F.X, 0);
			    if (v == 0) Cam(B + F * 500.f + R * 150.f + FVector(0, 0, 150), B + FVector(0, 0, 150), 54);
			    if (v == 1) Cam(B + F * 215.f + R * 75.f + FVector(0, 0, 222), B + F * 42.f + FVector(0, 0, 226), 36);
			    if (v == 2) Cam(B + F * 215.f + R * -45.f + FVector(0, 0, 214), B + F * 42.f + FVector(0, 0, 222), 38);
			    if (v == 3) Cam(B + F * 60.f + R * 450.f + FVector(0, 0, 170), B + FVector(0, 0, 150), 56);
		    });
	}

	// what he does, each held at its worst moment
	struct FAct
	{
		const TCHAR* N;
		EBWMood M;
		float At;
		int32 Blow;
		bool bDay;
		FVector Eye, Look; // forward, right, up of him
		float Fov;
	};

	static const FAct Acts[] = {
	    {TEXT("39_beat"), EBWMood::Charge, .50f, 0, true, FVector(430, 110, 150), FVector(10, 0, 178), 58},
	    {TEXT("39_snarl"), EBWMood::Charge, .60f, 0, true, FVector(230, 80, 225), FVector(20, 0, 255), 42},
	    {TEXT("39_snarl_torch"), EBWMood::Charge, .60f, 0, false, FVector(240, -50, 215), FVector(15, 0, 248), 46},
	    {TEXT("39_gallop"), EBWMood::Charge, 2.f, 0, true, FVector(330, 430, 120), FVector(20, 0, 95), 50},
	    {TEXT("39_gallop_front"), EBWMood::Charge, 2.f, 0, true, FVector(420, 50, 95), FVector(0, 0, 110), 58},
	    {TEXT("39_blow"), EBWMood::Strike, .16f, 0, true, FVector(430, -170, 150), FVector(10, 0, 160), 50},
	    {TEXT("39_slam_up"), EBWMood::Strike, .40f, 1, true, FVector(470, 190, 120), FVector(10, 0, 195), 68},
	    {TEXT("39_slam_down"), EBWMood::Strike, .72f, 1, true, FVector(430, 230, 140), FVector(40, 0, 105), 52},
	    {TEXT("39_pick"), EBWMood::Throw, .60f, 0, true, FVector(430, 230, 140), FVector(30, 0, 100), 52},
	    {TEXT("39_rock"), EBWMood::Throw, 1.32f, 0, true, FVector(470, 190, 130), FVector(0, 0, 190), 56}};
	for (const FAct& X : Acts)
	{
		const FAct* A = &X;
		Add(
		    A->N, 2.6f, false,
		    [this, Game, A]
		    {
			    Game(EBWPhase::ToMast);
			    ABWSky::Get(this)->Set(A->bDay ? .10f : 1.f);
			    P->SetActorLocation(W->Ground(W->TrailPoint(A->bDay ? 446 : 420), 92));
			    P->Freeze(A->bDay); // by night his torch does the lighting
			    C->SetControlRotation((W->TrailPoint(412) + FVector(0, 0, 90) - W->TrailPoint(420)).Rotation());
			    const FVector B = W->TrailPoint(412);
			    if (ABWCryptid* Z = GM->Spawn(EBWKind::Sasquatch, 300))
				    Z->SetActorLocationAndRotation(B, FRotator(0, (P->GetActorLocation() - B).Rotation().Yaw, 0));
		    },
		    [this, A](float)
		    {
			    for (TActorIterator<ABWCryptid> It(GetWorld()); It; ++It)
				    if (It->Kind == EBWKind::Sasquatch && !It->bShy)
				    {
					    It->Hold(A->M, A->At, A->Blow);
					    const FTransform T(FRotator(0, It->GetActorRotation().Yaw, 0), It->GetActorLocation());
					    const FVector E = T.TransformPosition(A->Eye);
					    Cam(FVector(E.X, E.Y, FMath::Max(E.Z, W->Height(E.X, E.Y) + 45.f)), T.TransformPosition(A->Look), A->Fov);
				    }
		    });
	}
	static const TCHAR* KN[] = {TEXT("crawler"), TEXT("nightcrawler"), TEXT("mothman"), TEXT("sasquatch"), TEXT("wendigo")};
	for (int32 i = 0; i < 5; ++i)
	{
		Add(
		    FString::Printf(TEXT("30_%s"), KN[i]), 1.6f, false,
		    [this, Game, i]
		    {
			    Game(EBWPhase::ToMast);
			    const FVector A = W->TrailPoint(416), B = W->TrailPoint(i >= 3 ? 420.5f : i == 2 ? 421.f : 419.f);
			    P->SetActorLocation(W->Ground(A, 92));
			    C->SetControlRotation((B - A).Rotation());
			    ABWCryptid* X = GM->Spawn((EBWKind)i, 300);
			    if (X)
			    {
				    X->SetActorLocation(B + FVector(0, 0, i == 2 ? 60 : 0));
				    X->bStatue = true;
			    }
		    },
		    [this, i](float)
		    {
			    for (TActorIterator<ABWCryptid> It(GetWorld()); It; ++It)
			    {
				    It->bStatue = true;
				    C->SetControlRotation(
				        (It->GetActorLocation() + FVector(0, 0, It->BodyHeight() * .6f) - P->EyeLocation()).Rotation());
			    }
		    });
	}
	for (int32 i = 0; i < 5; ++i)
		Add(
		    FString::Printf(TEXT("31_%s_attack"), KN[i]),
		    i == 2   ? 2.6f
			: i >= 3 ? 2.2f
			         : 1.7f,
		    true,
		    [this, Game, i]
		    {
			    Game(EBWPhase::ToMast);
			    GM->Difficulty = 0;
			    const FVector A = W->TrailPoint(416), B = W->TrailPoint(i > 1 ? 430.f : 425.f);
			    P->SetActorLocation(W->Ground(A, 92));
			    C->SetControlRotation((B - A).Rotation());
			    P->Select(EBWTool::Flare);
			    if (ABWCryptid* X = GM->Spawn((EBWKind)i, 300))
			    {
				    X->SetActorLocation(B + FVector(0, 0, i == 2 ? 700 : 0));
				    X->Mood = EBWMood::Charge;
			    }
		    },
		    [this](float)
		    {
			    for (TActorIterator<ABWCryptid> It(GetWorld()); It; ++It)
				    C->SetControlRotation((It->Chest() - P->EyeLocation()).Rotation());
		    });
	Add(TEXT("32_flash"), .06f, true, [this] { P->Select(EBWTool::Camera); }, nullptr);
	Add(
	    TEXT("33_flash_fired"), .9f, true,
	    [this, Game]
	    {
		    Game(EBWPhase::ToMast);
		    const FVector A = W->TrailPoint(416), B = W->TrailPoint(420);
		    P->SetActorLocation(W->Ground(A, 92));
		    C->SetControlRotation((B - A).Rotation());
		    if (ABWCryptid* X = GM->Spawn(EBWKind::Crawler, 300))
		    {
			    X->SetActorLocation(B);
			    X->bStatue = true;
		    }
	    },
	    [this](float)
	    {
		    if (Clock > .86f) P->In.bFirePressed = true;
	    });
	Add(
	    TEXT("34_flare_lit"), 1.5f, true,
	    [this, Game]
	    {
		    Game(EBWPhase::ToMast);
		    P->Select(EBWTool::Flare);
		    const FVector A = W->TrailPoint(440), B = W->TrailPoint(452);
		    P->SetActorLocation(W->Ground(A, 92));
		    C->SetControlRotation((B + FVector(0, 0, 20) - P->EyeLocation()).Rotation());
	    },
	    [this](float)
	    {
		    if (Clock > .7f && Clock < .8f) P->In.bFirePressed = true;
	    });
	// each gun at the hip, along the sights and going off
	for (int32 v = 0; v < BW::NGuns * 3; ++v)
	{
		static const TCHAR* GN[] = {TEXT("revolver"), TEXT("shotgun"), TEXT("rifle"), TEXT("pistol"), TEXT("magnum"),
		                            TEXT("lever"),    TEXT("m14"),     TEXT("ak47"),  TEXT("mp5")};
		static const TCHAR* VN[] = {TEXT("hip"), TEXT("aim"), TEXT("fire")};
		Add(
		    FString::Printf(TEXT("36_%s_%s"), GN[v / 3], VN[v % 3]), 1.5f, true,
		    [this, Game, v]
		    {
			    Game(EBWPhase::WalkBack);
			    const FVector A = W->TrailPoint(616), B = W->TrailPoint(v % 3 == 2 ? 622.f : 626.f);
			    P->SetActorLocation(W->Ground(A, 92));
			    C->SetControlRotation((B + FVector(0, 0, 95) - A - FVector(0, 0, 76)).Rotation());
			    P->Carry.Guns = 511;
			    P->Carry.GunLoad[v / 3] = BWT::I(*(FString(BW::Gun(v / 3).Key) + TEXT(".Mag")));
			    P->Select(BW::GunTool(v / 3));
			    if (v % 3 == 2)
				    if (ABWCryptid* X = GM->Spawn(v == 8 || v == 20 ? EBWKind::Sasquatch : EBWKind::Crawler, 300))
				    {
					    X->SetActorLocation(B);
					    X->Mood = EBWMood::Stalk;
				    }
		    },
		    [this, v](float)
		    {
			    P->In.bAim = v % 3 == 1;
			    if (v % 3 == 2 && Clock > 1.47f) P->In.bFirePressed = true;
		    });
	}
	for (int32 v = 0; v < 7; ++v) // shot dead: each kind lying still, and Bigfoot on the way down
	{
		static const TCHAR* DN[] = {TEXT("37_dead_crawler"),   TEXT("37_dead_nightcrawler"), TEXT("37_dead_mothman"),
		                            TEXT("37_dead_sasquatch"), TEXT("37_dying_sasquatch"),   TEXT("37_dead_close"),
		                            TEXT("37_dead_wendigo")};
		Add(
		    DN[v], v == 4 ? 1.35f : 7.5f, false,
		    [this, Game, v]
		    {
			    Game(EBWPhase::ToMast);
			    if (v == 5) ABWSky::Get(this)->Set(.10f);
			    const FVector A = W->TrailPoint(416), B = W->TrailPoint(420);
			    P->SetActorLocation(W->Ground(A, 92));
			    C->SetControlRotation((B - A).Rotation());
			    if (ABWCryptid* X = GM->Spawn((EBWKind)(v == 6 ? 4 : FMath::Min(v, 3)), 300))
			    {
				    X->SetActorLocationAndRotation(B + FVector(0, 0, v == 2 ? 240 : 0), FRotator(0, (A - B).Rotation().Yaw, 0));
				    X->bStatue = true;
			    }
		    },
		    [this, v](float)
		    {
			    const FVector A = W->TrailPoint(416), B = W->TrailPoint(420), F = (A - B).GetSafeNormal2D(), R(-F.Y, F.X, 0);
			    for (TActorIterator<ABWCryptid> It(GetWorld()); It; ++It)
				    if (Clock > .5f && It->IsActive())
				    {
					    It->bStatue = false;
					    It->Mood = EBWMood::Stalk;
					    GM->HitCryptid(*It, EBWHit::Gun, 9999.f, P->EyeLocation(),
						               It->Chest() + F * It->Radius() * .5f + FVector(0, 0, v == 1 ? 0 : 8));
				    }
			    const float Far = v == 0 ? 210.f : v == 4 ? 430.f : v == 5 ? 260.f : 330.f;
			    Cam(B + F * Far + R * Far * .75f +
				        FVector(0, 0,
				                v == 4   ? 150
				                : v == 5 ? 130
				                         : 175),
				    B - F * (v == 0 ? 0.f : 70.f) + FVector(0, 0, v == 4 ? 105 : 12), 52);
		    });
	}
	for (int32 v = 0; v < 2; ++v) // following from tree to tree: what it does behind you, and what you might catch of it
		Add(
		    v ? TEXT("38_follow_seen") : TEXT("38_follow"), 13.f, false,
		    [this, Game, v]
		    {
			    Game(EBWPhase::ToMast);
			    const FVector A = W->TrailPoint(432), B = W->TrailPoint(438);
			    P->SetActorLocation(W->Ground(A, 92));
			    C->SetControlRotation((B - A).Rotation());
			    if (v) ABWSky::Get(this)->Set(.22f);
			    GM->SendStalker(false);
		    },
		    [this, v](float)
		    {
			    for (TActorIterator<ABWCryptid> It(GetWorld()); It; ++It)
			    {
				    const FVector X = It->GetActorLocation(), D = (P->GetActorLocation() - X).GetSafeNormal2D();
				    if (v)
					    Cam(P->EyeLocation(), X + FVector(0, 0, 140), 40);
				    else
					    Cam(X + D * 520.f + FVector(-D.Y, D.X, 0) * 150.f + FVector(0, 0, 170), X + FVector(0, 0, 135), 52);
			    }
		    });
	Add(
	    TEXT("35_spray"), 1.3f, true,
	    [this, Game]
	    {
		    Game(EBWPhase::ToMast);
		    P->Select(EBWTool::Spray);
	    },
	    [this](float)
	    {
		    if (Clock > .6f) P->In.bFire = true;
	    });
	Add(TEXT("40_cabin_outside"), 3.f, false,
	    [this, Game]
	    {
		    Game(EBWPhase::ToCabin);
		    Cam(W->Ground(W->In(TEXT("cabin"), FVector(1250, 520, 0)), 170), W->In(TEXT("cabin"), FVector(100, 0, 190)), 62);
	    });
	Add(
	    TEXT("41_cabin_inside"), 3.f, true,
	    [this, Game]
	    {
		    Game(EBWPhase::Cabin);
		    P->SetActorLocation(W->In(TEXT("cabin"), FVector(70, 50, 115)));
	    },
	    [this](float) { C->SetControlRotation((W->In(TEXT("cabin"), FVector(-110, -170, 92)) - P->EyeLocation()).Rotation()); });
	Add(TEXT("42_mast"), 3.f, false,
	    [this, Game]
	    {
		    Game(EBWPhase::WalkBack);
		    Cam(W->Ground(W->In(TEXT("mast"), FVector(1150, 420, 0)), 165), W->In(TEXT("mast"), FVector(60, 60, 330)), 70);
	    });
	Add(TEXT("43_generator"), 2.f, false,
	    [this]
	    {
		    Cam(W->Ground(W->In(TEXT("mast"), FVector(480, 60, 0)), 160),
			    W->Ground(W->In(TEXT("mast"), FVector(290, 110, 0)), 85), 58);
	    });
	Add(TEXT("44_gate_siege"), 9.f, true,
	    [this, Game]
	    {
		    Game(EBWPhase::Ambush);
		    const FVector G = W->PlaceAt(TEXT("gate")), F = FRotator(0, W->PlaceYaw(TEXT("gate")), 0).Vector();
		    P->SetActorLocation(W->Ground(G + F * 300, 92));
		    C->SetControlRotation(F.Rotation());
		    P->Select(EBWTool::Flare);
	    });
	// the owner of the gate: at the edge of the trees, face to face, watched, and coming
	for (int32 v = 0; v < 6; ++v)
	{
		static const TCHAR* GN[] = {TEXT("44_wendigo_far"), TEXT("44_wendigo_torch"), TEXT("44_wendigo_face"),
		                            TEXT("44_wendigo_day"), TEXT("44_wendigo_run"),   TEXT("44_wendigo_gore")};
		Add(
		    GN[v],
		    v == 1   ? 6.f
			: v == 4 ? 1.9f
			         : 2.4f,
		    v < 2,
		    [this, Game, v]
		    {
			    Game(v < 2 ? EBWPhase::Ambush : EBWPhase::ToMast);
			    const FVector G = W->PlaceAt(TEXT("gate")), F = FRotator(0, W->PlaceYaw(TEXT("gate")), 0).Vector();
			    const FVector A = v < 2 ? G + F * 300 : W->TrailPoint(416);
			    const FVector B = v == 0   ? W->Resolve(A + F * 1500, 70)
				                  : v == 1 ? A + F * 520
				                           : W->TrailPoint(v == 4 ? 432.f : 421.f);
			    P->SetActorLocation(W->Ground(A, 92));
			    C->SetControlRotation((B - A).Rotation());
			    if (v == 3) ABWSky::Get(this)->Set(.12f);
			    if (ABWCryptid* X = GM->Spawn(EBWKind::Wendigo, 300))
			    {
				    X->SetActorLocationAndRotation(W->Ground(B), FRotator(0, (A - B).Rotation().Yaw, 0));
				    X->bStatue = v == 0 || v == 2 || v == 3;
				    if (v == 1) X->Cooldown0();
				    if (v == 4) X->Mood = EBWMood::Charge;
				    if (v == 5) X->Hold(EBWMood::Windup, 0.f);
			    }
		    },
		    [this, v](float)
		    {
			    for (TActorIterator<ABWCryptid> It(GetWorld()); It; ++It)
			    {
				    if (It->Kind != EBWKind::Wendigo) continue;
				    const FVector H = It->HeadAt(), D = (P->GetActorLocation() - It->GetActorLocation()).GetSafeNormal2D(),
				                  R(-D.Y, D.X, 0);
				    if (v < 2)
					    C->SetControlRotation((H - FVector(0, 0, 45) - P->EyeLocation()).Rotation());
				    else if (v == 2)
					    Cam(H + D * 165 + R * 60 - FVector(0, 0, 12), H + FVector(0, 0, 12), 48);
				    else if (v == 3)
					    Cam(It->GetActorLocation() + D * 520 + R * 190 + FVector(0, 0, 150),
						    It->GetActorLocation() + FVector(0, 0, 150), 40);
				    else
					    Cam(It->GetActorLocation() + D * 420 + R * 330 + FVector(0, 0, 130),
						    It->GetActorLocation() + FVector(0, 0, 125), 55);
				    if (v == 5) It->Hold(EBWMood::Windup, .3f);
			    }
		    });
	}
	Add(
	    TEXT("45_escape"), 9.5f, true,
	    [this, Game]
	    {
		    Game(EBWPhase::Escape);
		    const FVector G = W->PlaceAt(TEXT("gate")), F = FRotator(0, W->PlaceYaw(TEXT("gate")), 0).Vector();
		    P->SetActorLocation(W->Ground(G + F * 600, 92));
		    C->SetControlRotation((-F).Rotation());
	    },
	    [this](float) { C->SetControlRotation((W->TruckAt() + FVector(0, 0, 110) - P->EyeLocation()).Rotation()); });
	// the hands after each shot: the kick, and then the pump or the bolt
	for (int32 v = 0; v < 9; ++v)
	{
		static const TCHAR* WN[] = {TEXT("36w_revolver_a"), TEXT("36w_revolver_b"), TEXT("36w_shotgun_a"),
		                            TEXT("36w_shotgun_b"),  TEXT("36w_shotgun_c"),  TEXT("36w_rifle_a"),
		                            TEXT("36w_rifle_b"),    TEXT("36w_rifle_c"),    TEXT("36w_rifle_d")};
		static const float WT[] = {.07f, .22f, .07f, .47f, .62f, .07f, .42f, .63f, .92f};
		Add(
		    WN[v], 1.2f + WT[v], true,
		    [this, Game, v]
		    {
			    Game(EBWPhase::WalkBack);
			    const FVector A = W->TrailPoint(616), B = W->TrailPoint(626);
			    P->SetActorLocation(W->Ground(A, 92));
			    C->SetControlRotation((B - A).GetSafeNormal2D().Rotation());
			    ABWSky::Get(this)->Set(.25f);
			    P->Select((EBWTool)((int32)EBWTool::Revolver + (v < 2 ? 0 : v < 5 ? 1 : 2)));
			    ShotFired = false;
		    },
		    [this](float)
		    {
			    if (Clock > 1.2f && !ShotFired) P->In.bFirePressed = ShotFired = true;
		    });
	}
	// the driver: at the wheel, getting out, standing there, and then not
	for (int32 v = 0; v < 7; ++v)
	{
		static const TCHAR* DN[] = {TEXT("48_drive_in"), TEXT("48_drive_side"), TEXT("48_step_out"), TEXT("48_stands"),
		                            TEXT("48_face"),     TEXT("48_gone"),       TEXT("48_hat")};
		static const float DT[] = {3.4f, 6.2f, 9.6f, 11.6f, 11.8f, 13.6f, 15.0f};
		Add(
		    DN[v], DT[v], v == 3 || v == 5,
		    [this, Game]
		    {
			    Game(EBWPhase::Escape);
			    const FVector G = W->PlaceAt(TEXT("gate")), F = FRotator(0, W->PlaceYaw(TEXT("gate")), 0).Vector();
			    P->SetActorLocation(W->Ground(G + F * 420, 92));
			    C->SetControlRotation((-F).Rotation());
		    },
		    [this, v](float)
		    {
			    const FTransform T(FRotator(0, W->PlaceYaw(TEXT("gate")), 0), W->TruckRoot()->GetComponentLocation());
			    auto At = [&](float X, float Y, float Z) { return T.TransformPosition(FVector(X, Y, Z)); };
			    switch (v)
			    {
			    case 0: Cam(At(620, -90, 160), At(20, -20, 120), 42); break;
			    case 1: Cam(At(150, -330, 150), At(15, -40, 128), 38); break;
			    case 2: Cam(At(260, -330, 150), At(20, -90, 110), 46); break;
			    case 3: C->SetControlRotation((At(0, -110, 130) - P->EyeLocation()).Rotation()); break;
			    case 4: Cam(At(110, -200, 165), At(-8, -122, 160), 30); break;
			    case 5: C->SetControlRotation((At(0, -110, 90) - P->EyeLocation()).Rotation()); break;
			    default: Cam(At(150, -260, 90), At(0, -118, 8), 40); break;
			    }
		    });
	}
	// the wind, a third of a second apart, and the grass from kneeling height
	for (int32 v = 0; v < 8; ++v)
		Add(FString::Printf(TEXT("52_wind_%d"), v),
		    v == 0   ? 4.f
		    : v == 5 ? 3.f
		             : .34f,
		    false,
		    [this, Game, v]
		    {
			    if (v == 0) Game(EBWPhase::Field);
			    const FVector M = W->PlaceAt(TEXT("field"));
			    if (v == 0) Cam(W->Ground(M + FVector(700, 500, 0), 120), W->Ground(M + FVector(-300, -200, 0), 20), 60);
			    if (v == 5) Cam(W->Ground(M + FVector(500, 300, 0), 34), W->Ground(M + FVector(300, 160, 0), 26), 50);
		    });
	// the guns and the new furniture, close enough to judge
	for (int32 v = 0; v < 10; ++v)
	{
		static const TCHAR* VN[] = {TEXT("53_cabin_table"), TEXT("53_cabin_stove"), TEXT("53_cabin_shelf"), TEXT("53_cabin_bed"),
		                            TEXT("53_cabin_door"),  TEXT("53_hide_bench"),  TEXT("53_generator"),   TEXT("53_gate_crate"),
		                            TEXT("53_picnic"),      TEXT("53_camp_fire")};
		Add(VN[v], v == 0 || v > 4 ? 3.f : 1.6f, false,
		    [this, Game, v]
		    {
			    if (v == 0 || v == 6) Game(v ? EBWPhase::Return : EBWPhase::ToTape);
			    if (v > 6) ABWSky::Get(this)->Set(.08f);
			    auto At = [&](const TCHAR* K, float X, float Y, float Z) { return W->In(K, FVector(X, Y, Z)); };
			    const TCHAR* Cn = TEXT("cabin");
			    if (v < 5) P->SetActorLocation(At(Cn, 40, 20, 105));
			    if (v == 0) Cam(At(Cn, -10, -60, 160), At(Cn, -120, -180, 95), 62);
			    if (v == 1) Cam(At(Cn, -120, -20, 150), At(Cn, -250, -165, 75), 58);
			    if (v == 2) Cam(At(Cn, 90, 30, 160), At(Cn, 175, 210, 105), 62);
			    if (v == 3) Cam(At(Cn, -60, -20, 160), At(Cn, -262, 90, 60), 62);
			    if (v == 4) Cam(At(Cn, 470, 30, 160), At(Cn, 340, -190, 60), 66);
			    if (v == 5)
			    {
				    P->SetActorLocation(At(TEXT("hide"), -40, 40, 95));
				    Cam(At(TEXT("hide"), -70, 60, 150), At(TEXT("hide"), 60, 0, 50), 78);
			    }
			    auto Gr = [&](const TCHAR* K, float X, float Y, float Z) { return W->Ground(W->In(K, FVector(X, Y, 0)), Z); };
			    if (v == 6) Cam(Gr(TEXT("mast"), 130, 20, 150), Gr(TEXT("mast"), 236, 140, 45), 58);
			    if (v == 7) Cam(Gr(TEXT("gate"), 560, 130, 150), Gr(TEXT("gate"), 290, 290, 25), 52);
			    if (v == 8) Cam(Gr(TEXT("start"), 560, -160, 160), Gr(TEXT("start"), 230, -380, 50), 58);
			    if (v == 9) Cam(Gr(TEXT("camp"), 230, 20, 120), Gr(TEXT("camp"), 90, 80, 15), 58);
		    });
	}
	// Hale: the camp by day and by torch, his pages, the boat, the last tape, the speakers, and the morning after
	for (int32 v = 0; v < 3; ++v)
	{
		static const TCHAR* HN[] = {TEXT("46_camp_day"), TEXT("46_camp_torch"), TEXT("46_camp_close")};
		Add(
		    HN[v], 3.f, v == 1,
		    [this, Game, v]
		    {
			    Game(EBWPhase::Camp);
			    if (v != 1) ABWSky::Get(this)->Set(.08f);
			    P->SetActorLocation(W->Ground(W->In(TEXT("camp"), FVector(430, 60, 0)), 92));
		    },
		    [this, v](float)
		    {
			    const FVector T = W->Ground(W->In(TEXT("camp"), FVector(-20, 0, 0)), 45);
			    if (v == 0) Cam(W->Ground(W->In(TEXT("camp"), FVector(470, 200, 0)), 160), T, 58);
			    if (v == 1) C->SetControlRotation((T - P->EyeLocation()).Rotation());
			    if (v == 2)
				    Cam(W->Ground(W->In(TEXT("camp"), FVector(210, -30, 0)), 95),
					    W->Ground(W->In(TEXT("camp"), FVector(35, 35, 0)), 18), 46);
		    });
	}
	Add(TEXT("46_page"), 1.2f, true,
	    [this, Game]
	    {
		    Game(EBWPhase::Camp);
		    P->SetActorLocation(W->Ground(W->In(TEXT("camp"), FVector(200, 60, 0)), 92));
		    C->SetControlRotation((W->Ground(W->In(TEXT("camp"), FVector(30, 30, 0))) - P->EyeLocation()).Rotation());
		    GM->OpenNote(3);
	    });
	for (int32 v = 0; v < 2; ++v)
		Add(
		    v ? TEXT("47_boat_torch") : TEXT("47_boat_day"), 3.f, v == 1,
		    [this, Game, v]
		    {
			    Game(EBWPhase::ToPond);
			    if (!v) ABWSky::Get(this)->Set(.08f);
			    const FVector B = W->PlaceAt(TEXT("boat")), D = (W->TrailPoint(258) - B).GetSafeNormal2D();
			    P->SetActorLocation(W->Ground(B + D * 330.f, 92));
		    },
		    [this, v](float)
		    {
			    const FVector B = W->InBoat(FVector(0, -28, 30)), D = (W->TrailPoint(258) - B).GetSafeNormal2D(), R(-D.Y, D.X, 0);
			    if (v)
				    C->SetControlRotation((B - P->EyeLocation()).Rotation());
			    else
				    Cam(W->Ground(B + D * 390.f + R * 170.f, 165), B, 56);
		    });
	Add(
	    TEXT("47_last_tape"), 2.5f, true,
	    [this, Game]
	    {
		    Game(EBWPhase::ToTape);
		    P->SetActorLocation(W->In(TEXT("cabin"), FVector(-150, 60, 115)));
	    },
	    [this](float) { C->SetControlRotation((W->In(TEXT("cabin"), FVector(-262, 162, 75)) - P->EyeLocation()).Rotation()); });
	Add(TEXT("48_speakers"), 2.5f, false,
	    [this, Game]
	    {
		    Game(EBWPhase::Siege);
		    ABWSky::Get(this)->Set(.12f);
		    Cam(W->Ground(W->In(TEXT("mast"), FVector(560, -190, 0)), 165),
			    W->Ground(W->In(TEXT("mast"), FVector(340, -80, 0)), 112), 42);
	    });
	Add(TEXT("48_broadcast"), 16.f, true,
	    [this, Game]
	    {
		    Game(EBWPhase::Siege);
		    P->SetActorLocation(W->Ground(W->In(TEXT("mast"), FVector(760, -60, 0)), 92));
		    C->SetControlRotation((W->PlaceAt(TEXT("mast")) + FVector(0, 0, 330) - P->EyeLocation()).Rotation());
	    });
	Add(TEXT("49_daybreak"), 8.f, true,
	    [this, Game]
	    {
		    Game(EBWPhase::Daybreak);
		    P->SetActorLocation(W->Ground(W->TrailPoint(560), 92));
		    C->SetControlRotation((W->TrailPoint(572) - W->TrailPoint(560)).Rotation());
	    });
	Add(TEXT("49_dawn_mast"), 5.f, false,
	    [this, Game]
	    {
		    Game(EBWPhase::Daybreak);
		    Cam(W->Ground(W->In(TEXT("mast"), FVector(1250, 420, 0)), 165), W->PlaceAt(TEXT("mast")) + FVector(0, 0, 520), 62);
	    });
	for (int32 i = 0; i < (int32)EBWItem::Deck; ++i)
	{
		if (i > 7 && i < 12) continue; // places, not things to carry
		Add(FString::Printf(TEXT("50_item_%d"), i), 1.4f, false,
		    [this, Game, i]
		    {
			    if (i == 0)
			    {
				    Game(EBWPhase::FirstLight);
				    ABWSky::Get(this)->Set(0.f);
				    P->SetActorLocation(W->TrailPoint(300));
				    for (TActorIterator<ABWPickup> It(GetWorld()); It; ++It)
					    if ((int32)It->Item > 7 && (int32)It->Item < 12) It->SetActorHiddenInGame(true);
			    }
			    for (TActorIterator<ABWPickup> It(GetWorld()); It; ++It)
				    if ((int32)It->Item == i)
				    {
					    const FVector A = It->Aim();
					    const FVector D = W->InSafeRoom(A) ? FVector(.6f, .3f, .55f) : FVector(.6f, .4f, .5f);
					    const FVector R =
					        W->InSafeRoom(A)
						        ? FRotator(0,
						                   W->PlaceYaw(FVector::Dist2D(A, W->PlaceAt(TEXT("hide"))) < 500 ? TEXT("hide")
						                                                                                  : TEXT("cabin")),
						                   0)
						              .RotateVector(D)
						        : D;
					    Cam(A + R * 75.f, A, i == 13 || i == 14 ? 74 : 34);
					    APointLight* Lamp =
					        GetWorld()->SpawnActor<APointLight>(A + R * 95.f + FVector(0, 0, 40), FRotator::ZeroRotator);
					    Lamp->PointLightComponent->SetMobility(EComponentMobility::Movable);
					    Lamp->PointLightComponent->SetIntensity(2600.f);
					    Lamp->SetLifeSpan(1.6f);
					    return;
				    }
		    });
	}
	// the same still view several frames running: anything that jumps between them is flicker
	for (int32 v = 0; v < 3; ++v)
		for (int32 f = 0; f < 4; ++f)
			Add(
			    FString::Printf(TEXT("55_still_%d_%d"), v, f), f ? .02f : 4.f, false,
			    [this, Game, v, f]
			    {
				    if (f) return;
				    Game(v == 0 ? EBWPhase::FirstLight : EBWPhase::ToCabin);
				    const float M = v == 0 ? 60.f : v == 1 ? 240.f : 392.f;
				    P->SetActorLocation(W->TrailPoint(M + 60.f));
				    Still = M;
				    Cam(W->TrailPoint(M) + FVector(0, 0, 165), W->TrailPoint(M + 10.f) + FVector(0, 0, 140), 74);
			    },
			    [this](float)
			    { Cam(W->TrailPoint(Still) + FVector(0, 0, 165), W->TrailPoint(Still + 10.f) + FVector(0, 0, 140), 74); });
	Add(TEXT("60_pause"), 1.2f, true,
	    [this, Game]
	    {
		    Game(EBWPhase::ToCabin);
		    C->Open(EBWPage::Pause);
	    });
	Add(TEXT("61_confirm"), .8f, true,
	    [this]
	    {
		    C->Menu ? (void)0 : (void)0;
		    C->Ask(TEXT("Leave this walk? You can continue from your last save."), TEXT("Main menu"), [] {});
	    });
	Add(TEXT("62_end_lost"), 4.4f, true,
	    [this, Game]
	    {
		    Game(EBWPhase::ToMast);
		    P->Hurt(500, P->GetActorLocation() + FVector(100, 0, 0), EBWKind::Sasquatch);
	    });
	Add(TEXT("63_end_won"), 3.4f, true,
	    [this, Game]
	    {
		    Game(EBWPhase::Escape);
		    GM->Run.BirdPoints = 3120;
		    GM->Run.CryptidPoints = 2400;
		    GM->Run.DrivenOff = 11;
		    GM->Run.Cryptids = {TEXT("Pale Crawler"), TEXT("Sasquatch")};
		    GM->Run.Seconds = 1762;
		    ABWPickup* K = GetWorld()->SpawnActor<ABWPickup>();
		    K->Setup(EBWItem::Truck, 999);
		    GM->UseItem(K);
	    });
	Add(TEXT("64_notes_after"), 1.5f, true,
	    [this]
	    {
		    GM->ToMenu();
		    C->Open(EBWPage::Notes);
	    });
}

void ABWBot::Shots(float Dt)
{
	if (List.IsEmpty())
	{
		BuildShots();
		FBWStore::Settings().FrameCap = 1;
		FParse::Value(FCommandLine::Get(), TEXT("BWQuality="), FBWStore::Settings().Quality);
		FBWStore::Apply(GetWorld());
	}
	FString Only;
	const bool bOnly = FParse::Value(FCommandLine::Get(), TEXT("BWOnly="), Only);
	TArray<FString> Parts;
	Only.ParseIntoArray(Parts, TEXT("+"));
	auto Wanted = [&](const FString& N) { return Parts.ContainsByPredicate([&](const FString& Q) { return N.Contains(Q); }); };
	const float R = FApp::GetDeltaTime();
	Clock += R;
	if (At >= 0 && At < List.Num() && List[At].Each && !bTaken) List[At].Each(R);
	if (At >= 0 && At < List.Num())
	{
		if (!bTaken && Clock > List[At].Wait)
		{
			bTaken = true;
			Clock = 0;
			Snap(List[At].Name, List[At].bUI);
			return;
		}
		if (!bTaken || Clock < .25f) return;
	}
	do ++At;
	while (At < List.Num() && bOnly && !Wanted(List[At].Name));
	Clock = 0;
	bTaken = false;
	if (At >= List.Num())
	{
		FFileHelper::SaveStringToFile(TEXT("DONE"), *(OutDir / TEXT("shots_done.txt")));
		FBWStore::WipeTests();
		FPlatformMisc::RequestExit(false);
		return;
	}
	if (Rig && C->GetViewTarget() == Rig && P) C->SetViewTarget(P);
	if (P) { P->In = FBWInput(); }
	List[At].Set();
}

void ABWBot::Perf(float Dt)
{
	const float R = FApp::GetDeltaTime();
	Clock += R;
	if (At < 0)
	{
		At = 0;
		Clock = 0;
		C->Open(EBWPage::None);
		GM->Difficulty = 2;
		GM->SkipTo(EBWPhase::Ambush);
		FBWStore::Settings().FrameCap = 0;
		int32 Q = 2;
		FParse::Value(FCommandLine::Get(), TEXT("BWQuality="), Q);
		FBWStore::Settings().Quality = Q;
		FBWStore::Apply(GetWorld());
		return;
	}
	if (P && At == 1)
	{
		C->SetControlRotation(FRotator(-2, Clock * 24.f, 0));
		if (Clock < 1.f) P->SetActorLocation(W->Ground(W->PlaceAt(TEXT("field")), 92));
	}
	else if (P)
	{
		P->Carry.Health = 100.f;
		P->Carry.Flares = 9;
		P->Carry.Battery = 100;
		const FVector G = W->PlaceAt(TEXT("gate"));
		C->SetControlRotation(FRotator(-2, W->PlaceYaw(TEXT("gate")) + 60.f * FMath::Sin(Clock * .5f), 0));
		if (Clock < 1.f) P->SetActorLocation(W->Ground(G + FRotator(0, W->PlaceYaw(TEXT("gate")), 0).Vector() * 500, 92));
		P->Select(EBWTool::Flare);
		if (FMath::Fmod(Clock, 2.2f) < R) P->In.bFirePressed = true;
		if (P->Carry.Loaded == 0) P->In.bReload = true;
	}
	if (Clock > 8.f) Frames.Add(R * 1000.f);
	const bool bMeadow = At == 1;
	if (Clock > 38.f)
	{
		Frames.Sort();
		float S = 0;
		for (float F : Frames) S += F;
		const int32 N = Frames.Num();
		const FIntPoint V =
		    C->GetWorld()->GetGameViewport() ? C->GetWorld()->GetGameViewport()->Viewport->GetSizeXY() : FIntPoint(0, 0);
		FFileHelper::SaveStringToFile(
		    FString::Printf(TEXT("%s quality %d  %dx%d  average %.1f fps  slowest 1%% %.1f fps  worst frame %.1f ms  cryptids %d "
			                     " frames %d\n"),
			                bMeadow ? TEXT("field") : TEXT("fight"), FBWStore::Settings().Quality, V.X, V.Y, 1000.f * N / S,
			                1000.f / Frames[FMath::Min(N - 1, N * 99 / 100)], Frames.Last(), GM->ActiveCount(), N),
		    *(OutDir / FString::Printf(TEXT("perf_%d.txt"), FBWStore::Settings().Quality)),
		    FFileHelper::EEncodingOptions::AutoDetect, &IFileManager::Get(), bMeadow ? FILEWRITE_Append : FILEWRITE_None);
		if (!bMeadow) // and once more in the field, with every bird in the valley about
		{
			At = 1;
			Clock = 0.f;
			Frames.Reset();
			GM->SkipTo(EBWPhase::Field);
			return;
		}
		FBWStore::WipeTests();
		FPlatformMisc::RequestExit(false);
	}
}
