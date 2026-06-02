@echo off
chcp 65001 >nul
title Free Claude Code - Прямое подключение (OpenRouter)
echo ============================================
echo   Claude Code напрямую через OpenRouter
echo ============================================
echo.

if "%OPENROUTER_API_KEY%"=="" (
    echo [ОШИБКА] OPENROUTER_API_KEY не задан. Запусти 2-set-key.bat и перезапусти окно.
    pause
    exit /b 1
)

REM Можно поменять модель ниже на любую :free с поддержкой инструментов
set "ANTHROPIC_BASE_URL=https://openrouter.ai/api/v1"
set "ANTHROPIC_API_KEY=%OPENROUTER_API_KEY%"
set "ANTHROPIC_MODEL=deepseek/deepseek-chat-v3-0324:free"
set "ANTHROPIC_SMALL_FAST_MODEL=qwen/qwen3-coder:free"

echo Модель: %ANTHROPIC_MODEL%
echo.
call claude

pause
