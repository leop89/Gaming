@echo off
set "ROOT=%~dp0.."
for %%I in ("%ROOT%") do set "ROOT=%%~fI"
set "UE=%USERPROFILE%\Epic Games\UE_5.9"
if not exist "%UE%\Engine\Build\BatchFiles\Build.bat" set "UE=%ProgramFiles%\Epic Games\UE_5.9"
set "PROJ=%ROOT%\Birdwatch.uproject"
if not exist "%ROOT%\Logs" mkdir "%ROOT%\Logs"
rem close an automatic player left over from an earlier run (only ones started with -BWBot)
powershell -NoProfile -Command "Get-CimInstance Win32_Process | Where-Object { $_.Name -like '*nreal*' -or $_.Name -like 'Birdwatch*' } | Where-Object { $_.CommandLine -like '*Birdwatch* -BWBot=*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }"
if exist "%ROOT%\Incoming\*.zip" (
  for %%Z in ("%ROOT%\Incoming\*.zip") do (
    tar -xf "%%Z" -C "%ROOT%" && del "%%Z"
  )
)
