@echo off
chcp 65001 >nul
title Free Claude Code - Установка
echo ============================================
echo   Установка Claude Code + Claude Code Router
echo ============================================
echo.

where node >nul 2>nul
if errorlevel 1 (
    echo [ОШИБКА] Node.js не найден.
    echo Установи Node.js LTS с https://nodejs.org и запусти этот файл снова.
    echo.
    pause
    exit /b 1
)

echo [1/2] Устанавливаю npm-пакеты глобально...
call npm install -g @anthropic-ai/claude-code @musistudio/claude-code-router
if errorlevel 1 (
    echo.
    echo [ОШИБКА] Установка не удалась. Проверь интернет/права и попробуй снова.
    pause
    exit /b 1
)

echo.
echo [2/2] Проверка версий:
call claude --version
call ccr version

echo.
echo Готово! Теперь запусти 2-set-key.bat, чтобы сохранить API-ключ.
echo.
pause
