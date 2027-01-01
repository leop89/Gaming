@echo off
title Birdwatch - free models from Poly Haven
if exist "%~dp0Stream\node.exe" goto go
echo Start "Stream to a friend.bat" once first: it brings in the small program this needs.
pause
exit /b 1
:go
"%~dp0Stream\node.exe" "%~dp0Tools\get_free.js"
timeout /t 5 >nul
