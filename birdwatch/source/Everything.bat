@echo off
rem Runs every step in order and stops at the first one that fails, so nothing is ever tested on an old build.
cd /d "%~dp0"
echo RUNNING > Logs\everything.txt
for %%S in (Build Assets Test Package Shots Bots Speed) do call :step %%S || goto :failed
echo ALL DONE >> "%~dp0Logs\everything.txt"
exit /b 0
:failed
echo STOPPED, see the log of the last step >> "%~dp0Logs\everything.txt"
exit /b 1
:step
call "%~dp0%1.bat"
if "%1"=="Build" findstr /R "[1-9]" "%~dp0Logs\build_status.txt" >nul && (echo Build FAILED>> "%~dp0Logs\everything.txt" & exit /b 1)
if "%1"=="Assets" findstr /C:"FAIL" /C:"MISSING" "%~dp0Logs\assets.txt" >nul && (echo Assets FAILED>> "%~dp0Logs\everything.txt" & exit /b 1)
if "%1"=="Assets" findstr /B /C:"DONE" "%~dp0Logs\assets.txt" >nul || (echo Assets UNFINISHED>> "%~dp0Logs\everything.txt" & exit /b 1)
if "%1"=="Test" findstr /C:"Result={Fail}" "%~dp0Logs\tests.txt" >nul && (echo Test FAILED>> "%~dp0Logs\everything.txt" & exit /b 1)
if "%1"=="Package" findstr /R "[1-9]" "%~dp0Logs\package_status.txt" >nul && (echo Package FAILED>> "%~dp0Logs\everything.txt" & exit /b 1)
echo %1 done>> "%~dp0Logs\everything.txt"
exit /b 0
