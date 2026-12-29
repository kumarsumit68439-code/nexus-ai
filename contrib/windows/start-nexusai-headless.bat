@echo off
setlocal
title NexusAI Server (Headless Mode)
cd /d "%~dp0..\.."

set NEXUSAI_HEADLESS=1
set NEXUSAI_DISABLE_BACKGROUND_SERVICES=true

echo Starting NexusAI in Headless Mode on http://localhost:20128 ...
echo Proxy endpoints (/v1/*) are active. Dashboard is disabled.
echo Background services are off: no connection recovery, quota refresh, sync jobs,
echo retention cleanup or scheduled VACUUM. See contrib\windows\README.md.
echo Leave this window open. Close it to stop the server.
echo.
call npm run dev
if errorlevel 1 (
    echo.
    echo The server exited with an error.
    echo.
)
endlocal
pause
