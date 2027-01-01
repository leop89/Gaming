@echo off
call "%~dp0Tools\env.bat"
title Birdwatch - 100 automatic players
echo Automatic players are working through 100 games. No window appears; this takes a while.
set "EXE=%ROOT%\Game\Windows\Birdwatch\Binaries\Win64\Birdwatch-Win64-Shipping.exe"
if exist "%EXE%" (
  "%EXE%" -BWBot=100 -BWOut="%ROOT%\Logs" -nullrhi -nosound -unattended -benchmark -fps=30 -UseFixedTimeStep
) else (
  "%UE%\Engine\Binaries\Win64\UnrealEditor.exe" "%PROJ%" -game -BWBot=12 -BWOut="%ROOT%\Logs" -nullrhi -nosound -unattended -benchmark -fps=30 -UseFixedTimeStep -abslog="%ROOT%\Logs\bots_log.txt"
)
echo EXIT %ERRORLEVEL% > "%ROOT%\Logs\bots_status.txt"
