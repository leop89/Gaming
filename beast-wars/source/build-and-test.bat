@echo off
cd /d "%~dp0"
call npm test || goto end
call npm run build || goto end
start "" "dist\beast-wars.html"
:end
pause
