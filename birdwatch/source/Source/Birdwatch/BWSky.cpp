#include "BWSky.h"
#include "BWSave.h"
#include "Components/DirectionalLightComponent.h"
#include "Components/SkyLightComponent.h"
#include "Components/SkyAtmosphereComponent.h"
#include "Components/ExponentialHeightFogComponent.h"
#include "Components/VolumetricCloudComponent.h"
#include "Components/PostProcessComponent.h"
#include "EngineUtils.h"

ABWSky* ABWSky::Get(const UObject* O)
{
	UWorld* W = O ? O->GetWorld() : nullptr;
	if (!W) return nullptr;
	for (TActorIterator<ABWSky> It(W); It; ++It) return *It;
	return nullptr;
}

ABWSky::ABWSky()
{
	PrimaryActorTick.bCanEverTick = true;
	PrimaryActorTick.bTickEvenWhenPaused = true;
	RootComponent = CreateDefaultSubobject<USceneComponent>(TEXT("Root"));
	Sun = CreateDefaultSubobject<UDirectionalLightComponent>(TEXT("Sun"));
	Sun->SetupAttachment(RootComponent);
	Sun->SetMobility(EComponentMobility::Movable);
	Sun->bAtmosphereSunLight = true;
	Sun->LightSourceAngle = .55f;
	Sun->bCastCloudShadows = false;
	Sun->VolumetricScatteringIntensity = 1.6f;
	Sun->ContactShadowLength = .02f;
	Sky = CreateDefaultSubobject<USkyLightComponent>(TEXT("SkyLight"));
	Sky->SetupAttachment(RootComponent);
	Sky->SetMobility(EComponentMobility::Movable);
	Sky->bRealTimeCapture = true;
	Air = CreateDefaultSubobject<USkyAtmosphereComponent>(TEXT("Air"));
	Air->SetupAttachment(RootComponent);
	Fog = CreateDefaultSubobject<UExponentialHeightFogComponent>(TEXT("Fog"));
	Fog->SetupAttachment(RootComponent);
	Fog->SetRelativeLocation(FVector(0, 0, -300));
	Fog->bEnableVolumetricFog = true;
	Fog->VolumetricFogDistance = 7000.f;
	Fog->VolumetricFogScatteringDistribution = .45f;
	Cloud = CreateDefaultSubobject<UVolumetricCloudComponent>(TEXT("Cloud"));
	Cloud->SetupAttachment(RootComponent);
	Post = CreateDefaultSubobject<UPostProcessComponent>(TEXT("Post"));
	Post->SetupAttachment(RootComponent);
	Post->bUnbound = true;
}

void ABWSky::Set(float N)
{
	Value = Goal = N;
	Push();
}

void ABWSky::Tick(float Dt)
{
	Super::Tick(Dt);
	Value = FMath::FInterpConstantTo(Value, Goal, Dt, Rate);
	Push();
}

static float Key(float t, std::initializer_list<FVector2f> K)
{
	const FVector2f* A = K.begin();
	if (t <= A->X) return A->Y;
	for (const FVector2f* B = A + 1; B != K.end(); A = B++)
		if (t <= B->X) return FMath::Lerp(A->Y, B->Y, (t - A->X) / (B->X - A->X));
	return A->Y;
}

void ABWSky::Push()
{
	const float t = Value;
	// The sun sinks to the horizon by 0.6; from 0.62 the same lamp is the moon, on the other side of the sky. It is at zero when
	// it swaps.
	const bool bMoon = t > .62f;
	const float Pitch = bMoon ? -36.f : Key(t, {{0.f, -46.f}, {.35f, -17.f}, {.62f, -1.5f}}),
	            Yaw = bMoon ? 205.f : Key(t, {{0.f, 128.f}, {.62f, 98.f}});
	Sun->SetWorldRotation(FRotator(Pitch, Yaw, 0));
	const float Gloom = Storm * (1.f - FMath::SmoothStep(.3f, .62f, t)); // cloud only darkens what the day would have lit
	Sun->SetIntensity(bMoon ? Key(t, {{.62f, 0.f}, {.85f, .10f}, {1.f, .13f}})
	                        : Key(t, {{0.f, 9.f}, {.35f, 6.5f}, {.55f, 2.4f}, {.62f, 0.f}}) * FMath::Lerp(1.f, .055f, Gloom));
	// the sun is gone, but the cloud still glows a little of its own
	Sun->SetLightColor(bMoon ? FLinearColor(.58f, .74f, 1.f)
	                         : FMath::Lerp(FLinearColor(1.f, .93f, .80f), FLinearColor(1.f, .62f, .34f),
	                                       FMath::Clamp(t / .5f, 0.f, 1.f) * (1.f - Gloom)));
	if (Gloom > 0.f) Sun->SetLightColor(FMath::Lerp(Sun->GetLightColor(), FLinearColor(.72f, .82f, 1.f), Gloom));
	Sky->SetIntensity(Key(t, {{0.f, 3.4f}, {.35f, 2.0f}, {.6f, 1.3f}, {.8f, 2.0f}, {1.f, 2.4f}}) * FMath::Lerp(1.f, 1.5f, Gloom) +
	                  Flash * 2.5f);
	Air->SetSkyLuminanceFactor(
	    FLinearColor(FMath::Lerp(1.f, 4.4f, Gloom), FMath::Lerp(1.f, 4.6f, Gloom), FMath::Lerp(1.f, 4.8f, Gloom)));
	Fog->SetFogDensity(Key(t, {{0.f, .010f}, {.45f, .030f}, {.8f, .042f}, {1.f, .036f}}) + .030f * Gloom);
	Fog->SetFogHeightFalloff(Key(t, {{0.f, .12f}, {.6f, .07f}, {1.f, .06f}}));
	Fog->SetVolumetricFogExtinctionScale(Key(t, {{0.f, .8f}, {.6f, 1.2f}, {1.f, 1.f}}));
	Fog->SetFogInscatteringColor(
	    FMath::Lerp(FLinearColor(.20f, .24f, .28f), FLinearColor(.0016f, .0022f, .0032f), FMath::SmoothStep(.35f, .8f, t)) *
	    (1.f - .45f * Gloom));
	FPostProcessSettings& P = Post->Settings;
	const UBWSettings& S = FBWStore::Settings();
#define BWSET(Name, V)                                                                                                           \
	P.bOverride_##Name = true;                                                                                                   \
	P.Name = V
	BWSET(AutoExposureMethod, AEM_Histogram);
	BWSET(AutoExposureMinBrightness, Key(t, {{0.f, .2f}, {.5f, -1.2f}, {.75f, -3.6f}, {1.f, -4.0f}}));
	BWSET(AutoExposureMaxBrightness, Key(t, {{0.f, 3.2f}, {.5f, 1.6f}, {.75f, -1.0f}, {1.f, -1.4f}}));
	BWSET(AutoExposureBias, Key(t, {{0.f, .85f}, {.35f, .85f}, {.6f, .85f}, {1.f, -.12f}}) + (S.Brightness - .5f) * 2.4f -
	                            (S.Quality == 0 ? FMath::Lerp(1.0f, .75f, t) : 0.f) - .05f * Gloom);
	BWSET(AutoExposureSpeedUp, Flash > .02f ? .4f : 3.5f); // lightning is over before the eye can adapt
	BWSET(AutoExposureSpeedDown, 1.4f);
	BWSET(LocalExposureHighlightContrastScale, FMath::Lerp(.70f, .82f, t));
	BWSET(LocalExposureShadowContrastScale, FMath::Lerp(.72f, .80f, t));
	BWSET(BloomIntensity, .55f);
	BWSET(VignetteIntensity, .34f + .30f * Dread + .45f * Hurt);
	BWSET(SceneFringeIntensity, .12f + 1.2f * Hurt + .5f * Dread);
	BWSET(FilmGrainIntensity, Key(t, {{0.f, .06f}, {1.f, .20f}}) + .12f * Dread);
	BWSET(MotionBlurAmount, 0.f); // it smeared the grass whenever you turned your head
	BWSET(MotionBlurMax, 2.5f);
	const float Sat = FMath::Lerp(1.02f, .82f, t) * (1.f - .45f * Hurt) * (1.f - .35f * Gloom);
	BWSET(ColorSaturation, FVector4(Sat, Sat, Sat, 1.f));
	const float R = 1.f + .28f * Hurt;
	BWSET(ColorGain, FVector4(R * FMath::Lerp(1.02f, .97f, t), FMath::Lerp(1.f, 1.f, t), FMath::Lerp(.97f, 1.05f, t), 1.f));
	BWSET(ColorContrast, FVector4(1.f, 1.f, 1.f, 1.f));
	BWSET(LumenFinalGatherQuality, S.Quality >= 3 ? 1.25f : S.Quality == 2 ? .75f : .5f);
	BWSET(LumenSceneLightingUpdateSpeed, 1.f);
	// long lens: the background melts, as it does with a real one
	BWSET(DepthOfFieldFstop, bDeep ? 22.f : FMath::Lerp(22.f, 5.6f, Lens));
	BWSET(DepthOfFieldFocalDistance, Lens > .02f && FocusCm > 0 ? FocusCm : 0.f);
	BWSET(DepthOfFieldSensorWidth, 36.f);
#undef BWSET
}
