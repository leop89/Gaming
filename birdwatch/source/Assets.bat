@echo off
call "%~dp0Tools\env.bat"
title Birdwatch - building models, materials and sounds
echo Building Birdwatch's models, materials and sounds. The first run takes a while.
set "SRC=%USERPROFILE%\Epic Games\RAMPAGE\Content\Megascans"
set "DST=%ROOT%\Content\Megascans"
if not exist "%DST%\Surfaces\Rust_01" (
  robocopy "%SRC%\Surfaces\Wooden_Planks_tixjedrbw" "%DST%\Surfaces\Wooden_Planks_tixjedrbw" Albedo_4K__tixjedrbw.uasset Normal_4K__tixjedrbw.uasset /NJH /NJS
  robocopy "%SRC%\3D_Assets\Mossy_Rock_ulldfii" "%DST%\3D_Assets\Mossy_Rock_ulldfii" S_Mossy_Rock_ulldfii_lod3_Var1.uasset T_Mossy_Rock_ulldfii_2K_D.uasset T_Mossy_Rock_ulldfii_2K_N.uasset /NJH /NJS
  robocopy "%SRC%\Surfaces\Rust_01" "%DST%\Surfaces\Rust_01" tj1jfgkg_2K_Albedo.uasset tj1jfgkg_2K_Normal.uasset /NJH /NJS
)
set PASS=0
:again
set /a PASS+=1
echo Pass %PASS%...
"%UE%\Engine\Binaries\Win64\UnrealEditor-Cmd.exe" "%PROJ%" -run=pythonscript -script="%ROOT%\Tools\build_assets.py" -unattended -nosplash -nopause -AllowCommandletRendering -stdout > "%ROOT%\Logs\assets_run.txt" 2>&1
findstr /B /C:"DONE" "%ROOT%\Logs\assets.txt" > nul && goto done
if %PASS% LSS 24 goto again
:done
