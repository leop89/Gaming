@echo off
call "%~dp0Tools\env.bat"
title Birdwatch - automatic checks
echo Running the automatic checks...
"%UE%\Engine\Binaries\Win64\UnrealEditor-Cmd.exe" "%PROJ%" -ExecCmds="Automation RunTests Birdwatch;Quit" -unattended -nullrhi -nosplash -nosound -nopause -stdout > "%ROOT%\Logs\tests_full.txt" 2>&1
findstr /C:"Test Completed" /C:"Error: " /C:"TEST COMPLETE" /C:"Fatal" "%ROOT%\Logs\tests_full.txt" > "%ROOT%\Logs\tests.txt"
echo DONE >> "%ROOT%\Logs\tests.txt"
