@echo off
chcp 65001 >nul
title Free Claude Code - Together AI
echo ============================================
echo   Claude Code через Together AI
echo ============================================
echo.

if "%TOGETHER_API_KEY%"=="" (
    echo [ОШИБКА] TOGETHER_API_KEY не задан. Запусти 2-set-key.bat и вставь ключ Together.
    echo Ключ: https://api.together.xyz/settings/api-keys
    pause
    exit /b 1
)

set "ANTHROPIC_BASE_URL=https://api.together.xyz/v1"
set "ANTHROPIC_API_KEY=%TOGETHER_API_KEY%"
set "ANTHROPIC_MODEL=meta-llama/Llama-3.3-70B-Instruct-Turbo"
set "ANTHROPIC_SMALL_FAST_MODEL=meta-llama/Llama-3.3-70B-Instruct-Turbo"

echo Модель: %ANTHROPIC_MODEL%
echo.
call claude

pause
