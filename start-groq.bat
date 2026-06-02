@echo off
chcp 65001 >nul
title Free Claude Code - Cerebras (1M токенов/день)
echo ============================================
echo   Claude Code через Cerebras (очень быстро, 1M/день)
echo ============================================
echo.

if "%CEREBRAS_API_KEY%"=="" (
    echo [ОШИБКА] CEREBRAS_API_KEY не задан. Запусти 2-set-key.bat и вставь ключ Cerebras.
    echo Ключ бесплатно: https://cloud.cerebras.ai
    pause
    exit /b 1
)

set "ANTHROPIC_BASE_URL=https://api.cerebras.ai/v1"
set "ANTHROPIC_API_KEY=%CEREBRAS_API_KEY%"
set "ANTHROPIC_MODEL=llama-3.3-70b"
set "ANTHROPIC_SMALL_FAST_MODEL=llama-3.3-70b"

echo Модель: %ANTHROPIC_MODEL%
echo ВНИМАНИЕ: на бесплатном тарифе контекст ограничен ~8192 токенами.
echo.
call claude

pause
