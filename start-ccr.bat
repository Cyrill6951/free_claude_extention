# Запуск Claude Code через роутер (бесплатные модели + авто-fallback)
# Запуск:  powershell -ExecutionPolicy Bypass -File .\StartCCR.ps1
$OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "  Claude Code через Router (бесплатно)" -ForegroundColor Cyan
Write-Host "============================================`n" -ForegroundColor Cyan

if (-not $env:OPENROUTER_API_KEY) {
    Write-Host "[ВНИМАНИЕ] OPENROUTER_API_KEY пуст. Запусти SetKey.ps1 и перезапусти окно.`n" -ForegroundColor Yellow
}

# Копируем конфиг и кастомный роутер в домашний каталог
$cfgDir = Join-Path $env:USERPROFILE ".claude-code-router"
$srcDir = Join-Path $PSScriptRoot "..\..\.claude-code-router"
if (-not (Test-Path $cfgDir)) { New-Item -ItemType Directory -Force $cfgDir | Out-Null }
if (-not (Test-Path (Join-Path $cfgDir "config.json"))) {
    Copy-Item (Join-Path $srcDir "config.json") (Join-Path $cfgDir "config.json") -Force
    Write-Host "config.json скопирован." -ForegroundColor Green
}
Copy-Item (Join-Path $srcDir "custom-router.js") (Join-Path $cfgDir "custom-router.js") -Force

Write-Host "Запускаю роутер..." -ForegroundColor Yellow
ccr restart

Write-Host "`nОткрываю Claude Code. Смена модели:  /model openrouter,qwen/qwen3-coder:free`n" -ForegroundColor Green
ccr code
