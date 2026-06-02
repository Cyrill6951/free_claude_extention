# 🪟 Установка на Windows — пошагово

## Шаг 0. Предварительные требования

### Установи Node.js (нужен и для CLI, и для роутера)
1. Открой https://nodejs.org
2. Скачай **LTS**-версию (зелёная кнопка слева).
3. Установи со всеми галками по умолчанию.
4. Проверь — открой **PowerShell** (Win → набери `powershell` → Enter) и выполни:
   ```powershell
   node --version
   npm --version
   ```
   Должны появиться номера версий (например `v22.x.x`).

### Получи бесплатные API-ключи
- **OpenRouter** (основной, много free-моделей): https://openrouter.ai/keys
  Зарегистрируйся → *Create Key* → скопируй ключ `sk-or-v1-...`
- **Groq** (опционально, очень быстрый): https://console.groq.com/keys
  Ключ вида `gsk_...`

---

# ВАРИАНТ A — Claude Code Router (рекомендуется)

CCR — это локальный прокси, который принимает запросы Claude Code и маршрутизирует их
на бесплатные модели, умеет переключать модель на лету и распределять нагрузку.

## A1. Установка пакетов
Двойной клик по `scripts\1-install.bat`
(или вручную в PowerShell):
```powershell
npm install -g @anthropic-ai/claude-code @musistudio/claude-code-router
```
Проверка:
```powershell
claude --version   # покажет версию Claude Code
ccr version        # покажет версию роутера
```

## A2. Сохрани ключ OpenRouter
Двойной клик по `scripts\2-set-key.bat` → вставь ключ `sk-or-v1-...`
(батник запишет переменную `OPENROUTER_API_KEY` навсегда для твоего пользователя).

Вручную это:
```powershell
setx OPENROUTER_API_KEY "sk-or-v1-ТВОЙ_КЛЮЧ"
```
> После `setx` **закрой и открой PowerShell заново**, чтобы переменная подхватилась.

## A3. Положи конфиг роутера
Скопируй файл из этой папки:
```
.claude-code-router\config.json
```
в свой домашний каталог так, чтобы получился путь:
```
C:\Users\ТВОЁ_ИМЯ\.claude-code-router\config.json
```
Быстрый способ через PowerShell (запусти из папки free-claude-code):
```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\.claude-code-router" | Out-Null
Copy-Item ".\.claude-code-router\config.json" "$env:USERPROFILE\.claude-code-router\config.json" -Force
```

## A4. Запуск
Двойной клик по `scripts\start-ccr.bat`.
Он сам:
1. Запустит роутер (`ccr start`, порт 3456),
2. Откроет Claude Code через роутер (`ccr code`).

Вручную (две команды):
```powershell
ccr start
ccr code
```

## A5. Переключение моделей прямо в чате
Внутри Claude Code:
```
/model openrouter,deepseek/deepseek-chat-v3-0324:free
/model openrouter,qwen/qwen3-coder:free
/model openrouter,meta-llama/llama-3.3-70b-instruct:free
```
А визуально настроить маршрутизацию можно через веб-интерфейс:
```powershell
ccr ui
```

---

# ВАРИАНТ B — Прямое подключение (без роутера)

Самый простой способ: Claude Code напрямую обращается к OpenRouter.

## B1. Установка
```powershell
npm install -g @anthropic-ai/claude-code
```

## B2. Запуск
Двойной клик по `scripts\start-direct.bat`
(внутри он выставляет переменные окружения и запускает `claude`).

Суть того, что делает батник:
```powershell
$env:ANTHROPIC_BASE_URL = "https://openrouter.ai/api/v1"
$env:ANTHROPIC_API_KEY  = "sk-or-v1-ТВОЙ_КЛЮЧ"
$env:ANTHROPIC_MODEL    = "deepseek/deepseek-chat-v3-0324:free"
claude
```

> ⚠️ В прямом режиме для **полноценного агента** (правка файлов, команды) выбирай модели
> с поддержкой tool-calling: `deepseek/deepseek-chat-v3-0324:free`, `qwen/qwen3-coder:free`,
> `meta-llama/llama-3.3-70b-instruct:free`. Чисто текстовые модели будут падать на инструментах.

---

# ВАРИАНТ Groq (бонус — самый быстрый)

Groq отдаёт ответы очень быстро и имеет щедрый бесплатный лимит.
Получи ключ на https://console.groq.com/keys и запусти `scripts\start-groq.bat`.

Суть:
```powershell
$env:ANTHROPIC_BASE_URL = "https://api.groq.com/openai/v1"
$env:ANTHROPIC_API_KEY  = "gsk_ТВОЙ_КЛЮЧ"
$env:ANTHROPIC_MODEL    = "llama-3.3-70b-versatile"
claude
```

---

# ВАРИАНТ Cerebras (бонус — самый быстрый + 1M токенов/день)

Cerebras даёт **1 000 000 бесплатных токенов в день** без карты и работает очень быстро
(~1000–3000 токенов/сек). Минус — контекст ограничен ~8192 токенами на free-тарифе.

1. Получи ключ: https://cloud.cerebras.ai (вид `csk-...`).
2. Сохрани его в `2-set-key.bat` (поле Cerebras).
3. Запусти `scripts\start-cerebras.bat`.

Суть:
```powershell
$env:ANTHROPIC_BASE_URL = "https://api.cerebras.ai/v1"
$env:ANTHROPIC_API_KEY  = "csk-ТВОЙ_КЛЮЧ"
$env:ANTHROPIC_MODEL    = "llama-3.3-70b"
claude
```

---

# ВАРИАНТ Together AI (бонус — 200+ моделей)

1. Ключ: https://api.together.xyz/settings/api-keys
2. Сохрани его в `2-set-key.bat` (поле Together).
3. Запусти `scripts\start-together.bat`.

Суть:
```powershell
$env:ANTHROPIC_BASE_URL = "https://api.together.xyz/v1"
$env:ANTHROPIC_API_KEY  = "ТВОЙ_КЛЮЧ"
$env:ANTHROPIC_MODEL    = "meta-llama/Llama-3.3-70B-Instruct-Turbo"
claude
```

> 💡 В **варианте A (роутер)** все эти провайдеры уже прописаны в `config.json` —
> просто добавь ключи через `2-set-key.bat` и переключайся прямо в чате:
> `/model cerebras,llama-3.3-70b` · `/model together,meta-llama/Llama-3.3-70B-Instruct-Turbo`
> `/model gemini,gemini-2.0-flash`

---

# ВАРИАНТ Локально (Ollama, без интернета и ключей)

Полностью бесплатно и приватно, но нужен мощный ПК (желательно 16+ ГБ RAM / видеокарта).

1. Установи Ollama → https://ollama.com/download (есть установщик для Windows).
2. Скачай модель:
   ```powershell
   ollama pull qwen2.5-coder:7b
   ```
3. В конфиге роутера (`config.json`) уже есть провайдер `ollama`. Переключись внутри Claude Code:
   ```
   /model ollama,qwen2.5-coder:7b
   ```

---

## ✅ Ежедневный запуск (вариант A)
1. Двойной клик `scripts\start-ccr.bat`
2. Пиши задачи в Claude Code.
3. При лимите модели — переключись `/model openrouter,другая-модель:free`.

Если что-то не работает — открой **TROUBLESHOOTING.md**.
