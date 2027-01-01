@echo off
title Birdwatch - stream to a friend
cd /d "%~dp0Stream"
if exist node.exe goto go
rem the small program that runs the page server; RAMPAGE already has it, so take a copy
if exist "%USERPROFILE%\Epic Games\RAMPAGE\Stream\node.exe" copy "%USERPROFILE%\Epic Games\RAMPAGE\Stream\node.exe" node.exe >nul
if exist node.exe goto go
echo Streaming needs Node.js (87 MB, free, from nodejs.org).
choice /M "Download it now"
if errorlevel 2 exit /b 1
curl.exe -L --fail -o node.part https://nodejs.org/dist/v22.23.5/win-x64/node.exe || goto bad
certutil -hashfile node.part SHA256 | findstr /i /c:"247e9693d316da9857e44990e5e11709f596f18112251b8026ec6eed80bdf38a" >nul || goto bad
ren node.part node.exe
:go
node.exe stream.js %*
echo.
echo Streaming has stopped.
timeout /t 5 >nul
exit /b 0
:bad
echo The download did not work, so nothing was started.
pause
exit /b 1
