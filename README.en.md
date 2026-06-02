# 🗒️ Шпаргалка — Free Claude Code (одна страница)

> Для печати: открой этот файл и Ctrl+P. Всё помещается на 1 лист.

## 1. Установка (один раз)
```
Node.js LTS      -> https://nodejs.org
Ключ OpenRouter  -> https://openrouter.ai/keys   (sk-or-v1-...)
```
```
scripts\1-install.bat      # ставит claude + ccr
scripts\2-set-key.bat      # вставь ключи
```

## 2. Запуск
| Что | Команда / файл |
|---|---|
| Роутер + Claude Code (с fallback) | `scripts\start-ccr.bat` |
| Прямое подключение (OpenRouter) | `scripts\start-direct.bat` |
| Cerebras (1M/день, быстро) | `scripts\start-cerebras.bat` |
| Groq (быстро) | `scripts\start-groq.bat` |
| Together AI | `scripts\start-together.bat` |
| OpenCode | `scripts\start-opencode.bat` |
| VS Code + Claude Code | `scripts\code-vscode.bat` |

## 3. Команды внутри Claude Code (вариант A — роутер)
```
/model openrouter,deepseek/deepseek-chat-v3-0324:free   # код, по умолчанию
/model openrouter,deepseek/deepseek-r1:free             # рассуждение
/model openrouter,qwen/qwen3-coder:free                 # код, лёгкая
/model cerebras,llama-3.3-70b                           # очень быстро
/model groq,llama-3.3-70b-versatile                     # быстро
/model together,meta-llama/Llama-3.3-70B-Instruct-Turbo
/model gemini,gemini-2.0-flash                          # длинный контекст
/model ollama,qwen2.5-coder:7b                          # локально/офлайн
```

## 4. Команды внутри OpenCode (вариант C)
```
/connect    привязать OpenRouter (вставь ключ)
/models     выбрать модель
/init       проанализировать проект
/plan       план изменений
/build      сгенерировать/применить код
/share      ссылка на сессию
```

## 5. Лучшие бесплатные модели
| Задача | Модель |
|---|---|
| Каждый день / код | `deepseek/deepseek-chat-v3-0324:free` |
| Сложное рассуждение | `deepseek/deepseek-r1:free` |
| Максимум скорости | Cerebras `llama-3.3-70b` (контекст 8K) |
| Длинный контекст | Gemini `gemini-2.0-flash` (до 1M) |
| Приватно / офлайн | Ollama `qwen2.5-coder:7b` |

> ⚠️ Для агента (правка файлов/команды) нужны модели с tool-calling — см. FREE_MODELS.md (✅).

## 6. Если что-то сломалось
| Проблема | Решение |
|---|---|
| `claude/ccr/opencode не найден` | перезапусти терминал/ПК после установки |
| ключ пустой / `401` | `2-set-key.bat`, потом заново открой окно |
| `429 Rate limit` | другая модель / другой провайдер / подожди |
| `No endpoints ... tool use` | возьми модель с ✅ tool-calling |
| порт 3456 занят | `ccr stop` → `ccr restart` |

Полные гайды: README.md · INSTALL_WINDOWS.md · OPENCODE.md · VSCODE.md · TROUBLESHOOTING.md
