@echo off
rem NexusAI — launch Claude Code pointed at the local NexusAI server (Windows).
rem Wraps `nexusai launch` from the source checkout so no global install is needed.
rem
rem Usage:  launch-claude.bat [project-folder] [nexusai launch args...]
rem   - From a terminal inside your project: launch-claude.bat            (opens here)
rem   - Double-click: prompts for the project folder (Enter = current folder)
rem Claude Code is started in the PROJECT folder, never in the NexusAI checkout —
rem otherwise it loads this repo's CLAUDE.md/AGENTS.md (~60k chars) into every session.
setlocal enabledelayedexpansion
title Claude Code via NexusAI
set "NEXUSAI_ROOT=%~dp0..\.."

if exist "%~1\" (
  cd /d "%~1"
  shift
) else (
  set "PROJ="
  set /p "PROJ=Project folder (Enter = current: %CD%): "
  if not "!PROJ!"=="" cd /d "!PROJ!"
)

set "ARGS="
:collect
if "%~1"=="" goto run
set "ARGS=!ARGS! %1"
shift
goto collect

:run
node "%NEXUSAI_ROOT%\bin\nexusai.mjs" launch!ARGS!
endlocal
pause
