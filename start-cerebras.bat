# Прямое подключение Claude Code к провайдеру (без роутера)
# Запуск:  powershell -ExecutionPolicy Bypass -File .\StartDirect.ps1 [-Provider openrouter|groq|cerebras|together|gemini]
param(
    [ValidateSet("openrouter","groq","cerebras","together","gemini","nvidia","github")]
    [string]$Provider = "openrouter"
)
$OutputEncoding = [System.Text.Encoding]::UTF8

# Таблица провайдеров: base_url, ENV-ключ, дефолтная модель
$map = @{
    openrouter = @{ url="https://openrouter.ai/api/v1"; key="OPENROUTER_API_KEY"; model="deepseek/deepseek-chat-v3-0324:free" }
    groq       = @{ url="https://api.groq.com/openai/v1"; key="GROQ_API_KEY"; model="llama-3.3-70b-versatile" }
    cerebras   = @{ url="https://api.cerebras.ai/v1"; key="CEREBRAS_API_KEY"; model="llama-3.3-70b" }
    together   = @{ url="https://api.together.xyz/v1"; key="TOGETHER_API_KEY"; model="meta-llama/Llama-3.3-70B-Instruct-Turbo" }
    gemini     = @{ url="https://generativelanguage.googleapis.com/v1beta/openai"; key="GEMINI_API_KEY"; model="gemini-2.0-flash" }
    nvidia     = @{ url="https://integrate.api.nvidia.com/v1"; key="NVIDIA_API_KEY"; model="meta/llama-3.3-70b-instruct" }
    github     = @{ url="https://models.github.ai/inference"; key="GITHUB_TOKEN"; model="anthropic/claude-3.5-sonnet" }
}

$p = $map[$Provider]
$keyVal = [Environment]::GetEnvironmentVariable($p.key, "User")
if (-not $keyVal) { $keyVal = [Environment]::GetEnvironmentVariable($p.key, "Process") }

if (-not $keyVal) {
    Write-Host "[ОШИБКА] $($p.key) не задан. Запусти SetKey.ps1." -ForegroundColor Red
    Read-Host "Enter для выхода"; exit 1
}

$env:ANTHROPIC_BASE_URL = $p.url
$env:ANTHROPIC_API_KEY  = $keyVal
$env:ANTHROPIC_MODEL    = $p.model

Write-Host "Провайдер: $Provider" -ForegroundColor Cyan
Write-Host "Модель:    $($p.model)`n" -ForegroundColor Cyan
claude
