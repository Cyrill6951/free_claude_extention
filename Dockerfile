@echo off
chcp 65001 >nul
title Free Claude Code — меню
:menu
cls
echo ================================================
echo            Free Claude Code — меню
echo ================================================
echo.
echo   УСТАНОВКА
echo     1) Установить Claude Code + Router
echo     2) Задать API-ключи
echo     3) Установить OpenCode
echo.
echo   ЗАПУСК
echo     4) Claude Code через роутер (с fallback)
echo     5) Прямое подключение (OpenRouter)
echo     6) Cerebras (1M токенов/день)
echo     7) Groq (быстро)
echo     8) Together AI
echo     9) NVIDIA NIM (100+ моделей)
echo    10) Бесплатный Claude (GitHub Models)
echo    11) OpenCode
echo    12) VS Code + Claude Code
echo.
echo    13) Открыть шпаргалку (CHEATSHEET.md)
echo     0) Выход
echo.
set /p choice="Выбор: "

if "%choice%"=="1" call "%~dp0scripts\1-install.bat" & goto menu
if "%choice%"=="2" call "%~dp0scripts\2-set-key.bat" & goto menu
if "%choice%"=="3" call "%~dp0scripts\install-opencode.bat" & goto menu
if "%choice%"=="4" call "%~dp0scripts\start-ccr.bat" & goto menu
if "%choice%"=="5" call "%~dp0scripts\start-direct.bat" & goto menu
if "%choice%"=="6" call "%~dp0scripts\start-cerebras.bat" & goto menu
if "%choice%"=="7" call "%~dp0scripts\start-groq.bat" & goto menu
if "%choice%"=="8" call "%~dp0scripts\start-together.bat" & goto menu
if "%choice%"=="9" call "%~dp0scripts\start-nvidia.bat" & goto menu
if "%choice%"=="10" call "%~dp0scripts\start-claude-free.bat" & goto menu
if "%choice%"=="11" call "%~dp0scripts\start-opencode.bat" & goto menu
if "%choice%"=="12" call "%~dp0scripts\code-vscode.bat" & goto menu
if "%choice%"=="13" start "" "%~dp0CHEATSHEET.md" & goto menu
if "%choice%"=="0" exit /b 0
goto menu
