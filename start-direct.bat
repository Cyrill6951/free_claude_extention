@echo off
chcp 65001 >nul
title Free Claude Code - Запуск (Router)
echo ============================================
echo   Запуск Claude Code через Router (бесплатно)
echo ============================================
echo.

if "%OPENROUTER_API_KEY%"=="" (
    echo [ВНИМАНИЕ] Переменная OPENROUTER_API_KEY пуста.
    echo Запусти 2-set-key.bat и перезапусти это окно.
    echo.
    pause
)

REM Копируем конфиг в домашний каталог, если его там ещё нет
if not exist "%USERPROFILE%\.claude-code-router\config.json" (
    echo Копирую config.json в %USERPROFILE%\.claude-code-router\ ...
    if not exist "%USERPROFILE%\.claude-code-router" mkdir "%USERPROFILE%\.claude-code-router"
    copy /Y "%~dp0..\.claude-code-router\config.json" "%USERPROFILE%\.claude-code-router\config.json" >nul
)

echo Запускаю роутер...
call ccr restart
echo.
echo Открываю Claude Code (через роутер)...
echo Подсказка: смени модель командой  /model openrouter,qwen/qwen3-coder:free
echo.
call ccr code

pause
