@echo off
call "%~dp0Tools\env.bat"
title Birdwatch - reading City Sample props and Frostscape ground
set "S=%USERPROFILE%\Epic Games\RAMPAGE\Content"
set "D=%ROOT%\Content"
set "O=/NJH /NJS /NP /XO"
robocopy "%S%\Vehicle\vehTruck_vehicle04\Mesh" "%D%\Vehicle\vehTruck_vehicle04\Mesh" SM_vehTruck_vehicle04.uasset %O%
robocopy "%S%\Vehicle\vehTruck_vehicle04\Mesh\Transparent" "%D%\Vehicle\vehTruck_vehicle04\Mesh\Transparent" SM_All_Trans_vehTruck_vehicle04.uasset %O%
robocopy "%S%\Vehicle\vehTruck_vehicle04\Texture" "%D%\Vehicle\vehTruck_vehicle04\Texture" *.uasset %O%
robocopy "%S%\Vehicle\vehTruck_vehicle04\Material" "%D%\Vehicle\vehTruck_vehicle04\Material" *.uasset /S %O%
for %%K in (Kit_Tree_Maple_Sugar Kit_Tree_Maple_Red Kit_Tree_Birch) do robocopy "%S%\Prop\%%K" "%D%\Prop\%%K" *.uasset /S %O%
for %%K in (Wooden_Chair_ukikdggbw Wooden_Pallet_00 Plastic_Drum_00 Oil_Containers_Pack_tlzkdilva_3d Wooden_Cable_Reel_uldhdhdva Electrical_Box_00) do robocopy "%S%\Megascans\3D_Assets\%%K" "%D%\Megascans\3D_Assets\%%K" *.uasset %O%
for %%K in (Scratched_Painted_Steel_00 Brushed_Metal Worn_Green_Metal_00 Gravel_Pebbledash_ugzmbcrn_2K_surface_ms Plastic_01 Metal_Painted_01) do robocopy "%S%\Megascans\Surfaces\%%K" "%D%\Megascans\Surfaces\%%K" *.uasset %O%
robocopy "%S%\Megascans\Surfaces\Rubber" "%D%\Megascans\Surfaces\Rubber" *.uasset %O%
for %%K in (Metal_Corrugated_ulmhfanew Wood_Plank_veggchvew Metal_Painted_vdpncdn) do robocopy "%S%\Megascans\Surfaces\Rubber\%%K" "%D%\Megascans\Surfaces\Rubber\%%K" *.uasset %O%
if not exist "%ROOT%\Scan" mkdir "%ROOT%\Scan"
"%UE%\Engine\Binaries\Win64\UnrealEditor-Cmd.exe" "%PROJ%" -run=pythonscript -script="%ROOT%\Tools\scan_assets.py" -unattended -nosplash -nopause -AllowCommandletRendering -stdout > "%ROOT%\Logs\scan_run.txt" 2>&1
