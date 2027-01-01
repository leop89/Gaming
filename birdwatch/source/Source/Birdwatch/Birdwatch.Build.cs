using UnrealBuildTool;
public class Birdwatch : ModuleRules
{
	public Birdwatch(ReadOnlyTargetRules Target) : base(Target)
	{
		PCHUsage = PCHUsageMode.UseExplicitOrSharedPCHs;
		PublicDependencyModuleNames.AddRange(new string[] {
			"Core", "CoreUObject", "Engine", "InputCore", "Slate", "SlateCore", "UMG",
			"Json", "JsonUtilities", "RenderCore", "RHI", "ApplicationCore", "ImageWrapper" });
		PublicIncludePaths.Add(ModuleDirectory);
	}
}
