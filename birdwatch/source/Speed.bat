@echo off
call "%~dp0Tools\env.bat"
title Birdwatch - measuring speed in the busiest fight
set "EXE=%ROOT%\Game\Windows\Birdwatch\Binaries\Win64\Birdwatch-Win64-Shipping.exe"
for %%Q in (0 1 2 3) do (
  if exist "%EXE%" (
    start /wait "" "%EXE%" -BWPerf -BWQuality=%%Q -BWOut="%ROOT%\Logs" -unattended
  ) else (
    start /wait "" "%UE%\Engine\Binaries\Win64\UnrealEditor.exe" "%PROJ%" -game -fullscreen -ResX=1920 -ResY=1080 -BWPerf -BWQuality=%%Q -BWOut="%ROOT%\Logs" -unattended -nosplash
  )
)
