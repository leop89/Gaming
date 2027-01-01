// Automatic checks, run by Test.bat before every new version: tuning, scoring, saving, items, world, creatures.
#include "CoreMinimal.h"
#include "Misc/AutomationTest.h"
#include "BWGuns.h"
#include "BWBird.h"
#include "BWTuning.h"
#include "BWScore.h"
#include "BWSave.h"
#include "BWKeys.h"
#include "BWItems.h"
#include "BWTypes.h"
#include "BWNotes.h"
#include "Misc/FileHelper.h"
#include "Misc/Paths.h"
#include "Serialization/JsonSerializer.h"
#include "Engine/StaticMesh.h"
#include "Engine/SkeletalMesh.h"
#include "Sound/SoundWave.h"

#if WITH_DEV_AUTOMATION_TESTS
#define BWTEST(Class, Name)                                                                                                      \
	IMPLEMENT_SIMPLE_AUTOMATION_TEST(Class, Name, EAutomationTestFlags::EditorContext | EAutomationTestFlags::EngineFilter)

BWTEST(FBWTuningTest, "Birdwatch.Tuning")

bool FBWTuningTest::RunTest(const FString&)
{
	BWT::Load();
	TestTrue(TEXT("tuning loads"), BWT::Count() > 80);
	for (const TCHAR* K : {TEXT("Crawler"), TEXT("Nightcrawler"), TEXT("Mothman"), TEXT("Sasquatch"), TEXT("Wendigo")})
	{
		for (const TCHAR* N : {TEXT("Nerve"), TEXT("Walk"), TEXT("Run"), TEXT("Damage"), TEXT("Range"), TEXT("Cooldown"),
		                       TEXT("Radius"), TEXT("StunSeconds"), TEXT("Points"), TEXT("Windup")})
			TestTrue(FString::Printf(TEXT("%s.%s exists"), K, N), BWT::Has(*FString::Printf(TEXT("%s.%s"), K, N)));
		const FString D = FString(K) + TEXT(".Damage"), H = FString(K) + TEXT(".Nerve");
		TestTrue(FString(K) + TEXT(" gets harder"),
		         BWT::D(*D, 0) < BWT::D(*D, 1) && BWT::D(*D, 1) < BWT::D(*D, 2) && BWT::D(*H, 0) < BWT::D(*H, 2));
		TestTrue(FString(K) + TEXT(" cannot kill in one easy blow"), BWT::D(*D, 0) < 30.f);
	}
	return true;
}
BWTEST(FBWPhotoTest, "Birdwatch.PhotoScoring")

bool FBWPhotoTest::RunTest(const FString&)
{
	TestEqual(TEXT("tiny subject scores nothing"), BWScore::Quality(.02f, 0, .045f, .3f), 0.f);
	TestEqual(TEXT("off the edge scores nothing"), BWScore::Quality(.3f, 1.2f, .045f, .3f), 0.f);
	const float Good = BWScore::Quality(.3f, 0, .045f, .3f);
	TestTrue(TEXT("large and centred is best"), Good > .99f);
	TestTrue(TEXT("centred beats edge"), Good > BWScore::Quality(.3f, .8f, .045f, .3f));
	TestTrue(TEXT("bigger beats smaller"), Good > BWScore::Quality(.1f, 0, .045f, .3f));
	TestTrue(TEXT("cropped is worse"), BWScore::Quality(1.4f, 0, .045f, .3f) < Good);
	TestEqual(TEXT("perfect is five stars"), BWScore::Stars(1.f), 5);
	TestEqual(TEXT("barely is one star"), BWScore::Stars(.25f), 1);
	TestEqual(TEXT("miss is no stars"), BWScore::Stars(0.f), 0);
	TestTrue(TEXT("flying pays more than sitting"), BWScore::PoseBonus(EBWDoing::Flying) > BWScore::PoseBonus(EBWDoing::Sitting));
	TestEqual(TEXT("company is capped"), BWScore::CompanyBonus(9), BWScore::CompanyBonus(3));
	TestEqual(TEXT("a plain picture answers no request"), BWScore::Requests(EBWDoing::Sitting, 1, 4), 0);
	TestEqual(TEXT("one picture can answer several"), BWScore::Requests(EBWDoing::Feeding, 2, 5), 4 | 8 | 16);
	TestEqual(TEXT("new species bonus"), BWScore::PhotoPoints(1.f, 250, true, 500), 750);
	TestTrue(TEXT("zoom fills the frame"), BWScore::Fraction(20, 1000, 7, 1.78f) > 5 * BWScore::Fraction(20, 1000, 46, 1.78f));
	return true;
}
BWTEST(FBWScoreTest, "Birdwatch.RunScoring")

bool FBWScoreTest::RunTest(const FString&)
{
	BWT::Load();
	FBWRun R;
	TestEqual(TEXT("empty run is zero"), BWScore::Final(R, 100, false), 0);
	R.BirdPoints = 1000;
	R.DrivenOff = 3;
	TestEqual(TEXT("adds up"), BWScore::Final(R, 100, false), 1000 + 3 * BWT::I(TEXT("Director.DrivenPoints")));
	R.Seconds = 600;
	const int32 A = BWScore::Final(R, 100, true);
	R.Seconds = 900;
	R.DrivenOff = 500;
	TestTrue(TEXT("points for waiting about run out"),
	         BWScore::Final(R, 100, false) <= 1000 + 35 * BWT::I(TEXT("Director.DrivenPoints")));
	R.DrivenOff = 3;
	TestTrue(TEXT("faster is better"), A > BWScore::Final(R, 100, true));
	R.Seconds = 600;
	TestTrue(TEXT("health counts"), A > BWScore::Final(R, 10, true));
	R.Retries = 1;
	TestTrue(TEXT("retries cost"), A > BWScore::Final(R, 100, true));
	R.Retries = 99;
	TestEqual(TEXT("never below zero"), BWScore::Final(R, 100, true), 0);
	return true;
}
BWTEST(FBWSaveTest, "Birdwatch.Saving")

bool FBWSaveTest::RunTest(const FString&)
{
	const bool bWas = FBWStore::bTestSlots;
	FBWStore::bTestSlots = true;
	FBWStore::Forget();
	FBWStore::Settings().Volume = .35f;
	FBWStore::Settings().bInvert = true;
	FBWStore::Settings().Difficulty = 2;
	FBWStore::SaveSettings();
	FBWStore::Records().BestScore = 4321;
	FBWStore::Records().Seen.AddUnique(TEXT("owl"));
	FBWStore::SaveRecords();
	UBWCheckpoint& K = FBWStore::Checkpoint();
	K.bValid = true;
	K.Phase = EBWPhase::WalkBack;
	K.Carry.Flares = 7;
	K.Carry.Guns = 3;
	K.Carry.GunAmmo[1] = 9;
	K.Carry.bKey = true;
	K.Carry.bRecorder = true;
	K.Carry.Tapes = 5;
	K.Run.Taken = {1, 4, 11};
	K.Run.Aired = .4f;
	K.Location = FVector(10, 20, 30);
	FBWStore::SaveCheckpoint();
	FBWStore::Forget();
	TestEqual(TEXT("volume kept"), FBWStore::Settings().Volume, .35f);
	TestTrue(TEXT("invert kept"), FBWStore::Settings().bInvert);
	TestEqual(TEXT("difficulty kept"), FBWStore::Settings().Difficulty, 2);
	TestEqual(TEXT("best score kept"), FBWStore::Records().BestScore, 4321);
	TestTrue(TEXT("notes kept"), FBWStore::Records().Seen.Contains(TEXT("owl")));
	TestTrue(TEXT("checkpoint kept"), FBWStore::Checkpoint().bValid && FBWStore::Checkpoint().Phase == EBWPhase::WalkBack);
	TestEqual(TEXT("flares kept"), FBWStore::Checkpoint().Carry.Flares, 7);
	TestEqual(TEXT("broadcast progress kept"), FBWStore::Checkpoint().Run.Aired, .4f);
	TestTrue(TEXT("recorder kept"), FBWStore::Checkpoint().Carry.bRecorder);
	TestEqual(TEXT("two of three tapes kept"), FBWStore::Checkpoint().Carry.TapeCount(), 2);
	TestEqual(TEXT("guns kept"), FBWStore::Checkpoint().Carry.Guns, 3);
	TestEqual(TEXT("shells kept"), FBWStore::Checkpoint().Carry.GunAmmo[1], 9);
	TestEqual(TEXT("used items kept"), FBWStore::Checkpoint().Run.Taken.Num(), 3);
	TestTrue(TEXT("place kept"), FBWStore::Checkpoint().Location.Equals(FVector(10, 20, 30)));
	FBWStore::ResetSettings();
	TestEqual(TEXT("defaults restored"), FBWStore::Settings().Volume, .8f);
	FBWStore::ClearCheckpoint();
	FBWStore::Forget();
	TestFalse(TEXT("checkpoint cleared"), FBWStore::Checkpoint().bValid);
	FBWStore::Forget();
	FBWStore::bTestSlots = bWas;
	return true;
}
BWTEST(FBWKeyTest, "Birdwatch.Keys")

bool FBWKeyTest::RunTest(const FString&)
{
	const bool bWas = FBWStore::bTestSlots;
	FBWStore::bTestSlots = true;
	FBWStore::Forget();
	FBWKeys::Reset();
	TestTrue(TEXT("starts with the defaults"), FBWKeys::IsDefault());
	TestEqual(TEXT("hint names the default"), FBWKeys::Fill(TEXT("[{Use}] opens")), FString(TEXT("[E] opens")));
	TestEqual(TEXT("jump is on Space"), FBWKeys::Fill(TEXT("{Jump}")), FString(TEXT("Space")));
	TestEqual(TEXT("running is called running"), FString(FBWKeys::Name(EBWAct::Sprint)), FString(TEXT("Run")));
	TestTrue(TEXT("a free key is taken"), FBWKeys::Set(EBWAct::Use, EKeys::G));
	TestEqual(TEXT("hint follows the change"), FBWKeys::Fill(TEXT("[{Use}] opens")), FString(TEXT("[G] opens")));
	TestTrue(TEXT("a used key is swapped"), FBWKeys::Set(EBWAct::Torch, EKeys::G));
	TestTrue(TEXT("swap"), FBWKeys::Get(EBWAct::Torch) == EKeys::G && FBWKeys::Get(EBWAct::Use) == EKeys::F);
	TestFalse(TEXT("Esc stays Esc"), FBWKeys::Set(EBWAct::Use, EKeys::Escape));
	TestFalse(TEXT("the left button still fires"), FBWKeys::Set(EBWAct::Use, EKeys::LeftMouseButton));
	FBWStore::Forget();
	TestTrue(TEXT("kept after a restart"), FBWKeys::Get(EBWAct::Torch) == EKeys::G);
	FBWStore::ResetSettings();
	TestTrue(TEXT("resetting the picture leaves keys alone"), FBWKeys::Get(EBWAct::Torch) == EKeys::G);
	// a settings file from before jumping existed: sixteen keys, the player's own choice for the last one
	TArray<FName>& Old = FBWStore::Settings().Keys;
	Old.Reset();
	for (int32 i = 0; i < (int32)EBWAct::Count - 2; ++i) Old.Add(FName());
	Old.Last() = EKeys::Nine.GetFName();
	TestTrue(TEXT("older choices keep their places"), FBWKeys::Get(EBWAct::Rifle) == EKeys::Nine);
	TestTrue(TEXT("birdsong gets its default"), FBWKeys::Get(EBWAct::Song) == EKeys::G);
	TestTrue(TEXT("jump gets its default"), FBWKeys::Get(EBWAct::Jump) == EKeys::SpaceBar);
	FBWKeys::Reset();
	TestTrue(TEXT("reset"), FBWKeys::IsDefault());
	FBWStore::WipeTests();
	FBWStore::bTestSlots = bWas;
	return true;
}
BWTEST(FBWItemTest, "Birdwatch.Items")

bool FBWItemTest::RunTest(const FString&)
{
	for (int32 i = 0; i < (int32)EBWItem::Count; ++i)
	{
		const FBWItemDef& D = BWItemDef((EBWItem)i);
		TestEqual(FString::Printf(TEXT("item %d is in its own row"), i), (int32)D.Item, i);
		TestTrue(FString(D.Name) + TEXT(" says what it does"), *D.Verb != 0);
		TestNotNull(*(FString(D.Name) + TEXT(" has a sound")),
		            LoadObject<USoundWave>(nullptr, *FString::Printf(TEXT("/Game/Audio/S_%s.S_%s"), D.Sound, D.Sound)));
		if (*D.Mesh)
		{
			UStaticMesh* M = LoadObject<UStaticMesh>(nullptr, *FString::Printf(TEXT("/Game/Mesh/%s.%s"), D.Mesh, D.Mesh));
			if (TestNotNull(*(FString(D.Name) + TEXT(" has a model")), M))
			{
				const FVector S = M->GetBoundingBox().GetSize();
				TestTrue(FString(D.Name) + TEXT(" is hand-sized"),
				         S.GetMax() > 5 &&
				             S.GetMax() < (BW::GunOf((EBWItem)i) >= 0 && BW::Gun(BW::GunOf((EBWItem)i)).bLong ? 125 : 32));
				for (int32 k = 0; k < M->GetStaticMaterials().Num(); ++k)
					TestNotNull(*(FString(D.Name) + TEXT(" has every material")), M->GetMaterial(k));
			}
		}
	}
	return true;
}
BWTEST(FBWGunTest, "Birdwatch.Guns")

bool FBWGunTest::RunTest(const FString&)
{
	for (int32 g = 0; g < BW::NGuns; ++g)
	{
		const FString N = BW::Gun(g).Key;
		for (const TCHAR* K : {TEXT("Nerve"), TEXT("Near"), TEXT("Far"), TEXT("FarPart"), TEXT("Delay"), TEXT("Mag"),
		                       TEXT("Reload"), TEXT("Box"), TEXT("Spread"), TEXT("Cone"), TEXT("Kick"), TEXT("AimFov")})
			TestTrue(N + TEXT(" has ") + K, BWT::Has(*(N + TEXT(".") + K)));
		TestTrue(N + TEXT(" reaches further than it is strongest"), BWT::F(*(N + TEXT(".Far"))) > BWT::F(*(N + TEXT(".Near"))));
		TestEqual(N + TEXT(" is in its own place"), BW::GunIndex(BW::GunTool(g)), g);
		const FBWGun& G = BW::Gun(g);
		TestEqual(N + TEXT(" is picked up as itself"), BW::GunOf(G.Item), g);
		TestTrue(N + TEXT(" fires something that exists"), G.Pool >= 0 && G.Pool < 4 && G.Slot >= 0 && G.Slot < 3);
		for (const TCHAR* K : {G.Mesh, G.Slide, G.Other, G.Hammer, G.Grip})
			if (*K)
				TestNotNull(*(FString(K) + TEXT(" exists")),
				            LoadObject<UStaticMesh>(nullptr, *FString::Printf(TEXT("/Game/Mesh/%s.%s"), K, K)));
		for (int32 i = 0; i <= G.Shots; ++i)
		{
			const FString K = i == G.Shots  ? FString(G.Reload)
			                  : G.Shots > 1 ? FString::Printf(TEXT("%s_%d"), G.Shot, i)
			                                : FString(G.Shot);
			TestNotNull(*(K + TEXT(" can be heard")),
			            LoadObject<USoundWave>(nullptr, *FString::Printf(TEXT("/Game/Audio/S_%s.S_%s"), *K, *K)));
		}
	}
	TestEqual(TEXT("the camera is no gun"), BW::GunIndex(EBWTool::Camera), -1);
	FBWCarry C;
	C.Guns = 5;
	TestTrue(TEXT("carries two of three"), C.HasGun(0) && !C.HasGun(1) && C.HasGun(2));
	C.Guns = 511;
	TestTrue(TEXT("the handgun key goes round all three"), BW::NextGun(C, EBWTool::Revolver, 0) == EBWTool::Pistol &&
	                                                           BW::NextGun(C, EBWTool::Pistol, 0) == EBWTool::Magnum &&
	                                                           BW::NextGun(C, EBWTool::Magnum, 0) == EBWTool::Revolver);
	TestTrue(TEXT("the shotgun key brings the shotgun first"), BW::NextGun(C, EBWTool::Camera, 1) == EBWTool::Shotgun);
	C.Guns = 0;
	TestTrue(TEXT("no guns, no change"), BW::NextGun(C, EBWTool::Camera, 2) == EBWTool::Camera);
	return true;
}
BWTEST(FBWWorldTest, "Birdwatch.World")

bool FBWWorldTest::RunTest(const FString&)
{
	TArray<uint8> Raw;
	TestTrue(TEXT("height map loads"),
	         FFileHelper::LoadFileToArray(Raw, *(FPaths::ProjectContentDir() / TEXT("Data/height.bin"))));
	TestEqual(TEXT("height map size"), Raw.Num(), 521 * 521 * 4);
	FString T;
	FFileHelper::LoadFileToString(T, *(FPaths::ProjectContentDir() / TEXT("Data/world.json")));
	TSharedPtr<FJsonObject> J;
	TestTrue(TEXT("layout parses"), FJsonSerializer::Deserialize(TJsonReaderFactory<>::Create(T), J));
	if (!J) return false;
	for (const TCHAR* K : {TEXT("gate"), TEXT("start"), TEXT("hide"), TEXT("cabin"), TEXT("mast"), TEXT("pond"), TEXT("camp"),
	                       TEXT("boat"), TEXT("field"), TEXT("fieldtree")})
		TestTrue(FString(K) + TEXT(" is on the map"), J->GetObjectField(TEXT("places"))->HasField(K));
	for (int32 i = 0; i < BW::NumNotes; ++i)
		TestTrue(FString::Printf(TEXT("page %d says something"), i), *BW::NoteTitle(i) && FCString::Strlen(BW::NoteText(i)) > 80);
	TSet<FString> Sp;
	for (const auto& V : J->GetArrayField(TEXT("perches"))) Sp.Add(V->AsObject()->GetStringField(TEXT("species")));
	TestTrue(TEXT("more species than the goal needs"), Sp.Num() > BWT::I(TEXT("Bird.SpeciesNeeded")));
	const TArray<FString> Every = ABWBird::All();
	TestEqual(TEXT("twenty kinds of bird"), Every.Num(), 20);
	for (const FString& K : Every) TestTrue(K + TEXT(" lives in the valley"), Sp.Contains(K));
	for (const FString& K : Sp) TestTrue(K + TEXT(" is a known bird"), Every.Contains(K));
	TestTrue(TEXT("a path leads to the field"), J->GetArrayField(TEXT("path")).Num() > 20);
	TestTrue(TEXT("flowers in the field"), J->GetArrayField(TEXT("flower")).Num() > 500);
	for (const TCHAR* K :
	     {TEXT("SM_Bolt_A"),     TEXT("SM_Bolt_B"),      TEXT("SM_Bolt_Near"),   TEXT("SM_HandFlatR"),   TEXT("SM_HandPushL"),
	      TEXT("SM_HandPushR"),  TEXT("SM_SleeveFlatR"), TEXT("SM_SleevePushL"), TEXT("SM_SleevePushR"), TEXT("SM_Flower_A"),
	      TEXT("SM_Flower_B"),   TEXT("SM_Flower_C"),    TEXT("SM_Flower_D"),    TEXT("SM_TruckFrame"),  TEXT("SM_TruckInside"),
	      TEXT("SM_TruckDoorL"), TEXT("SM_TruckDoorR"),  TEXT("SM_TruckWheel"),  TEXT("SM_TruckPanes"),  TEXT("SM_TruckDoorPane"),
	      TEXT("SM_TruckFL"),    TEXT("SM_TruckRR"),     TEXT("SM_RangerHat"),   TEXT("SM_RangerHair")})
		TestNotNull(*(FString(K) + TEXT(" exists")),
		            LoadObject<UStaticMesh>(nullptr, *FString::Printf(TEXT("/Game/Mesh/%s.%s"), K, K)));
	for (const TCHAR* K :
	     {TEXT("Storm_Wind"),     TEXT("Storm_Leaves"),  TEXT("Storm_Rain"),    TEXT("Storm_Drizzle"), TEXT("Storm_Charge"),
	      TEXT("Storm_Strike"),   TEXT("EarRing"),       TEXT("BodyFall"),      TEXT("Groan"),         TEXT("Thunder_Far_0"),
	      TEXT("Thunder_Near_1"), TEXT("RadioVoice_12"), TEXT("Sasq_Breath_1"), TEXT("Sasq_Huff_1"),   TEXT("Sasq_Whoop_1"),
	      TEXT("Sasq_Knock_2"),   TEXT("Sasq_Mutter"),   TEXT("Wend_Call_0"),   TEXT("Wend_Call_1"),   TEXT("Wend_Shriek"),
	      TEXT("Wend_Step_2")})
		TestNotNull(*(FString(K) + TEXT(" can be heard")),
		            LoadObject<USoundWave>(nullptr, *FString::Printf(TEXT("/Game/Audio/S_%s.S_%s"), K, K)));
	for (const TCHAR* K : {TEXT("Shirt"), TEXT("Slacks"), TEXT("Shoes"), TEXT("Body"), TEXT("Face")})
		TestNotNull(*(FString(TEXT("driver has ")) + K),
		            LoadObject<USkeletalMesh>(nullptr, *FString::Printf(TEXT("/Game/Ranger/SK_Ranger%s.SK_Ranger%s"), K, K)));
	const auto& Tr = J->GetArrayField(TEXT("trail"));
	int32 Near = 0;
	for (const TCHAR* K : {TEXT("pine"), TEXT("leaf"), TEXT("rock")})
		for (const auto& V : J->GetArrayField(K))
		{
			const auto& A = V->AsArray();
			const FVector2D P(A[0]->AsNumber(), A[1]->AsNumber());
			for (const auto& Q : Tr)
			{
				const auto& B = Q->AsArray();
				if (FVector2D::DistSquared(P, FVector2D(B[0]->AsNumber(), B[1]->AsNumber())) < 100 * 100)
				{
					++Near;
					break;
				}
			}
		}
	TestEqual(TEXT("nothing solid on the trail"), Near, 0);
	return true;
}
BWTEST(FBWCreatureTest, "Birdwatch.Creatures")

bool FBWCreatureTest::RunTest(const FString&)
{
	struct F
	{
		const TCHAR* N;
		float Lo, Hi;
	};

	for (const F& X : {F{TEXT("Crawler"), 80, 125},        F{TEXT("Nightcrawler"), 165, 200}, F{TEXT("Mothman"), 195, 235},
	                   F{TEXT("Sasquatch"), 268, 300},     F{TEXT("Wendigo"), 270, 310},      F{TEXT("Bird_Cardinal"), 8, 24},
	                   F{TEXT("Bird_BlueJay"), 8, 32},     F{TEXT("Bird_Chickadee"), 4, 14},  F{TEXT("Bird_Robin"), 8, 26},
	                   F{TEXT("Bird_Woodpecker"), 20, 50}, F{TEXT("Bird_Goldfinch"), 4, 14},  F{TEXT("Bird_Bluebird"), 6, 20},
	                   F{TEXT("Bird_Junco"), 4, 16},       F{TEXT("Bird_Crow"), 14, 46},      F{TEXT("Bird_Owl"), 20, 56},
	                   F{TEXT("Bird_Oriole"), 5, 26},      F{TEXT("Bird_Tanager"), 5, 24},    F{TEXT("Bird_Waxwing"), 5, 22},
	                   F{TEXT("Bird_Bunting"), 4, 18},     F{TEXT("Bird_Sparrow"), 4, 20},    F{TEXT("Bird_Blackbird"), 6, 28},
	                   F{TEXT("Bird_Meadowlark"), 6, 30},  F{TEXT("Bird_Swallow"), 3, 20},    F{TEXT("Bird_Mallard"), 14, 60},
	                   F{TEXT("Bird_Heron"), 75, 130}})
	{
		USkeletalMesh* M = LoadObject<USkeletalMesh>(nullptr, *FString::Printf(TEXT("/Game/Creature/SK_%s.SK_%s"), X.N, X.N));
		if (TestNotNull(*(FString(X.N) + TEXT(" exists")), M))
		{
			const float H = M->GetImportedBounds().BoxExtent.Z * 2;
			TestTrue(FString::Printf(TEXT("%s is life size (%.0f cm tall)"), X.N, H), H >= X.Lo && H <= X.Hi);
			for (const FSkeletalMaterial& S : M->GetMaterials())
				TestNotNull(*(FString(X.N) + TEXT(" has every material")), S.MaterialInterface.Get());
		}
	}
	return true;
}
#endif
