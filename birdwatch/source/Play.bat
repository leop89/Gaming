@echo off
call "%~dp0Tools\env.bat"
if exist "%ROOT%\Game\Windows\Birdwatch.exe" (
  start "" "%ROOT%\Game\Windows\Birdwatch.exe"
) else (
  echo The finished game has not been packaged yet. Starting the development version...
  start "" "%UE%\Engine\Binaries\Win64\UnrealEditor.exe" "%PROJ%" -game
)
