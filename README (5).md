# Free Claude Code — меню (PowerShell)
# Запуск:  powershell -ExecutionPolicy Bypass -File .\run.ps1
$OutputEncoding = [System.Text.Encoding]::UTF8
$root = $PSScriptRoot
$ps1 = Join-Path $root 'scripts\ps1'
$bat = Join-Path $root 'scripts'

function Show-Menu {
    Clear-Host
    Write-Host "================================================" -ForegroundColor Cyan
    Write-Host "           Free Claude Code — меню" -ForegroundColor Cyan
    Write-Host "================================================`n" -ForegroundColor Cyan
    Write-Host "  УСТАНОВКА"
    Write-Host "    1) Установить Claude Code + Router"
    Write-Host "    2) Задать API-ключи"
    Write-Host "    3) Установить OpenCode`n"
    Write-Host "  ЗАПУСК"
    Write-Host "    4) Claude Code через роутер (с fallback)"
    Write-Host "    5) Прямое подключение (выбор провайдера)"
    Write-Host "    6) OpenCode`n"
    Write-Host "    0) Выход`n"
}

while ($true) {
    Show-Menu
    $c = Read-Host "Выбор"
    switch ($c) {
        '1' { & "$ps1\Install.ps1" }
        '2' { & "$ps1\SetKey.ps1" }
        '3' { & "$ps1\InstallOpenCode.ps1" }
        '4' { & "$ps1\StartCCR.ps1" }
        '5' {
            $p = Read-Host "Провайдер (openrouter/groq/cerebras/together/gemini)"
            & "$ps1\StartDirect.ps1" -Provider $p
        }
        '6' { & "$ps1\StartOpenCode.ps1" }
        '0' { exit 0 }
        default { }
    }
}
