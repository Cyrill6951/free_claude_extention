# Запуск OpenCode (бесплатные модели)
# Запуск:  powershell -ExecutionPolicy Bypass -File .\StartOpenCode.ps1
$OutputEncoding = [System.Text.Encoding]::UTF8

if (-not (Get-Command opencode -ErrorAction SilentlyContinue)) {
    Write-Host "[ОШИБКА] opencode не найден. Сначала InstallOpenCode.ps1 (и перезапусти окно)." -ForegroundColor Red
    Read-Host "Enter для выхода"; exit 1
}

# Копируем конфиг в глобальный каталог OpenCode
$ocDir = Join-Path $env:USERPROFILE ".config\opencode"
$srcCfg = Join-Path $PSScriptRoot "..\..\opencode\opencode.json"
if (-not (Test-Path $ocDir)) { New-Item -ItemType Directory -Force $ocDir | Out-Null }
if (-not (Test-Path (Join-Path $ocDir "opencode.json"))) {
    Copy-Item $srcCfg (Join-Path $ocDir "opencode.json") -Force
    Write-Host "opencode.json скопирован." -ForegroundColor Green
}

Write-Host "Подсказки: /connect (привязать OpenRouter), /models, /init`n" -ForegroundColor Cyan
opencode
