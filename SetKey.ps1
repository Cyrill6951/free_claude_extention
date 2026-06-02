# Установка Claude Code + Claude Code Router
# Запуск:  powershell -ExecutionPolicy Bypass -File .\Install.ps1
$ErrorActionPreference = "Stop"
$OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "  Установка Claude Code + Claude Code Router" -ForegroundColor Cyan
Write-Host "============================================`n" -ForegroundColor Cyan

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "[ОШИБКА] Node.js не найден. Установи LTS с https://nodejs.org и запусти снова." -ForegroundColor Red
    Read-Host "Enter для выхода"; exit 1
}

Write-Host "[1/2] Устанавливаю npm-пакеты..." -ForegroundColor Yellow
npm install -g "@anthropic-ai/claude-code" "@musistudio/claude-code-router"
if ($LASTEXITCODE -ne 0) {
    Write-Host "[ОШИБКА] Установка не удалась." -ForegroundColor Red
    Read-Host "Enter для выхода"; exit 1
}

Write-Host "`n[2/2] Проверка версий:" -ForegroundColor Yellow
claude --version
ccr version

Write-Host "`nГотово! Дальше запусти SetKey.ps1" -ForegroundColor Green
Read-Host "Enter для выхода"
