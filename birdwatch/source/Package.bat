@echo off
call "%~dp0Tools\env.bat"
title Birdwatch - packaging the finished game
echo Packaging Birdwatch into the Game folder. This takes a while.
echo RUNNING > "%ROOT%\Logs\package_status.txt"
call "%UE%\Engine\Build\BatchFiles\RunUAT.bat" BuildCookRun -project="%PROJ%" -noP4 -utf8output -platform=Win64 -clientconfig=Shipping -build -cook -stage -pak -iostore -compressed -prereqs -nodebuginfo -archive -archivedirectory="%ROOT%\Game" > "%ROOT%\Logs\package.txt" 2>&1
echo EXIT %ERRORLEVEL% > "%ROOT%\Logs\package_status.txt"
