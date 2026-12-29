@echo off
setlocal
title NexusAI Server (Production Mode)
cd /d "%~dp0..\.."

echo Starting NexusAI in Production Mode on http://localhost:20128 ...
echo Leave this window open. Close it to stop the server.
echo.
call npm run start:fast
if errorlevel 1 (
    echo.
    echo The server exited with an error.
    echo If this checkout has not been built yet, run first: npm run build:fast
    echo Or use start-nexusai-light.bat, which does not need a build.
    echo.
)
endlocal
pause
