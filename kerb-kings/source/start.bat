@echo off
cd /d "%~dp0"
call npm install
call npm run build
start http://localhost:8080
call npm start
pause
