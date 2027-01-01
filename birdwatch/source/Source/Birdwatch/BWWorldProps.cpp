// The built parts of the valley: hide, cabin, mast, gate, truck and their lights.
#include "BWWorld.h"
#include "BWAudio.h"
#include "Components/PointLightComponent.h"
#include "Components/SpotLightComponent.h"
#include "Components/StaticMeshComponent.h"
#include "Components/AudioComponent.h"
#include "Materials/MaterialInstanceDynamic.h"

UPointLightComponent* ABWWorld::Lamp(const FVector& At, float Candela, float Radius, FLinearColor Color, bool bShadow)
{
	UPointLightComponent* L = NewObject<UPointLightComponent>(this);
	L->SetMobility(EComponentMobility::Movable);
	L->SetupAttachment(RootComponent);
	L->SetWorldLocation(At);
	L->SetIntensityUnits(ELightUnits::Candelas);
	L->SetIntensity(Candela);
	L->SetAttenuationRadius(Radius);
	L->SetLightColor(Color);
	L->SetSourceRadius(3.f);
	L->SetCastShadows(bShadow);
	L->SetVolumetricScatteringIntensity(1.5f);
	L->RegisterComponent();
	AddInstanceComponent(L);
	return L;
}

static UMaterialInstanceDynamic* GlowOf(UStaticMeshComponent* C, float V)
{
	const int32 i = C->GetMaterialIndex(TEXT("Glow"));
	if (i < 0) return nullptr;
	UMaterialInstanceDynamic* M = C->CreateDynamicMaterialInstance(i);
	if (M) M->SetScalarParameterValue(TEXT("Glow"), V);
	return M;
}

void ABWWorld::Buildings()
{
	const FLinearColor Warm(1.f, .66f, .36f), White(1.f, .86f, .66f);
	// bird hide: door gap at the back left, as modelled
	Prop(TEXT("SM_Hide"), PlaceAt(TEXT("hide")), PlaceYaw(TEXT("hide")));
	WallBlocks(TEXT("hide"), 140, -210, 140, 210);
	WallBlocks(TEXT("hide"), -140, -210, 140, -210);
	WallBlocks(TEXT("hide"), -140, 210, 140, 210);
	WallBlocks(TEXT("hide"), -140, -210, -140, 210);
	UStaticMeshComponent* L1 = Prop(TEXT("SM_Lantern"), In(TEXT("hide"), FVector(-105, -168, 80.5)), 30, false);
	HideGlow = GlowOf(L1, 0.f);
	HideLamp = Lamp(In(TEXT("hide"), FVector(-100, -160, 100)), 0.f, 700, Warm, true);
	// ranger cabin
	Prop(TEXT("SM_Cabin"), PlaceAt(TEXT("cabin")), PlaceYaw(TEXT("cabin")));
	WallBlocks(TEXT("cabin"), -320, -240, 320, -240);
	WallBlocks(TEXT("cabin"), -320, 240, 320, 240);
	WallBlocks(TEXT("cabin"), -320, -240, -320, 240);
	WallBlocks(TEXT("cabin"), 320, -240, 320, 240);
	WallBlocks(TEXT("cabin"), 490, -240, 490, -85);
	WallBlocks(TEXT("cabin"), 490, 85, 490, 240);
	UStaticMeshComponent* L2 = Prop(TEXT("SM_Lantern"), In(TEXT("cabin"), FVector(-190, -165, 95)), 0, false);
	GlowOf(L2, 26.f);
	Lamp(In(TEXT("cabin"), FVector(-184, -158, 116)), 3.2f, 1100, Warm, true);
	auto Room = [&](const TCHAR* Place, const TCHAR* Name, const FVector& L, float Yaw, bool bSolid = false,
	                const FVector& S = FVector::OneVector) { return Prop(Name, In(Place, L), PlaceYaw(Place) + Yaw, bSolid, S); };
	const TCHAR *Cn = TEXT("cabin"), *Hd = TEXT("hide");
	Room(Cn, TEXT("SM_QRadio"), FVector(-108, -188, 94.4), 90, false, FVector(.92f));
	Room(Cn, TEXT("SM_QTable"), FVector(-120, -175, 13), 0, true, FVector(1.055f, 1.14f, 1.483f));
	Room(Cn, TEXT("SM_QStove"), FVector(-250, -160, 13), 40, true, FVector(.95f));
	Room(Cn, TEXT("SM_QCabinet"), FVector(190, 196, 13), 180, true);
	Room(Cn, TEXT("SM_QBooks"), FVector(178, 213, 136.5), 180);
	Room(Cn, TEXT("SM_QClipboard"), FVector(166, 184, 131), 24);
	Room(Cn, TEXT("SM_QBinocular"), FVector(214, 190, 131), 150);
	Room(Cn, TEXT("SM_QStool"), FVector(70, 196, 13), 20);
	Room(Cn, TEXT("SM_QSuitcase"), FVector(-262, 8, 13), 4);
	Room(Cn, TEXT("SM_QToolbox"), FVector(-70, -196, 13), 172);
	Room(Cn, TEXT("SM_QCrate"), FVector(24, -204, 13), 3, true);
	Room(Cn, TEXT("SM_QPot"), FVector(-262, -178, 94.8), 30);
	Room(Cn, TEXT("SM_QThermos"), FVector(232, 176, 131), 200);
	Room(Cn, TEXT("SM_QBoots"), FVector(292, 92, 13), 198);
	Room(Cn, TEXT("SM_QClock"), FVector(-300, -120, 178), -90);
	Room(Cn, TEXT("SM_QBarrel"), FVector(362, -196, 13), 60, true, FVector(.92f));
	Room(Cn, TEXT("SM_QJerrycan"), FVector(420, -214, 13), 12);
	Room(Cn, TEXT("SM_QAxe"), FVector(330, 118, 13), 90)->AddRelativeRotation(FRotator(-9, 0, 0));
	Room(Hd, TEXT("SM_QBinocular"), FVector(-124, -66, 80.3), 40);
	Room(Hd, TEXT("SM_QThermos"), FVector(78, -84, 47.6), 25);
	Room(Hd, TEXT("SM_QStool"), FVector(-58, -112, 4), 60);
	Room(Hd, TEXT("SM_QCrate"), FVector(-98, -118, 4), 90);
	Room(Hd, TEXT("SM_QClipboard"), FVector(74, -20, 47.6), 78);
	UStaticMeshComponent* L3 = Prop(TEXT("SM_Lantern"), In(TEXT("cabin"), FVector(455, 196, 13.2)), 0, false);
	GlowOf(L3, 26.f);
	Lamp(In(TEXT("cabin"), FVector(440, 180, 34)), 4.0f, 1400, Warm, true);
	// things people left behind: a chair at the table, a drum and pallets round the side, fuel on the porch
	Prop(TEXT("SM_SChair"), In(TEXT("cabin"), FVector(-128, -112, 13)), PlaceYaw(TEXT("cabin")) + 78, false);
	auto Yard = [&](const TCHAR* Place, const TCHAR* Name, float X, float Y, float Yaw, float R, float Up = 0.f)
	{
		const FVector P = Ground(In(Place, FVector(X, Y, 0)));
		Prop(Name, P + FVector(0, 0, Up), PlaceYaw(Place) + Yaw, R > 0);
		if (R > 0) AddBlock(FVector2D(P), R);
	};
	Yard(TEXT("cabin"), TEXT("SM_SDrum"), 250, -300, 40, 34);
	Yard(TEXT("cabin"), TEXT("SM_SPallet"), 120, -300, 8, 50);
	Yard(TEXT("cabin"), TEXT("SM_SPallet"), 118, -297, 14, 0, 14);
	Yard(TEXT("cabin"), TEXT("SM_SOilCan"), 136, -290, 30, 0, 39);
	for (const FVector4& O : {FVector4(452, -205, 24.2, 20), FVector4(449, -180, 24.2, 65)})
		Prop(TEXT("SM_SOilCan"), In(TEXT("cabin"), FVector(O.X, O.Y, O.Z)), PlaceYaw(TEXT("cabin")) + O.W, false);
	Yard(TEXT("mast"), TEXT("SM_SOilCan"), 258, 232, 75, 0, 11);
	Yard(TEXT("mast"), TEXT("SM_SOilCan"), 238, 240, 30, 0, 11);
	Yard(TEXT("mast"), TEXT("SM_SDrum"), 190, 262, 200, 34);
	Yard(TEXT("mast"), TEXT("SM_SPallet"), 90, 285, 95, 50);
	Yard(TEXT("mast"), TEXT("SM_SReel"), -190, 175, 25, 38, 31);
	// radio mast, generator, switch
	const FVector M = PlaceAt(TEXT("mast"));
	Prop(TEXT("SM_Mast"), Ground(M), PlaceYaw(TEXT("mast")));
	for (float X : {-95.f, 95.f})
		for (float Y : {-95.f, 95.f}) AddBlock(FVector2D(In(TEXT("mast"), FVector(X, Y, 0))), 24);
	auto Put = [&](const TCHAR* Name, const FVector& L, float Yaw, float R)
	{
		const FVector P = Ground(In(TEXT("mast"), L));
		if (R > 0) AddBlock(FVector2D(P), R);
		return Prop(Name, P, PlaceYaw(TEXT("mast")) + Yaw);
	};
	Put(TEXT("SM_SPallet"), FVector(260, 170, 0), 0, 66);
	UStaticMeshComponent* Gen = Put(TEXT("SM_QGenerator"), FVector(260, 170, 0), 14, 0);
	Gen->SetRelativeScale3D(FVector(1.3f));
	Gen->AddWorldOffset(FVector(0, 0, 13));
	Put(TEXT("SM_QCrate"), FVector(196, 104, 0), 24, 40);
	Put(TEXT("SM_QToolbox"), FVector(232, 88, 0), 70, 0);
	Put(TEXT("SM_QJerrycan"), FVector(318, 226, 0), 100, 0);
	Put(TEXT("SM_QJerrycan"), FVector(300, 236, 0), 84, 0);
	Put(TEXT("SM_QArmyCrate"), FVector(110, -262, 0), 12, 92);
	Put(TEXT("SM_SwitchPost"), FVector(330, 20, 0), 0, 12);
	const FVector SP = Ground(In(TEXT("mast"), FVector(330, 20, 0)));
	Lever = Prop(TEXT("SM_SwitchLever"), SP + FRotator(0, PlaceYaw(TEXT("mast")), 0).RotateVector(FVector(14.5, 0, 122)),
	             PlaceYaw(TEXT("mast")), false);
	SetLever(0.f);
	for (const FVector& O : {FVector(95, 95, 420), FVector(-95, -95, 420)})
		PowerLamps.Add(Lamp(Ground(In(TEXT("mast"), O)) + FVector(0, 0, O.Z), 0.f, 2600, White, true));
	PowerLamps.Add(Lamp(Ground(M) + FVector(0, 0, 2960), 0.f, 6000, FLinearColor(1, .03f, .02f), false));
	Prop(TEXT("SM_Lantern"), SP + FRotator(0, PlaceYaw(TEXT("mast")), 0).RotateVector(FVector(30, 60, 0)), 0, false)
	    ->SetWorldLocation(Ground(SP + FRotator(0, PlaceYaw(TEXT("mast")), 0).RotateVector(FVector(30, 60, 0))));
	Lamp(Ground(SP + FRotator(0, PlaceYaw(TEXT("mast")), 0).RotateVector(FVector(36, 60, 0)), 24), 2.2f, 900, Warm, true);
	for (float S : {12.f, 60.f, 118.f, 176.f, 232.f, 300.f, 366.f, 430.f, 500.f, 570.f, 640.f, 700.f, 760.f})
	{
		const FVector A = TrailPoint(S), B = TrailPoint(S + 2.f);
		const FVector Dir = (B - A).GetSafeNormal2D();
		FVector P = Ground(Resolve(A + FVector(-Dir.Y, Dir.X, 0) * 165.f, 25.f));
		Prop(TEXT("SM_TrailPost"), P, (-Dir).Rotation().Yaw - 20.f, false);
		AddBlock(FVector2D(P), 10);
		TrailPosts.Add(P);
	}
}

// Hale's camp, his boat, and the four horns on the mast.
void ABWWorld::Camp()
{
	auto Set = [&](const TCHAR* Name, float X, float Y, float Yaw, float R, float Tilt = 0.f, float Size = 1.f)
	{
		const FVector P = Ground(In(TEXT("camp"), FVector(X, Y, 0)));
		UStaticMeshComponent* C = Prop(Name, P, PlaceYaw(TEXT("camp")) + Yaw, R > 0);
		// lie along the slope
		const float Y0 = PlaceYaw(TEXT("camp")) + Yaw;
		const FVector F = FRotator(0, Y0, 0).Vector(), S(-F.Y, F.X, 0);
		const FVector Fw = (Ground(P + F * 90.f) - Ground(P - F * 90.f)).GetSafeNormal(),
		              Sd = (Ground(P + S * 70.f) - Ground(P - S * 70.f)).GetSafeNormal();
		C->SetWorldRotation(FRotationMatrix::MakeFromXY(Fw, Sd).Rotator() + FRotator(0, 0, Tilt));
		C->SetWorldScale3D(C->GetComponentScale() * Size);
		if (R > 0) AddBlock(FVector2D(P), R);
	};
	Set(TEXT("SM_Tent"), -120, -70, 14, 72);
	const FVector Tn = Ground(In(TEXT("camp"), FVector(-172, -84, 0)));
	AddBlock(FVector2D(Tn), 72);
	Set(TEXT("SM_QFirePit"), 95, 70, 40, 36, 0.f, .64f);
	Set(TEXT("SM_QCrate"), 150, 130, 40, 44);
	Set(TEXT("SM_QPot"), 44, 104, 10, 0);
	Set(TEXT("SM_QThermos"), 126, 152, 70, 0);
	Set(TEXT("SM_QToolbox"), -30, 74, 200, 0);
	Set(TEXT("SM_QStool"), 40, 142, 0, 26);
	Set(TEXT("SM_Pack"), 14, 46, 28, 0, 5.f);
	const FVector La = Ground(In(TEXT("camp"), FVector(34, -52, 0)));
	Prop(TEXT("SM_Lantern"), La, 40, false);
	// the boat, half on the bank
	const FVector B = PlaceAt(TEXT("boat"));
	UStaticMeshComponent* Bt = Prop(TEXT("SM_Boat"), Ground(B) + FVector(0, 0, 4), PlaceYaw(TEXT("boat")));
	const FVector F = FRotator(0, PlaceYaw(TEXT("boat")), 0).Vector(), S(-F.Y, F.X, 0);
	const FVector Fw = (Ground(B + F * 130.f) - Ground(B - F * 130.f)).GetSafeNormal(),
	              Sd = (Ground(B + S * 50.f) - Ground(B - S * 50.f)).GetSafeNormal();
	Bt->SetWorldRotation(
	    (FRotationMatrix::MakeFromXY(Fw, Sd).ToQuat() * FQuat(FVector::ForwardVector, FMath::DegreesToRadians(7.f))));
	for (float t : {-110.f, -40.f, 30.f, 100.f}) AddBlock(FVector2D(B + F * t), 52);
	BoatMesh = Bt;
	const FVector Bx = Ground(In(TEXT("mast"), FVector(338, -95, 0)));
	const float MY = PlaceYaw(TEXT("mast"));
	GlowOf(Prop(TEXT("SM_AmpBox"), Bx, MY), 3.f);
	AddBlock(FVector2D(Bx), 26);
	DeckMesh = Prop(TEXT("SM_Recorder"), Bx + FRotator(0, MY, 0).RotateVector(FVector(31, 3, 80.9f)), MY + 4, false);
	SetDeck(false);
	const FVector M = Ground(PlaceAt(TEXT("mast")));
	for (int32 i = 0; i < 4; ++i)
	{
		const float Y = PlaceYaw(TEXT("mast")) + i * 90.f;
		UStaticMeshComponent* Hn = Prop(TEXT("SM_Horn"), M + FVector(0, 0, 640) + FRotator(0, Y, 0).Vector() * 88.f, Y, false);
		Hn->SetWorldRotation(FRotator(-9, Y, 0));
	}
}

FVector ABWWorld::InBoat(const FVector& L) const
{ return BoatMesh ? BoatMesh->GetComponentTransform().TransformPosition(L) : PlaceAt(TEXT("boat")); }

void ABWWorld::Trailhead()
{
	const FVector G = PlaceAt(TEXT("gate"));
	const float Yaw = PlaceYaw(TEXT("gate"));
	const FVector F = FRotator(0, Yaw, 0).Vector(), R(-F.Y, F.X, 0);
	for (int32 s : {-1, 1})
	{
		Prop(TEXT("SM_GatePost"), Ground(G + R * s * 236.f), Yaw);
		UStaticMeshComponent* C = Prop(TEXT("SM_GateLeaf"), Ground(G + R * s * 226.f), Yaw + (s > 0 ? 0 : 180));
		Gates.Add(C);
		// post-and-rail fence away from the gate on both sides
		for (int32 i = 0; i < 9; ++i)
		{
			const FVector A = Ground(G + R * s * (248.f + i * 240.f)), B = Ground(G + R * s * (488.f + i * 240.f));
			UStaticMeshComponent* X = Prop(TEXT("SM_Fence"), A, 0);
			X->SetWorldRotation(FRotationMatrix::MakeFromYZ((A - B).GetSafeNormal(), FVector::UpVector).Rotator());
		}
	}
	for (float t = -2400; t <= 2400; t += 40) AddBlock(FVector2D(G + R * t), 30);
	Chain = Prop(TEXT("SM_GateChain"), Ground(G) + FVector(0, 0, 98) + F * 3.f, Yaw, false);
	Chain->SetVisibility(false);
	const FVector Bd = Ground(PlaceAt(TEXT("start")) + R * 330.f + F * 260.f);
	Prop(TEXT("SM_Board"), Bd, (PlaceAt(TEXT("start")) + F * 150.f - Bd).Rotation().Yaw);
	AddBlock(FVector2D(Bd), 90);
	// somewhere to eat a sandwich before setting off, and what the rangers left by the gate
	const FVector Pc = Ground(PlaceAt(TEXT("start")) - R * 380.f + F * 230.f);
	Prop(TEXT("SM_QPicnic"), Pc, Yaw + 24.f);
	AddBlock(FVector2D(Pc), 150);
	Prop(TEXT("SM_QThermos"), Pc + FVector(20, 14, 74.6), 40, false);
	Prop(TEXT("SM_QBinocular"), Pc + FVector(-18, -20, 74.6), 130, false);
	const FVector Ac = Ground(G + F * 300.f + R * 330.f);
	Prop(TEXT("SM_QArmyCrate"), Ac, Yaw + 70.f);
	AddBlock(FVector2D(Ac), 92);
	Truck = Prop(TEXT("SM_TruckFrame"), Ground(G - F * 5200.f), Yaw, false);
	TruckGlows.Add(GlowOf(Truck, 0.f));
	for (const TCHAR* N :
	     {TEXT("SM_TruckPanes"), TEXT("SM_LightBar"), TEXT("SM_TruckInside"), TEXT("SM_TruckDoorR"), TEXT("SM_TruckHeadL"),
	      TEXT("SM_TruckHeadR"), TEXT("SM_TruckTailL"), TEXT("SM_TruckTailR"), TEXT("SM_TruckWheel"), TEXT("SM_TruckDoorL"),
	      TEXT("SM_TruckDoorPane"), TEXT("SM_TruckFL"), TEXT("SM_TruckFR"), TEXT("SM_TruckRL"), TEXT("SM_TruckRR")})
	{
		UStaticMeshComponent* C = Prop(N, Truck->GetComponentLocation(), Yaw, false);
		C->AttachToComponent(Truck, FAttachmentTransformRules::SnapToTargetNotIncludingScale);
		const int32 i = TruckParts.Add(C);
		if (i == 1) C->SetRelativeLocation(FVector(22, 0, 183));
		if (i < 2)
			GlowOf(C, 9.f);
		else if (i >= 4 && i <= 7)
			TruckGlows.Add(GlowOf(C, 0.f));
		if (i == 9 || i == 10) TruckDoor.Add(C);
		if (i > 10) TruckWheels.Add(C);
	}
	for (int32 s : {-1, 1})
	{
		USpotLightComponent* L = NewObject<USpotLightComponent>(this);
		L->SetMobility(EComponentMobility::Movable);
		L->SetupAttachment(Truck);
		L->SetRelativeLocation(FVector(262, 72.f * s, 92));
		L->SetRelativeRotation(FRotator(1.5f, 3.f * s, 0));
		L->SetIntensityUnits(ELightUnits::Candelas);
		L->SetIntensity(0.f);
		L->SetAttenuationRadius(6500);
		L->SetInnerConeAngle(8);
		L->SetOuterConeAngle(34);
		L->SetLightColor(FLinearColor(1, .88f, .68f));
		L->SetVolumetricScatteringIntensity(.16f);
		L->SetCastShadows(s > 0);
		L->RegisterComponent();
		AddInstanceComponent(L);
		Heads.Add(L);
	}
	// the cab light, so the door you have to reach can be seen
	Cab = NewObject<UPointLightComponent>(this);
	Cab->SetMobility(EComponentMobility::Movable);
	Cab->SetupAttachment(Truck);
	Cab->SetRelativeLocation(FVector(22, 0, 222));
	Cab->SetIntensityUnits(ELightUnits::Candelas);
	Cab->SetIntensity(0.f);
	Cab->SetAttenuationRadius(900);
	Cab->SetLightColor(FLinearColor(1.f, .45f, .10f));
	Cab->SetCastShadows(false);
	Cab->RegisterComponent();
	AddInstanceComponent(Cab);
	SetTruck(false);
	SetGateOpen(1.f);
}

void ABWWorld::SetGateOpen(float A)
{
	const float Yaw = PlaceYaw(TEXT("gate"));
	// both leaves swing inwards, towards the trail
	if (Gates.Num() == 2)
	{
		Gates[0]->SetWorldRotation(FRotator(0, Yaw + 180.f + 98.f * A, 0));
		Gates[1]->SetWorldRotation(FRotator(0, Yaw - 98.f * A, 0));
	}
}

void ABWWorld::SetChain(bool b)
{
	if (Chain) Chain->SetVisibility(b);
}

void ABWWorld::SetLever(float A)
{
	if (Lever) Lever->SetWorldRotation(FRotator(58.f - 116.f * A, PlaceYaw(TEXT("mast")), 0));
}

void ABWWorld::SetDeck(bool b)
{
	if (DeckMesh) DeckMesh->SetVisibility(b);
}

void ABWWorld::SetHideLantern(bool b)
{
	if (HideLamp) HideLamp->SetIntensity(b ? 3.2f : 0.f);
	if (HideGlow) HideGlow->SetScalarParameterValue(TEXT("Glow"), b ? 26.f : 0.f);
}

void ABWWorld::SetPower(bool b)
{
	for (int32 i = 0; i < PowerLamps.Num(); ++i) PowerLamps[i]->SetIntensity(b ? (i == 2 ? 24.f : 34.f) : 0.f);
}

void ABWWorld::SetTruck(bool b, float M)
{
	if (!Truck) return;
	const FVector G = PlaceAt(TEXT("gate")), F = FRotator(0, PlaceYaw(TEXT("gate")), 0).Vector();
	const FVector P = Ground(G - F * M * 100.f), Q = Ground(G - F * (M * 100.f - 150.f));
	Truck->SetVisibility(b, false);
	for (UStaticMeshComponent* C : TruckParts) C->SetVisibility(b, false);
	Truck->SetWorldLocationAndRotation(P, (Q - P).Rotation());
	for (USpotLightComponent* L : Heads) L->SetIntensity(b ? 95.f : 0.f);
	if (Cab) Cab->SetIntensity(b ? 5.f : 0.f);
	for (int32 i = 0; i < TruckGlows.Num(); ++i)
		if (TruckGlows[i]) TruckGlows[i]->SetScalarParameterValue(TEXT("Glow"), b ? i > 2 ? 7.f : 34.f : 0.f);
	// every piece was modelled in its place on the truck, so a wheel turns about its hub
	for (int32 i = 0; i < TruckWheels.Num(); ++i)
	{
		const FVector Hub(i < 2 ? 162.2f : -180.8f, i % 2 ? 79.6f : -79.6f, 39.6f);
		const FRotator Roll(FMath::Fmod(M * 100.f / 39.3f * 57.2958f, 360.f), 0, 0);
		TruckWheels[i]->SetRelativeLocationAndRotation(Hub - Roll.RotateVector(Hub), Roll);
	}
	if (!b) SetTruckDoor(0.f);
	if (b && !TruckSound)
	{
		if (UBWAudio* A = UBWAudio::Get(this)) TruckSound = A->LoopOn(TEXT("TruckLoop"), Truck, .8f, 7000);
	}
	if (!b && TruckSound)
	{
		TruckSound->Stop();
		TruckSound = nullptr;
	}
}

void ABWWorld::SetTruckDoor(float Degrees)
{
	const FVector Hinge(99.8f, -85.8f, 0);
	const FRotator Swing(0, Degrees, 0);
	for (auto& C : TruckDoor)
		if (C) C->SetRelativeLocationAndRotation(Hinge - Swing.RotateVector(Hinge), Swing);
}

FVector ABWWorld::TruckAt() const { return Truck ? Truck->GetComponentLocation() : FVector::ZeroVector; }
