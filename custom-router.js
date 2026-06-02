# 🟣 Вариант C — OpenCode (open-source аналог с похожим UX)

[OpenCode](https://opencode.ai) — это полностью open-source AI-агент для терминала с UX,
похожим на Claude Code: чат прямо в терминале, правка файлов, запуск команд, мульти-сессии,
LSP-интеграция и поддержка **75+ провайдеров** через единый ключ (включая OpenRouter и локальную Ollama).

В отличие от Claude Code Router здесь **не нужен прокси** — OpenRouter подключается нативно.

---

## C1. Установка (Windows)

### Способ 1 — npm (проще всего)
Двойной клик по `scripts\install-opencode.bat`
или вручную в PowerShell:
```powershell
npm install -g opencode-ai
```

### Способ 2 — winget
```powershell
winget install SST.opencode
```

Проверка:
```powershell
opencode --version
```
> Если команда не найдена — закрой и открой PowerShell заново (обновится PATH).

---

## C2. Положить конфиг с бесплатными моделями

В этой папке лежит готовый `opencode\opencode.json`.
Скопируй его в глобальный конфиг OpenCode:
```
C:\Users\ТВОЁ_ИМЯ\.config\opencode\opencode.json
```
Быстрый способ (PowerShell из папки free-claude-code):
```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\.config\opencode" | Out-Null
Copy-Item ".\opencode\opencode.json" "$env:USERPROFILE\.config\opencode\opencode.json" -Force
```
> `start-opencode.bat` делает это копирование автоматически при первом запуске.

Можно класть `opencode.json` и в **корень проекта** — тогда настройки будут локальными для него.

---

## C3. Подключить ключ OpenRouter

Запусти OpenCode (двойной клик `scripts\start-opencode.bat`) и внутри выполни:
```
/connect
```
Выбери **OpenRouter** → вставь ключ `sk-or-v1-...`
(ключ сохранится в `C:\Users\Имя\.local\share\opencode\auth.json`).

Альтернатива — через командную строку:
```powershell
opencode auth login
```
и выбрать провайдера + вставить ключ.

---

## C4. Работа в OpenCode

Запуск: `scripts\start-opencode.bat` (или просто `opencode` в папке проекта).

Полезные слэш-команды внутри:
| Команда | Действие |
|---|---|
| `/connect` | привязать провайдера (OpenRouter и др.) |
| `/models` | выбрать модель из списка |
| `/init` | проанализировать репозиторий, собрать контекст |
| `/plan` | составить план изменений |
| `/build` | сгенерировать/применить код |
| `/share` | получить ссылку на сессию |

Выбор бесплатной модели через `/models`, например:
```
openrouter/deepseek/deepseek-chat-v3-0324:free
openrouter/qwen/qwen3-coder:free
openrouter/meta-llama/llama-3.3-70b-instruct:free
```

---

## ⚠️ Нюансы OpenCode + бесплатные модели
- Для агентных действий (write/edit/bash) нужны модели с **tool-calling** (список см. `FREE_MODELS.md`, колонка ✅).
- Некоторые free-модели OpenRouter ведут себя нестабильно в OpenCode на сложных агентных цепочках —
  для тяжёлых задач лучше DeepSeek V3 / Llama 3.3 70B, для рутины — Qwen3-Coder.
- При указании модели в конфиге суб-агентов добавляй префикс провайдера: `openrouter/<provider>/<model>`.

---

## Локальный режим (Ollama) в OpenCode
В конфиге уже описан провайдер `ollama`. Установи Ollama (https://ollama.com/download),
скачай модель и выбери её:
```powershell
ollama pull qwen2.5-coder:7b
```
В OpenCode: `/models` → `ollama/qwen2.5-coder:7b`.
