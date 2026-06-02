# Сохранение API-ключей (навсегда для пользователя)
# Запуск:  powershell -ExecutionPolicy Bypass -File .\SetKey.ps1
$OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "  Сохранение API-ключей" -ForegroundColor Cyan
Write-Host "============================================`n" -ForegroundColor Cyan
Write-Host "Вставляй какие нужны, остальные пропускай (просто Enter):`n"
Write-Host "  OpenRouter: https://openrouter.ai/keys          (sk-or-v1-...)"
Write-Host "  Groq:       https://console.groq.com/keys        (gsk_...)"
Write-Host "  Cerebras:   https://cloud.cerebras.ai            (csk-...)  1M токенов/день"
Write-Host "  Together:   https://api.together.xyz/settings/api-keys"
Write-Host "  Gemini:     https://aistudio.google.com/apikey   (AIza...)`n"

function Set-KeyIfProvided($envName, $prompt) {
    $val = Read-Host $prompt
    if ($val.Trim().Length -gt 0) {
        [Environment]::SetEnvironmentVariable($envName, $val.Trim(), "User")
        Set-Item -Path "Env:$envName" -Value $val.Trim()
        Write-Host "[OK] $envName сохранён." -ForegroundColor Green
    }
}

Set-KeyIfProvided "OPENROUTER_API_KEY" "Ключ OpenRouter"
Set-KeyIfProvided "GROQ_API_KEY"       "Ключ Groq"
Set-KeyIfProvided "CEREBRAS_API_KEY"   "Ключ Cerebras"
Set-KeyIfProvided "TOGETHER_API_KEY"   "Ключ Together"
Set-KeyIfProvided "GEMINI_API_KEY"     "Ключ Gemini"

Write-Host "`nВАЖНО: закрой и заново открой PowerShell, затем запускай StartCCR.ps1" -ForegroundColor Yellow
Read-Host "Enter для выхода"
