@echo off
title Cosnova Limited - Mobile Preview Server
echo ========================================================
echo   Launching Cosnova Limited Mobile Preview Server
echo ========================================================
echo.
echo Local PC Link:     http://localhost:8080
echo Mobile Phone Link: http://192.168.86.24:8080
echo.
echo Ensure your mobile phone is connected to the same Wi-Fi.
echo Press Ctrl+C in this window anytime to stop the server.
echo ========================================================
echo.
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0serve.ps1" -Port 8080
pause
