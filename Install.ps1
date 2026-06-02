@echo off
chcp 65001 >nul
title VS Code + Claude Code через роутер (бесплатно)
echo ============================================
echo   Запуск VS Code с Claude Code на free-моделях
echo ============================================
echo.

where code >nul 2>nul
if errorlevel 1 (
    echo [ОШИБКА] Команда 'code' не найдена.
    echo Установи VS Code и при установке отметь "Add to PATH",
    echo либо в VS Code: Ctrl+Shift+P -> "Shell Command: Install 'code' command in PATH".
    pause
    exit /b 1
)

echo Запускаю роутер...
call ccr restart

REM Направляем расширение Claude Code на локальный роутер
set "ANTHROPIC_BASE_URL=http://127.0.0.1:3456"
set "ANTHROPIC_API_KEY=any"

echo Открываю VS Code в текущей папке...
echo (расширение Claude Code будет работать на бесплатных моделях из config.json)
echo.
call code .

echo Окно VS Code открыто. Это окно можно закрыть.
timeout /t 3 >nul
