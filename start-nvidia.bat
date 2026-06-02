@echo off
chcp 65001 >nul
title Free Claude Code - бесплатный Claude (GitHub Models)
echo ============================================
echo   Claude Code на БЕСПЛАТНОМ Claude
echo   (через GitHub Models, с суточным лимитом)
echo ============================================
echo.

if "%GITHUB_TOKEN%"=="" (
    echo [ОШИБКА] GITHUB_TOKEN не задан.
    echo Создай токен: https://github.com/settings/tokens
    echo Затем запусти 2-set-key.bat и вставь его в поле GitHub.
    pause
    exit /b 1
)

set "ANTHROPIC_BASE_URL=https://models.github.ai/inference"
set "ANTHROPIC_API_KEY=%GITHUB_TOKEN%"
set "ANTHROPIC_MODEL=anthropic/claude-3.5-sonnet"
set "ANTHROPIC_SMALL_FAST_MODEL=openai/gpt-4o-mini"

echo Модель: %ANTHROPIC_MODEL% (бесплатно через GitHub Models)
echo ВНИМАНИЕ: у GitHub Models есть суточные лимиты запросов.
echo.
call claude

pause
