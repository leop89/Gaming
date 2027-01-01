using UnrealBuildTool;
public class BirdwatchEditorTarget : TargetRules
{
	public BirdwatchEditorTarget(TargetInfo Target) : base(Target)
	{
		Type = TargetType.Editor;
		DefaultBuildSettings = BuildSettingsVersion.Latest;
		IncludeOrderVersion = EngineIncludeOrderVersion.Latest;
		ExtraModuleNames.Add("Birdwatch");
	}
}
