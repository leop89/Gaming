@echo off
call "%~dp0Tools\env.bat"
title Birdwatch - photographing every screen
if not exist "%ROOT%\Shots" mkdir "%ROOT%\Shots"
if exist "%ROOT%\Shots\shots_done.txt" del "%ROOT%\Shots\shots_done.txt"
set "ONLY="
if exist "%ROOT%\Tools\shots_only.txt" set /p ONLY=<"%ROOT%\Tools\shots_only.txt"
set "EXE=%ROOT%\Game\Windows\Birdwatch\Binaries\Win64\Birdwatch-Win64-Shipping.exe"
if exist "%EXE%" (
  "%EXE%" -windowed -ResX=1920 -ResY=1080 -BWShots -BWQuality=2 %ONLY% -BWOut="%ROOT%\Shots" -unattended
  if not exist "%ROOT%\Shots\Low" mkdir "%ROOT%\Shots\Low"
  "%EXE%" -windowed -ResX=1920 -ResY=1080 -BWShots -BWQuality=0 -BWOnly=1 -BWOut="%ROOT%\Shots\Low" -unattended
) else (
  "%UE%\Engine\Binaries\Win64\UnrealEditor.exe" "%PROJ%" -game -windowed -ResX=1920 -ResY=1080 -BWShots %ONLY% -BWOut="%ROOT%\Shots" -unattended -nosplash -abslog="%ROOT%\Logs\shots_log.txt"
)
