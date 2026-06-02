# 🧠 Бесплатные модели

## OpenRouter — `:free` модели (один ключ для всех)
Ключ: https://openrouter.ai/keys · Список: https://openrouter.ai/models?max_price=0

| ID модели | Заметка | Tool-calling (агент) |
|---|---|---|
| `deepseek/deepseek-chat-v3-0324:free` | Лучший общий выбор для кода | ✅ |
| `deepseek/deepseek-r1:free` | Сильное рассуждение (think) | ✅ |
| `qwen/qwen3-coder:free` | Заточен под код | ✅ |
| `qwen/qwen3-235b-a22b:free` | Большая, умная | ✅ |
| `meta-llama/llama-3.3-70b-instruct:free` | Надёжная, длинный контекст | ✅ |
| `google/gemini-2.0-flash-exp:free` | Быстрая, мультимодальная | ✅ |
| `openai/gpt-oss-20b:free` | Открытая модель OpenAI | ✅ |
| `mistralai/mistral-7b-instruct:free` | Лёгкая, для мелких задач | частично |
| `google/gemma-3-27b-it:free` | Хорошее следование инструкциям | частично |

> ⚠️ Для полноценного агента (правка файлов, запуск команд) выбирай модели с ✅.
> Чисто текстовые модели годятся для объяснений/ревью, но падают на инструментах.

### Лимиты бесплатного тарифа OpenRouter
- Обычно ~**20 запросов/мин** и **~50–1000 запросов/день** на аккаунт (зависит от модели/баланса).
- При лимите — переключи модель: `/model openrouter,другая-модель:free`.

---

## Groq — бесплатно и очень быстро
Ключ: https://console.groq.com/keys

| ID модели | Заметка |
|---|---|
| `llama-3.3-70b-versatile` | Универсальная, мощная |
| `qwen-2.5-coder-32b` | Для кода |
| `deepseek-r1-distill-llama-70b` | Рассуждение |
| `llama-3.1-8b-instant` | Очень быстрая, для мелочей |

Лимиты: щедрые requests/min и токены/день (см. консоль Groq).

---

## Cerebras — самый быстрый + щедрый лимит (1M токенов/день)
Ключ: https://cloud.cerebras.ai (без карты) · Endpoint: `https://api.cerebras.ai/v1`

| ID модели | Заметка |
|---|---|
| `llama-3.3-70b` | Универсальная, есть tool-calling ✅ |
| `gpt-oss-120b` | Открытая модель OpenAI, мощная |
| `qwen-3-235b-a22b-instruct-2507` | Большая Qwen3 |

- **1 000 000 токенов/день** бесплатно, ~1000–3000 токенов/сек (очень быстро).
- ⚠️ Контекст ограничен **8192 токенами** на free-тарифе — длинные файлы/RAG упрутся в лимит.
- OpenAI-совместимый, tool-calling на Llama 3.3 70B и новее.

---

## Together AI
Ключ: https://api.together.xyz/settings/api-keys · Endpoint: `https://api.together.xyz/v1`

| ID модели | Заметка |
|---|---|
| `meta-llama/Llama-3.3-70B-Instruct-Turbo` | Универсальная, tool-calling ✅ |
| `Qwen/Qwen2.5-Coder-32B-Instruct` | Для кода |
| `deepseek-ai/DeepSeek-R1-Distill-Llama-70B` | Рассуждение |

- 200+ моделей, OpenAI-совместимый API. Бесплатный тариф со сниженными лимитами + стартовый кредит.

---

## Google Gemini (AI Studio)
Ключ: https://aistudio.google.com/apikey (вид `AIza...`)
Endpoint (OpenAI-режим): `https://generativelanguage.googleapis.com/v1beta/openai`

| ID модели | Заметка |
|---|---|
| `gemini-2.0-flash` | Быстрая, мультимодальная, до 1M контекста |
| `gemini-2.5-flash` | Новее, сильнее |

- Лимиты free-тарифа: ~10–15 RPM (в конце 2025 урезали), но **очень длинный контекст**.

---

## GitHub Models — бонус (даже модели Claude/GPT бесплатно с лимитом)
Доступ: https://github.com/marketplace/models (нужен GitHub-аккаунт, токен PAT)
Endpoint: `https://models.inference.ai.azure.com`

- 100+ моделей: GPT-4o, o-серия, Llama 4, DeepSeek-R1 и даже ограниченный бюджет Claude.
- Лимиты: ~10–15 RPM, ~50–150 запросов/день. Хорошо для разнообразия моделей.

---

## NVIDIA NIM — 100+ моделей, бесплатные кредиты
Ключ: https://build.nvidia.com (без карты, `nvapi-...`) · Endpoint: `https://integrate.api.nvidia.com/v1`

| ID модели | Заметка |
|---|---|
| `meta/llama-3.3-70b-instruct` | Универсальная, tool-calling ✅ |
| `qwen/qwen2.5-coder-32b-instruct` | Для кода |
| `deepseek-ai/deepseek-r1` | Рассуждение |
| `nvidia/llama-3.1-nemotron-70b-instruct` | Тюнинг NVIDIA |
| `meta/llama-3.2-90b-vision-instruct` | Vision (картинки) |

- ~5000 кредитов, **40 запросов/мин**, OpenAI-совместимый. Карта не нужна.

---

## Ollama — локально, бесплатно, офлайн
Установка: https://ollama.com/download

```powershell
ollama pull qwen2.5-coder:7b      # код, ~5 ГБ
ollama pull deepseek-coder:6.7b   # код
ollama pull llama3.1:8b           # общая
```
Требования: 8 ГБ RAM — минимум (7B модели), 16+ ГБ — комфортно.
Большие модели (32B+) требуют мощную видеокарту.

---

## Какую выбрать?
- **Каждый день / правка кода:** `deepseek/deepseek-chat-v3-0324:free` (OpenRouter) или Groq `llama-3.3-70b-versatile`.
- **Максимум скорости + объём:** Cerebras `llama-3.3-70b` (1M токенов/день, но контекст 8K).
- **Сложные задачи / рассуждение:** `deepseek/deepseek-r1:free` или Together `DeepSeek-R1-Distill-Llama-70B`.
- **Длинный контекст:** Gemini `gemini-2.0-flash` (до 1M) или `meta-llama/llama-3.3-70b-instruct:free`.
- **Максимальный выбор моделей:** GitHub Models (GPT-4o, Claude и др. с лимитом).
- **Приватность / офлайн:** Ollama `qwen2.5-coder:7b`.

### Совет по обходу лимитов
Бесплатные тарифы ограничены по RPM/в день. Держи ключи нескольких провайдеров
(OpenRouter + Groq + Cerebras) и переключайся при `429`. В роутере (вариант A) это делается
командой `/model провайдер,модель`, а нагрузку можно распределять через настройки `Router`.

> Списки free-моделей меняются. Актуальное всегда смотри тут:
> https://openrouter.ai/models?max_price=0 и https://github.com/cheahjs/free-llm-api-resources
