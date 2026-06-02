@echo off
chcp 65001 >nul
title OpenCode - Установка
echo ============================================
echo   Установка OpenCode CLI (бесплатный аналог)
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

echo Устанавливаю opencode-ai глобально через npm...
call npm install -g opencode-ai
if errorlevel 1 (
    echo.
    echo [ОШИБКА] Установка не удалась. Проверь интернет/права и попробуй снова.
    echo Альтернатива: установка через winget ->  winget install SST.opencode
    pause
    exit /b 1
)

echo.
echo Проверка версии:
call opencode --version

echo.
echo Готово! Теперь настрой ключ:
echo   1) Запусти start-opencode.bat (он скопирует конфиг и откроет OpenCode)
echo   2) Внутри OpenCode выполни:  /connect  -> выбери OpenRouter -> вставь ключ sk-or-v1-...
echo.
pause
