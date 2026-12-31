@echo off
cd /d "%~dp0"
call npm test || goto end
call npm run build || goto end
start "" "dist\lantern-beasts.html"
:end
pause
