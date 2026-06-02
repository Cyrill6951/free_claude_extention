# Установка OpenCode CLI
# Запуск:  powershell -ExecutionPolicy Bypass -File .\InstallOpenCode.ps1
$OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "  Установка OpenCode CLI" -ForegroundColor Cyan
Write-Host "============================================`n" -ForegroundColor Cyan

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "[ОШИБКА] Node.js не найден. Установи LTS с https://nodejs.org." -ForegroundColor Red
    Read-Host "Enter для выхода"; exit 1
}

npm install -g opencode-ai
if ($LASTEXITCODE -ne 0) {
    Write-Host "[ОШИБКА] npm-установка не удалась. Попробуй: winget install SST.opencode" -ForegroundColor Red
    Read-Host "Enter для выхода"; exit 1
}

opencode --version
Write-Host "`nГотово! Запусти StartOpenCode.ps1, затем внутри /connect -> OpenRouter." -ForegroundColor Green
Read-Host "Enter для выхода"
