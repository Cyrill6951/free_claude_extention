# PowerShell-скрипты (.ps1)

Альтернатива `.bat`-файлам — на случай, если батники заблокированы политикой или ты
предпочитаешь PowerShell.

## ⚠️ Про ExecutionPolicy
По умолчанию Windows может блокировать запуск `.ps1`. Есть два пути:

**Вариант 1 — разово, без изменения системы (рекомендуется):**
Запускай каждый скрипт так:
```powershell
powershell -ExecutionPolicy Bypass -File .\Install.ps1
```

**Вариант 2 — разрешить для своего пользователя один раз:**
```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```
После этого можно запускать просто: `.\Install.ps1`

> Совет: правый клик по файлу → «Запустить с помощью PowerShell» тоже работает,
> если политика разрешает.

## Скрипты
| Файл | Назначение |
|---|---|
| `Install.ps1` | Установка Claude Code + Router |
| `SetKey.ps1` | Сохранить ключи (OpenRouter/Groq/Cerebras/Together/Gemini) |
| `StartCCR.ps1` | Запуск варианта A (роутер + claude + авто-fallback) |
| `StartDirect.ps1` | Прямое подключение. Параметр: `-Provider openrouter\|groq\|cerebras\|together\|gemini` |
| `InstallOpenCode.ps1` | Установка OpenCode |
| `StartOpenCode.ps1` | Запуск OpenCode |

### Примеры
```powershell
# Установка и ключи
powershell -ExecutionPolicy Bypass -File .\Install.ps1
powershell -ExecutionPolicy Bypass -File .\SetKey.ps1

# Запуск через роутер (с fallback)
powershell -ExecutionPolicy Bypass -File .\StartCCR.ps1

# Прямое подключение к Cerebras
powershell -ExecutionPolicy Bypass -File .\StartDirect.ps1 -Provider cerebras
```
