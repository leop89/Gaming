@echo off
cd /d "%~dp0"
call npm install
call npm run build
call npm test
start "" dist\mecha-kaiju.html
pause
