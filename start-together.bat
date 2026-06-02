@echo off
chcp 65001 >nul
title Free Claude Code - Groq (быстро)
echo ============================================
echo   Claude Code через Groq (очень быстрый inference)
echo ============================================
echo.

if "%GROQ_API_KEY%"=="" (
    echo [ОШИБКА] GROQ_API_KEY не задан. Запусти 2-set-key.bat и вставь ключ Groq.
    pause
    exit /b 1
)

set "ANTHROPIC_BASE_URL=https://api.groq.com/openai/v1"
set "ANTHROPIC_API_KEY=%GROQ_API_KEY%"
set "ANTHROPIC_MODEL=llama-3.3-70b-versatile"
set "ANTHROPIC_SMALL_FAST_MODEL=llama-3.1-8b-instant"

echo Модель: %ANTHROPIC_MODEL%
echo.
call claude

pause
