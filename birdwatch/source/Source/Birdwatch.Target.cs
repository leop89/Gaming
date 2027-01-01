using UnrealBuildTool;
public class BirdwatchTarget : TargetRules
{
	public BirdwatchTarget(TargetInfo Target) : base(Target)
	{
		Type = TargetType.Game;
		DefaultBuildSettings = BuildSettingsVersion.Latest;
		IncludeOrderVersion = EngineIncludeOrderVersion.Latest;
		ExtraModuleNames.Add("Birdwatch");
	}
}
