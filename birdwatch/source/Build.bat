@echo off
call "%~dp0Tools\env.bat"
title Birdwatch - building
echo Building Birdwatch. This window closes itself when finished.
echo RUNNING > "%ROOT%\Logs\build_status.txt"
call "%UE%\Engine\Build\BatchFiles\Build.bat" Birdwatch Win64 Development -Project="%PROJ%" -WaitMutex > "%ROOT%\Logs\build.txt" 2>&1
echo GAME %ERRORLEVEL% > "%ROOT%\Logs\build_status.txt"
call "%UE%\Engine\Build\BatchFiles\Build.bat" BirdwatchEditor Win64 Development -Project="%PROJ%" -WaitMutex -NoHotReload > "%ROOT%\Logs\build_editor.txt" 2>&1
echo EDITOR %ERRORLEVEL% >> "%ROOT%\Logs\build_status.txt"
