#include "BWWorld.h"
#include "Birdwatch.h"
#include "Components/HierarchicalInstancedStaticMeshComponent.h"
#include "Components/PointLightComponent.h"
#include "Engine/StaticMesh.h"
#include "EngineUtils.h"
#include "Misc/FileHelper.h"
#include "Misc/Paths.h"
#include "Serialization/JsonSerializer.h"

static constexpr int32 GridN = 521;
static constexpr float Half = 260.f, CellCm = 600.f;

ABWWorld::ABWWorld()
{
	RootComponent = CreateDefaultSubobject<USceneComponent>(TEXT("Root"));
	RootComponent->SetMobility(EComponentMobility::Static);
}

ABWWorld* ABWWorld::Get(const UObject* O)
{
	UWorld* W = O ? O->GetWorld() : nullptr;
	if (!W) return nullptr;
	for (TActorIterator<ABWWorld> It(W); It; ++It) return *It;
	return nullptr;
}

UStaticMesh* ABWWorld::Mesh(const TCHAR* Name)
{
	const FString Leaf = FPaths::GetBaseFilename(Name);
	UStaticMesh* M = LoadObject<UStaticMesh>(nullptr, *FString::Printf(TEXT("/Game/Mesh/%s.%s"), Name, *Leaf));
	if (!M) UE_LOG(LogBirdwatch, Error, TEXT("Mesh missing: %s"), Name);
	return M;
}

float ABWWorld::Height(float Xcm, float Ycm) const
{
	if (H.Num() != GridN * GridN) return 0.f;
	const float x = FMath::Clamp(Xcm / 100.f + Half, 0.f, GridN - 1.001f),
	            y = FMath::Clamp(Ycm / 100.f + Half, 0.f, GridN - 1.001f);
	const int32 i = (int32)x, j = (int32)y;
	const float fx = x - i, fy = y - j;
	const float a = H[i * GridN + j], b = H[(i + 1) * GridN + j], c = H[i * GridN + j + 1], d = H[(i + 1) * GridN + j + 1];
	return 100.f * (fx >= fy ? a + (b - a) * fx + (d - b) * fy : a + (d - c) * fx + (c - a) * fy);
}

void ABWWorld::AddBlock(const FVector2D& C, float R)
{
	const int32 K = FMath::CeilToInt(R / CellCm);
	const FIntPoint P(FMath::FloorToInt(C.X / CellCm), FMath::FloorToInt(C.Y / CellCm));
	for (int32 i = -K; i <= K; ++i)
		for (int32 j = -K; j <= K; ++j) Grid.FindOrAdd(P + FIntPoint(i, j)).Add({C, R});
}

void ABWWorld::WallBlocks(const TCHAR* Place, float X0, float Y0, float X1, float Y1)
{
	const FVector A = In(Place, FVector(X0, Y0, 0)), B = In(Place, FVector(X1, Y1, 0));
	const int32 Steps = FMath::Max(1, FMath::CeilToInt(FVector::Dist2D(A, B) / 22.f));
	for (int32 i = 0; i <= Steps; ++i)
	{
		const FVector P = FMath::Lerp(A, B, (float)i / Steps);
		const FIntPoint C(FMath::FloorToInt(P.X / CellCm), FMath::FloorToInt(P.Y / CellCm));
		for (int32 a = -1; a <= 1; ++a)
			for (int32 b = -1; b <= 1; ++b) WallGrid.FindOrAdd(C + FIntPoint(a, b)).Add({FVector2D(P), 20.f});
	}
}

FVector ABWWorld::Resolve(const FVector& In, float Radius, bool bBuildings, float Ignore) const
{
	FVector P = In;
	for (int32 Pass = 0; Pass < 3; ++Pass)
	{
		bool bHit = false;
		const FIntPoint C(FMath::FloorToInt(P.X / CellCm), FMath::FloorToInt(P.Y / CellCm));
		auto Push = [&](const TMap<FIntPoint, TArray<FBWBlock>>& G)
		{
			if (const TArray<FBWBlock>* L = G.Find(C))
				for (const FBWBlock& B : *L)
				{
					if (B.R < Ignore) continue;
					const FVector2D D = FVector2D(P) - B.C;
					const double Need = B.R + Radius, L2 = D.SizeSquared();
					if (L2 < Need * Need)
					{
						const double Len = FMath::Sqrt(L2);
						const FVector2D Dir = Len > .5 ? D / Len : FVector2D(1, 0);
						P.X = B.C.X + Dir.X * Need;
						P.Y = B.C.Y + Dir.Y * Need;
						bHit = true;
					}
				}
		};
		Push(Grid);
		if (bBuildings) Push(WallGrid);
		if (!bHit) break;
	}
	return P;
}

bool ABWWorld::Cover(const FVector& P, float Within, FVector& Centre, float& Radius) const
{
	const FIntPoint C(FMath::FloorToInt(P.X / CellCm), FMath::FloorToInt(P.Y / CellCm));
	const int32 K = FMath::CeilToInt(Within / CellCm);
	double Best = 1e12;
	for (int32 i = -K; i <= K; ++i)
		for (int32 j = -K; j <= K; ++j)
			if (const TArray<FBWBlock>* L = Grid.Find(C + FIntPoint(i, j)))
				for (const FBWBlock& B : *L)
				{
					if (B.R < 24.f || B.R > 85.f) continue;
					const double D = FVector2D::Distance(FVector2D(P), B.C) - B.R * 3.;
					if (D < Best && D < Within)
					{
						Best = D;
						Centre = Ground(FVector(B.C, 0));
						Radius = B.R;
					}
				}
	return Best < 1e11;
}

void ABWWorld::LoadData()
{
	TArray<uint8> Raw;
	if (FFileHelper::LoadFileToArray(Raw, *(FPaths::ProjectContentDir() / TEXT("Data/height.bin"))) &&
	    Raw.Num() == GridN * GridN * 4)
	{
		H.SetNum(GridN * GridN);
		FMemory::Memcpy(H.GetData(), Raw.GetData(), Raw.Num());
	}
	else
		UE_LOG(LogBirdwatch, Error, TEXT("Height map missing or wrong size"));
	FString Text;
	FFileHelper::LoadFileToString(Text, *(FPaths::ProjectContentDir() / TEXT("Data/world.json")));
	if (!FJsonSerializer::Deserialize(TJsonReaderFactory<>::Create(Text), Data) || !Data.IsValid())
	{
		UE_LOG(LogBirdwatch, Error, TEXT("world.json missing"));
		return;
	}
	WaterZ = Data->GetObjectField(TEXT("meta"))->GetNumberField(TEXT("water"));
	for (const auto& V : Data->GetArrayField(TEXT("trail")))
	{
		const auto& A = V->AsArray();
		Trail.Add(FVector(A[0]->AsNumber(), A[1]->AsNumber(), A[2]->AsNumber()));
	}
	TrailS.Add(0.f);
	for (int32 i = 1; i < Trail.Num(); ++i) TrailS.Add(TrailS.Last() + FVector::Dist2D(Trail[i], Trail[i - 1]) / 100.f);
	TrailLen = TrailS.Last();
	for (const auto& V : Data->GetArrayField(TEXT("path")))
	{
		const auto& A = V->AsArray();
		FieldPath.Add(FVector(A[0]->AsNumber(), A[1]->AsNumber(), A[2]->AsNumber()));
	}
	const TSharedPtr<FJsonObject> P = Data->GetObjectField(TEXT("places"));
	for (const TCHAR* Name : {TEXT("gate"), TEXT("start"), TEXT("hide"), TEXT("cabin"), TEXT("mast"), TEXT("pond"), TEXT("camp"),
	                          TEXT("boat"), TEXT("field"), TEXT("fieldtree")})
	{
		const auto& A = P->GetArrayField(Name);
		Places.Add(Name,
		           FTransform(FRotator(0, A[3]->AsNumber(), 0), FVector(A[0]->AsNumber(), A[1]->AsNumber(), A[2]->AsNumber())));
	}
}

FVector ABWWorld::In(const TCHAR* Place, const FVector& L) const
{
	const FTransform* T = Places.Find(Place);
	return T ? T->TransformPosition(L) : FVector::ZeroVector;
}

float ABWWorld::PlaceYaw(const TCHAR* Place) const
{
	const FTransform* T = Places.Find(Place);
	return T ? T->Rotator().Yaw : 0.f;
}

FVector ABWWorld::TrailPoint(float M) const
{
	if (Trail.IsEmpty()) return FVector::ZeroVector;
	M = FMath::Clamp(M, 0.f, TrailLen);
	int32 i = 1;
	while (i < Trail.Num() - 1 && TrailS[i] < M) ++i;
	const FVector P = FMath::Lerp(Trail[i - 1], Trail[i], (M - TrailS[i - 1]) / FMath::Max(TrailS[i] - TrailS[i - 1], .01f));
	return Ground(P);
}

float ABWWorld::TrailMetres(const FVector& P, float* OutDist, float From, float To) const
{
	double Best = 1e12;
	float S = 0;
	for (int32 i = 0; i < Trail.Num(); ++i)
	{
		if (TrailS[i] < From || TrailS[i] > To) continue;
		const double D = FVector::DistSquared2D(P, Trail[i]);
		if (D < Best)
		{
			Best = D;
			S = TrailS[i];
		}
	}
	if (OutDist) *OutDist = FMath::Sqrt(Best);
	return S;
}

bool ABWWorld::InSafeRoom(const FVector& P) const
{
	const FVector A = Places[TEXT("hide")].InverseTransformPosition(P), B = Places[TEXT("cabin")].InverseTransformPosition(P);
	return (FMath::Abs(A.X) < 145 && FMath::Abs(A.Y) < 212 && FMath::Abs(A.Z) < 280) ||
	       (FMath::Abs(B.X) < 322 && FMath::Abs(B.Y) < 242 && FMath::Abs(B.Z) < 420);
}

// the same wandering outline Tools/gen/field.py cleared
bool ABWWorld::InField(const FVector& P, float K) const
{
	const FVector2D D = FVector2D(P - PlaceAt(TEXT("field"))) / 100.;
	const double a = FMath::Atan2(D.Y, D.X);
	return FMath::Sqrt(FMath::Square(D.X / 37.) + FMath::Square(D.Y / 33.)) <
	       K * (1 + .07 * FMath::Sin(3 * a + 1) + .05 * FMath::Sin(5 * a + .4) + .03 * FMath::Sin(9 * a));
}

FVector ABWWorld::ToField(const FVector& Me) const
{
	if (FieldPath.IsEmpty() || InField(Me, .92f)) return PlaceAt(TEXT("field"));
	int32 Near = 0;
	for (int32 i = 1; i < FieldPath.Num(); ++i)
		if (FVector::DistSquared2D(Me, FieldPath[i]) < FVector::DistSquared2D(Me, FieldPath[Near])) Near = i;
	if (InField(Me, 1.15f)) return PlaceAt(TEXT("field"));
	return FVector::Dist2D(Me, FieldPath[Near]) > 600.f ? FieldPath[0] : FieldPath[FMath::Min(Near + 3, FieldPath.Num() - 1)];
}

void ABWWorld::Flatten(const FVector& At, const FVector& Dir)
{
	TrodAt = At;
	const FVector Side(-Dir.Y, Dir.X, 0);
	for (const auto& W : Lawn)
	{
		UInstancedStaticMeshComponent* C = W.Get();
		if (!C) continue;
		const int32 Was = Trod.Num();
		for (int32 i = 0, N = C->GetInstanceCount(); i < N; ++i)
		{
			FTransform T;
			C->GetInstanceTransform(i, T, true);
			const FVector D = T.GetLocation() - At;
			const double Along = D | Dir, Off = FMath::Abs(D | Side);
			if (Along < -160. || Along > 1500. || Off > 75. + FMath::Max(Along, 0.) * .24) continue;
			Trod.Add({C, i, T});
			FTransform Low = T;
			Low.SetScale3D(
			    T.GetScale3D() *
			    FVector(1.1, 1.1, FMath::GetMappedRangeValueClamped(FVector2D(120., 700.), FVector2D(.16, .62), Along)));
			C->UpdateInstanceTransform(i, Low, true, false, true);
		}
		if (Trod.Num() > Was) C->MarkRenderStateDirty();
	}
}

FString ABWWorld::Surface(const FVector& P) const
{
	const FVector B = Places[TEXT("cabin")].InverseTransformPosition(P);
	if (InSafeRoom(P) || (B.X > -330 && B.X < 560 && FMath::Abs(B.Y) < 245)) return TEXT("Wood");
	float D;
	TrailMetres(P, &D);
	return D < 180.f ? TEXT("Dirt") : TEXT("Leaf");
}

UStaticMeshComponent* ABWWorld::Prop(const TCHAR* Name, const FVector& At, float Yaw, bool bSolid, FVector Scale)
{
	UStaticMeshComponent* C = NewObject<UStaticMeshComponent>(this);
	C->SetMobility(EComponentMobility::Movable);
	C->SetStaticMesh(Mesh(Name));
	C->SetupAttachment(RootComponent);
	C->SetWorldLocationAndRotation(At, FRotator(0, Yaw, 0));
	C->SetWorldScale3D(Scale);
	C->SetCollisionProfileName(bSolid ? TEXT("BlockAll") : TEXT("NoCollision"));
	C->RegisterComponent();
	AddInstanceComponent(C);
	return C;
}

void ABWWorld::Scatter(const TCHAR* Key, const TArray<FString>& Meshes, float CullStart, float CullEnd, float WindDist,
                       bool bShadow, float BlockRadius, float CollRadius, const FVector2D& Shift)
{
	const TArray<TSharedPtr<FJsonValue>>* L;
	if (!Data.IsValid() || !Data->TryGetArrayField(Key, L))
	{
		UE_LOG(LogBirdwatch, Error, TEXT("No layout for %s"), Key);
		return;
	}
	TArray<TArray<FTransform>> T;
	T.SetNum(Meshes.Num());
	TArray<FTransform> Coll;
	for (const auto& V : *L)
	{
		const auto& A = V->AsArray();
		FVector P(A[0]->AsNumber(), A[1]->AsNumber(), A[2]->AsNumber());
		if (!Shift.IsZero()) // a second helping of undergrowth, kept off paths, clearings, water and walls
		{
			P = Ground(P + FVector(Shift, 0));
			float Off = 0.f;
			TrailMetres(P, &Off, 0.f, TrailLen);
			if (Off < 190.f || P.Z < WaterZ + 14.f || FMath::Max(FMath::Abs(P.X), FMath::Abs(P.Y)) > 25500.f) continue;
			bool bClear = true;
			for (const TPair<FString, FTransform>& Q : Places)
				bClear &=
				    Q.Key == TEXT("pond") || FVector::Dist2D(P, Q.Value.GetLocation()) > (Q.Key == TEXT("hide") ? 330.f : 640.f);
			if (!bClear) continue;
		}
		const float S = A[4]->AsNumber();
		const int32 R = (int32)A[5]->AsNumber();
		FQuat Q(FRotator(0, A[3]->AsNumber(), 0));
		if (CollRadius <= 0.f) // small things follow the slope
		{
			const float e = 60.f;
			const FVector Nrm =
			    FVector(Height(P.X - e, P.Y) - Height(P.X + e, P.Y), Height(P.X, P.Y - e) - Height(P.X, P.Y + e), 2 * e)
			        .GetSafeNormal();
			Q = FQuat::FindBetweenNormals(FVector::UpVector, Nrm) * Q;
		}
		T[R % Meshes.Num()].Add(FTransform(Q, P, FVector(S)));
		if (BlockRadius > 0.f) AddBlock(FVector2D(P), BlockRadius * S);
		if (CollRadius > 0.f && FMath::Max(FMath::Abs(P.X), FMath::Abs(P.Y)) < 19500.f)
			Coll.Add(
			    FTransform(FQuat::Identity, P + FVector(0, 0, 200), FVector(CollRadius * S / 50.f, CollRadius * S / 50.f, 5.f)));
	}
	const TArray<UInstancedStaticMeshComponent*> Made = Plant(Meshes, T, CullStart, CullEnd, WindDist, bShadow);
	if (FCString::Strcmp(Key, TEXT("sapling")) == 0)
	{
		Young.Reset();
		for (int32 k = 0; k < Made.Num(); ++k)
			for (int32 i = 0; i < T[k].Num(); ++i)
			{
				FYoung Y;
				Y.In = Made[k];
				Y.i = i;
				Y.At = T[k][i];
				Y.R = BlockRadius * T[k][i].GetScale3D().X;
				Young.Add(Y);
			}
	}
	if (Coll.Num())
	{
		UHierarchicalInstancedStaticMeshComponent* C = NewObject<UHierarchicalInstancedStaticMeshComponent>(this);
		C->SetMobility(EComponentMobility::Static);
		C->SetStaticMesh(LoadObject<UStaticMesh>(nullptr, TEXT("/Engine/BasicShapes/Cylinder.Cylinder")));
		C->SetupAttachment(RootComponent);
		C->SetCollisionProfileName(TEXT("BlockAll"));
		C->SetHiddenInGame(true);
		C->SetCastShadow(false);
		C->bAffectDistanceFieldLighting = false;
		C->SetVisibility(false);
		C->RegisterComponent();
		AddInstanceComponent(C);
		C->AddInstances(Coll, false, true);
	}
}

TArray<UInstancedStaticMeshComponent*> ABWWorld::Plant(const TArray<FString>& Meshes, const TArray<TArray<FTransform>>& T,
                                                       float CullStart, float CullEnd, float WindDist, bool bShadow)
{
	TArray<UInstancedStaticMeshComponent*> Out;
	for (int32 i = 0; i < Meshes.Num(); ++i)
	{
		UInstancedStaticMeshComponent* C = NewObject<UInstancedStaticMeshComponent>(this);
		C->SetMobility(EComponentMobility::Static);
		C->SetStaticMesh(Mesh(*(TEXT("SM_") + Meshes[i])));
		C->SetupAttachment(RootComponent);
		C->SetCollisionProfileName(TEXT("NoCollision"));
		C->SetCullDistances(CullStart, CullEnd);
		C->WorldPositionOffsetDisableDistance = (int32)WindDist;
		C->bEvaluateWorldPositionOffset = WindDist > 0.f;
		C->SetDefaultCustomPrimitiveDataFloat(0, WindDist); // the wind dies away before this distance, so nothing stops dead
		C->SetCastShadow(bShadow);
		C->bAffectDistanceFieldLighting = bShadow;
		C->RegisterComponent();
		AddInstanceComponent(C);
		C->AddInstances(T[i], false, true);
		Instances += T[i].Num();
		Out.Add(C);
	}
	return Out;
}

bool ABWWorld::Smash(const FVector& P, float Radius, const FVector& Dir)
{
	bool bAny = false;
	for (FYoung& Y : Young)
	{
		if (Y.Age >= 0.f || FVector::DistSquared2D(Y.At.GetLocation(), P) > FMath::Square(Radius + Y.R)) continue;
		UInstancedStaticMeshComponent* C = Y.In.Get();
		if (!C) continue;
		FTransform Gone = Y.At;
		Gone.SetScale3D(FVector(.001f));
		Gone.AddToTranslation(FVector(0, 0, -400));
		C->UpdateInstanceTransform(Y.i, Gone, true, true, true);
		const FVector2D At(Y.At.GetLocation());
		for (auto& G : Grid)
			G.Value.RemoveAll([&](const FBWBlock& B) { return FVector2D::DistSquared(B.C, At) < 1. && B.R < 40.f; });
		UStaticMeshComponent* F = NewObject<UStaticMeshComponent>(this);
		F->SetMobility(EComponentMobility::Movable);
		F->SetStaticMesh(C->GetStaticMesh());
		F->SetupAttachment(RootComponent);
		F->SetWorldTransform(Y.At);
		F->SetCollisionProfileName(TEXT("NoCollision"));
		F->RegisterComponent();
		AddInstanceComponent(F);
		Y.Down = F;
		const FVector D = (Dir + FMath::VRand() * .35f).GetSafeNormal2D();
		Y.Axis = FVector::CrossProduct(FVector::UpVector, D);
		Y.Age = 0.f;
		bAny = true;
	}
	return bAny;
}

void ABWWorld::Topple(float Dt)
{
	for (FYoung& Y : Young)
	{
		if (Y.Age < 0.f || Y.Age > 3.f) continue;
		Y.Age += Dt;
		UStaticMeshComponent* F = Y.Down.Get();
		if (!F) continue;
		// slow to start, then it comes down hard, bounces on its branches and lies still
		const float K = FMath::Pow(FMath::Clamp(Y.Age / .85f, 0.f, 1.f), 1.7f);
		const float After = FMath::Max(0.f, Y.Age - .85f),
		            Bounce = FMath::Exp(-After * 5.f) * FMath::Abs(FMath::Sin(After * 9.f)) * 7.f;
		const FQuat Q(Y.Axis, FMath::DegreesToRadians(84.f * K - Bounce));
		F->SetWorldLocationAndRotation(Y.At.GetLocation() - FVector(0, 0, 6.f * K), Q * Y.At.GetRotation());
	}
}

void ABWWorld::Spring(float Keep)
{
	TSet<UInstancedStaticMeshComponent*> Touched;
	for (int32 k = Trod.Num() - 1; k >= 0; --k)
	{
		const FTrod& T = Trod[k];
		if (Keep > 0.f && FVector::DistSquared2D(T.Was.GetLocation(), TrodAt) < Keep * Keep) continue;
		if (UInstancedStaticMeshComponent* C = T.In.Get())
		{
			C->UpdateInstanceTransform(T.i, T.Was, true, false, true);
			Touched.Add(C);
		}
		Trod.RemoveAtSwap(k);
	}
	for (UInstancedStaticMeshComponent* C : Touched) C->MarkRenderStateDirty();
}

void ABWWorld::Mend()
{
	Spring();
	for (FYoung& Y : Young)
	{
		if (Y.Age < 0.f) continue;
		Y.Age = -1.f;
		if (UInstancedStaticMeshComponent* C = Y.In.Get()) C->UpdateInstanceTransform(Y.i, Y.At, true, true, true);
		if (UStaticMeshComponent* F = Y.Down.Get())
		{
			RemoveInstanceComponent(F);
			F->DestroyComponent();
		}
		AddBlock(FVector2D(Y.At.GetLocation()), Y.R);
	}
}

// Grass, sedge and low herbs, laid where cover.bin says they would grow: thick in the light, thin under trees, none on the path.
void ABWWorld::Sward()
{
	TArray<uint8> Raw;
	if (!FFileHelper::LoadFileToArray(Raw, *(FPaths::ProjectContentDir() / TEXT("Data/cover.bin"))) ||
	    Raw.Num() != GridN * GridN * 3)
	{
		UE_LOG(LogBirdwatch, Error, TEXT("cover.bin missing or wrong size"));
		return;
	}
	auto At = [&](float X, float Y, int32 K)
	{
		const float x = FMath::Clamp(X / 100.f + Half, 0.f, GridN - 1.001f),
		            y = FMath::Clamp(Y / 100.f + Half, 0.f, GridN - 1.001f);
		const int32 i = (int32)x, j = (int32)y;
		auto V = [&](int32 a, int32 b) { return Raw[(a * GridN + b) * 3 + K] / 255.f; };
		return FMath::BiLerp(V(i, j), V(i + 1, j), V(i, j + 1), V(i + 1, j + 1), x - i, y - j);
	};
	const TArray<FString> Lawns = {TEXT("Sward_A"), TEXT("Sward_B"), TEXT("Sward_C"), TEXT("Sward_D")},
	                      Tall = {TEXT("Tussock_A"), TEXT("SeedGrass_A"), TEXT("Tussock_C"), TEXT("SeedGrass_B"),
						          TEXT("Tussock_B")},
	                      Low = {TEXT("Sorrel_A"), TEXT("Herb_A"), TEXT("Sorrel_B"), TEXT("Herb_B")};
	TArray<TArray<FTransform>> TL, TT, TH;
	TL.SetNum(Lawns.Num());
	TT.SetNum(Tall.Num());
	TH.SetNum(Low.Num());
	FRandomStream R(7711);
	// mark the ground within reach of the trail first: far cheaper than measuring every tuft against it
	constexpr float Step = 68.f, Coarse = 800.f, Reach = 4600.f;
	TSet<FIntPoint> Near;
	const int32 Span = FMath::CeilToInt(Reach / Coarse);
	for (const FVector& P : Trail)
		for (int32 a = -Span; a <= Span; ++a)
			for (int32 b = -Span; b <= Span; ++b)
				if (a * a + b * b <= Span * Span)
					Near.Add(FIntPoint(FMath::FloorToInt(P.X / Coarse) + a, FMath::FloorToInt(P.Y / Coarse) + b));
	const FVector Field = PlaceAt(TEXT("field"));
	for (int32 a = -6; a <= 6; ++a)
		for (int32 b = -6; b <= 6; ++b)
			Near.Add(FIntPoint(FMath::FloorToInt(Field.X / Coarse) + a, FMath::FloorToInt(Field.Y / Coarse) + b));
	// a bird that lives on the ground picks somewhere it can be seen
	TArray<FVector2D> Spots;
	for (const auto& V : Data->GetArrayField(TEXT("perches")))
	{
		const auto O = V->AsObject();
		bool b = false;
		if (!O->TryGetBoolField(TEXT("ground"), b) || !b) continue;
		const auto& A = O->GetArrayField(TEXT("pos"));
		Spots.Add(FVector2D(A[0]->AsNumber(), A[1]->AsNumber()));
	}
	const int32 Per = FMath::CeilToInt(Coarse / Step);
	for (const FIntPoint& C : Near)
		for (int32 n = 0; n < Per * Per; ++n)
		{
			const float X = (C.X + (n % Per + R.FRand()) / Per) * Coarse, Y = (C.Y + (n / Per + R.FRand()) / Per) * Coarse;
			if (FMath::Max(FMath::Abs(X), FMath::Abs(Y)) > 25000.f) continue;
			const FVector P = Ground(FVector(X, Y, 0));
			const bool bField = InField(P, 1.04f);
			const float G = bField ? FMath::Max(At(X, Y, 0), .90f) : At(X, Y, 0), Q = R.FRand(), Pick = R.FRand(),
			            Turn = R.FRand() * 360.f, Sz = R.FRand();
			const float e = 60.f;
			const FVector Nrm =
			    FVector(Height(X - e, Y) - Height(X + e, Y), Height(X, Y - e) - Height(X, Y + e), 2 * e).GetSafeNormal();
			const FQuat Face = FQuat::FindBetweenNormals(FVector::UpVector, Nrm) * FQuat(FRotator(0, Turn, 0));
			float Bare = 1.f; // how much grass may stand here
			for (const FVector2D& S : Spots)
				Bare = FMath::Min(Bare, FMath::GetMappedRangeValueClamped(FVector2D(45., 120.), FVector2D(.30, 1.),
				                                                          FVector2D::Distance(S, FVector2D(X, Y))));
			if (Q < G) // shorter and thinner towards the edge of a patch
				TL[(int32)(Pick * 3.999f)].Add(
				    FTransform(Face, P, FVector((.55f + .75f * G) * (.8f + .4f * Sz)) * FVector(1, 1, Bare)));
			else if (Bare > .9f && Q > 1.f - .30f * At(X, Y, 1))
				TH[(int32)(Pick * 3.999f)].Add(FTransform(Face, P, FVector(.8f + .5f * Sz)));
			if (bField && Bare > .8f) // nobody has walked on it for years: twice as thick
			{
				const FVector B = Ground(P + FVector(R.FRandRange(-40.f, 40.f), R.FRandRange(-40.f, 40.f), 0));
				TL[(int32)(R.FRand() * 3.999f)].Add(
				    FTransform(FQuat::FindBetweenNormals(FVector::UpVector, Nrm) * FQuat(FRotator(0, R.FRand() * 360.f, 0)), B,
					           FVector(1.f + .5f * R.FRand())));
			}
			if (R.FRand() < (bField ? .24f : .13f) * At(X, Y, 2) && Bare > .9f)
				TT[(int32)(Pick * 4.999f)].Add(FTransform(Face, P, FVector(.7f + .55f * Sz)));
		}
	this->Lawn.Reset();
	for (UInstancedStaticMeshComponent* C : Plant(Lawns, TL, 6500, 8000, 3000, true)) Lawn.Add(C);
	for (UInstancedStaticMeshComponent* C : Plant(Low, TH, 3500, 4500, 1900, true)) Lawn.Add(C);
	for (UInstancedStaticMeshComponent* C : Plant(Tall, TT, 8000, 10000, 3600, true)) Lawn.Add(C);
}

void ABWWorld::Build()
{
	LoadData();
	if (!Data.IsValid()) return;
	for (int32 i = 0; i < 8; ++i)
		for (int32 j = 0; j < 8; ++j)
		{
			UStaticMeshComponent* C = NewObject<UStaticMeshComponent>(this);
			const FString Name = FString::Printf(TEXT("Terrain/SM_T_%d_%d"), i, j);
			C->SetMobility(EComponentMobility::Static);
			C->SetStaticMesh(Mesh(*Name));
			C->SetupAttachment(RootComponent);
			C->SetCollisionProfileName(TEXT("BlockAll"));
			C->RegisterComponent();
			AddInstanceComponent(C);
		}
	// where a tree is drawn, something solid stands; its size is the trunk, not the crown
	Scatter(TEXT("pine"), {TEXT("Fir_A"), TEXT("Fir_B"), TEXT("Fir_C"), TEXT("Hemlock_B")}, 0, 0, 4000, true, 34, 30);
	Scatter(TEXT("leaf"), {TEXT("Leaf_A"), TEXT("Bare_A"), TEXT("Leaf_B"), TEXT("Fir_C"), TEXT("Bare_B")}, 0, 0, 4000, true, 32,
	        28);
	Scatter(TEXT("sapling"), {TEXT("FirYoung_A"), TEXT("FirYoung_B"), TEXT("FirYoung_C")}, 13000, 15000, 2200, true, 12, 0);
	Scatter(TEXT("shrub"), {TEXT("Bush_A"), TEXT("Bush_B"), TEXT("Bush_C")}, 9000, 11000, 2200, true, 0, 0);
	Scatter(TEXT("fern"), {TEXT("PFern_A"), TEXT("PFern_B"), TEXT("PFern_C"), TEXT("FFern_B")}, 11000, 14000, 2400, true, 0, 0);
	Scatter(TEXT("plant"), {TEXT("PFern_D"), TEXT("Tussock_B"), TEXT("PFern_B"), TEXT("Bush_D")}, 8000, 10500, 2400, true, 0, 0);
	Scatter(TEXT("cover"), {TEXT("Herb_A"), TEXT("PFern_A"), TEXT("PTwigs_B"), TEXT("Sorrel_A"), TEXT("PTwigs_C")}, 5000, 6500,
	        1800, true, 0, 0);
	// the woods close in as soon as you leave the path
	Scatter(TEXT("fern"), {TEXT("PFern_C"), TEXT("Tussock_A"), TEXT("PFern_B")}, 11000, 14000, 2400, true, 0, 0,
	        FVector2D(-140, 210));
	Scatter(TEXT("cover"), {TEXT("PFern_B"), TEXT("Sorrel_B"), TEXT("PTwigs_A"), TEXT("PFern_C")}, 5000, 6500, 1800, true, 0, 0,
	        FVector2D(-130, -150));
	Sward();
	Scatter(TEXT("reed"), {TEXT("Reed_A"), TEXT("Reed_B")}, 9000, 11000, 2200, true, 0, 0);
	Scatter(TEXT("rock"), {TEXT("PRock_A"), TEXT("PRock_B"), TEXT("PRock_C"), TEXT("PRock_D"), TEXT("PRock_E")}, 0, 0, 0, true,
	        58, 46);
	Scatter(TEXT("log"), {TEXT("PLog")}, 0, 0, 0, true, 70, 0);
	Scatter(TEXT("stump"), {TEXT("PStump")}, 0, 0, 0, true, 34, 30);
	Scatter(TEXT("debris"), {TEXT("PTwigs_A"), TEXT("PRoots_A"), TEXT("PTwigs_B"), TEXT("PTwigs_C"), TEXT("PRoots_B")}, 3500,
	        4500, 0, false, 0, 0);
	Scatter(TEXT("flower"), {TEXT("Flower_A"), TEXT("Flower_B"), TEXT("Flower_C"), TEXT("Flower_D")}, 9000, 11000, 3000, true, 0,
	        0);
	// what is left of a fence in the field
	{
		const auto& Posts = Data->GetArrayField(TEXT("fence"));
		for (int32 i = 0; i + 1 < Posts.Num(); ++i)
		{
			const auto &A = Posts[i]->AsArray(), &B = Posts[i + 1]->AsArray();
			if (A[3]->AsNumber() < 0) continue; // a gap
			const FVector P = Ground(FVector(A[0]->AsNumber(), A[1]->AsNumber(), 0)),
			              Q = Ground(FVector(B[0]->AsNumber(), B[1]->AsNumber(), 0));
			// a panel from each end, so there is a post wherever a bird may want one
			const FVector Mid = Ground((P + Q) * .5);
			for (const FVector& End : {P, Q})
				Prop(TEXT("SM_Fence"), End, 0)
				    ->SetWorldRotation(FRotationMatrix::MakeFromYZ((End - Mid).GetSafeNormal(), FVector::UpVector).Rotator());
			for (float t = 0.f; t <= 1.f; t += .2f) AddBlock(FVector2D(FMath::Lerp(P, Q, t)), 16);
		}
	}
	// one old maple left standing in the middle
	const FVector Lone = Ground(PlaceAt(TEXT("fieldtree")));
	Prop(TEXT("SM_Bare_A"), Lone, PlaceYaw(TEXT("fieldtree")), false);
	AddBlock(FVector2D(Lone), 34);
	const FVector Pond = PlaceAt(TEXT("pond"));
	UStaticMeshComponent* W = NewObject<UStaticMeshComponent>(this);
	W->SetMobility(EComponentMobility::Static);
	W->SetStaticMesh(LoadObject<UStaticMesh>(nullptr, TEXT("/Engine/BasicShapes/Plane.Plane")));
	W->SetupAttachment(RootComponent);
	W->SetWorldLocation(FVector(Pond.X, Pond.Y, WaterZ));
	W->SetWorldScale3D(FVector(62, 42, 1));
	W->SetMaterial(0, LoadObject<UMaterialInterface>(nullptr, TEXT("/Game/Mat/M_Water.M_Water")));
	W->SetCollisionProfileName(TEXT("NoCollision"));
	W->SetCastShadow(false);
	W->RegisterComponent();
	AddInstanceComponent(W);
	for (float A = 0; A < 360.f; A += 4.f)
		AddBlock(FVector2D(Pond.X + FMath::Cos(FMath::DegreesToRadians(A)) * 2250,
		                   Pond.Y + FMath::Sin(FMath::DegreesToRadians(A)) * 1400),
		         90); // nobody wades in
	Buildings();
	Trailhead();
	Camp();
	const TArray<TSharedPtr<FJsonValue>>& PL = Data->GetArrayField(TEXT("perches"));
	int32 k = 0;
	for (const auto& V : PL)
	{
		const TSharedPtr<FJsonObject> O = V->AsObject();
		const auto& A = O->GetArrayField(TEXT("pos"));
		const FVector P = Ground(FVector(A[0]->AsNumber(), A[1]->AsNumber(), 0));
		const float Yaw = A[3]->AsNumber();
		FBWPerch Q;
		Q.Species = O->GetStringField(TEXT("species"));
		Q.Trail = O->GetNumberField(TEXT("trail"));
		O->TryGetBoolField(TEXT("ground"), Q.bGround);
		FString On;
		O->TryGetStringField(TEXT("on"), On);
		Q.On = Q.bGround                ? EBWOn::Ground
		       : On == TEXT("water")    ? EBWOn::Water
		       : On == TEXT("shallows") ? EBWOn::Shallows
		       : On == TEXT("air")      ? EBWOn::Air
		                                : EBWOn::Perch;
		if (Q.On != EBWOn::Perch || On == TEXT("post"))
		{
			Q.Location = Q.On == EBWOn::Water ? FVector(P.X, P.Y, WaterZ)
			                                  : P + FVector(0, 0,
			                                                On == TEXT("post")   ? 118.f
			                                                : Q.On == EBWOn::Air ? 260.f
			                                                                     : 0.f);
			Q.Yaw = Yaw;
			Perches.Add(Q);
			continue;
		}
		const bool bFeeder = Q.Species == TEXT("chickadee") || Q.Species == TEXT("goldfinch");
		const bool bA = k++ % 2 == 0;
		// face the branch towards the trail so the bird is seen side-on
		const FVector T = TrailPoint(Q.Trail);
		const float Face = (T - P).Rotation().Yaw + (bFeeder ? 0.f : 60.f);
		Prop(bFeeder ? TEXT("SM_Feeder") : bA ? TEXT("SM_Snag_A") : TEXT("SM_Snag_B"), P, Face, false);
		AddBlock(FVector2D(P), 14);
		const FVector Off = bFeeder ? FVector(21.5, 6, 182.6) : bA ? FVector(-3.5, -45.3, 202.4) : FVector(-4.4, -45.4, 169.5);
		Q.Location = P + FRotator(0, Face, 0).RotateVector(Off);
		Q.Yaw = Face + (bFeeder ? 90.f : 0.f) + (k % 3 - 1) * 9.f;
		Perches.Add(Q);
	}
	UE_LOG(LogBirdwatch, Display, TEXT("Valley built: %d plants and rocks, %d perches, trail %.0f m"), Instances, Perches.Num(),
	       TrailLen);
}
