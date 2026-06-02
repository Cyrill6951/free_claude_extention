# История изменений комплекта

## v11 — память per-workspace, автокаталог NVIDIA, индикатор ключа
- 🗂️ **Память per-workspace** в расширении: провайдер/модель/режим запоминаются для каждой папки проекта.
- 🔄 **Автозагрузка каталога моделей NVIDIA** из `/v1/models` (кэш 24 ч, фолбэк — статический список).
- 🔑 **Индикатор ключа в шапке**: зелёный 🔑 / красный мигающий 🔓 для текущего провайдера.
- ⬆️ Версия расширения 0.7.0 → **0.8.0**, собран `free-claude-chat-0.8.0.vsix`.

## v10 — NVIDIA NIM, индикатор 429, профиль авто-fallback
- 🟩 **NVIDIA NIM** во всех инструментах: роутер (провайдер `nvidia`), прямой `scripts\start-nvidia.bat`,
  VS Code (провайдер `NVIDIA NIM`), PowerShell `StartDirect.ps1 -Provider nvidia`. Ключ — в `2-set-key.bat`.
  Добавлен в цепочку авто-fallback `custom-router.js`.
- 🔁 В расширении профиль **«Авто-fallback»** (режим router) и профили **Claude/NVIDIA**.
- 🚦 **Индикатор лимита 429** в расширении (подсветка провайдера + подсказка).
- 📖 Обновлены `FREE_MODELS.md`, `MODELS.md`, меню `run.bat`. Версия расширения → **0.7.0**.

## v9 — провайдер в шапке, авто-vision, профили, бесплатный Claude
- 🔀 **Переключение провайдера в шапке** расширения + ⚡ **профили-пресеты** (код/рассуждение/контекст/быстро/картинки/локально).
- 🖼️ **Авто-определение vision**: кнопка картинок скрывается для моделей без поддержки изображений.
- 🟣 **Бесплатный Claude через GitHub Models** во всех инструментах:
  - роутер: провайдер `github` в `config.json` (`/model github,anthropic/claude-3.5-sonnet`);
  - прямой запуск: `scripts\start-claude-free.bat`;
  - VS Code: провайдер `github`.
  - `2-set-key.bat` теперь принимает `GITHUB_TOKEN`.
- ⬆️ Версия расширения 0.5.0 → **0.6.0**, собран `free-claude-chat-0.6.0.vsix`.

## v8 — откат всех правок, кастомные команды, счётчик токенов, гайд по моделям
- 🧹 **Откат всех правок сессии** одной кнопкой + команда палитры.
- 🛠️ **Кастомные слэш-команды** через настройки расширения (`customSlashCommands`).
- 🔢 **Счётчик токенов** сессии в шапке расширения (`tokens.ts`, настройка `showTokenCounter`).
- 📖 **`MODELS.md`** — полное пояснение: какие модели можно подключать и как настраивать в каждом инструменте.
- ⬆️ Версия расширения 0.4.0 → **0.5.0**, собран `free-claude-chat-0.5.0.vsix`.

## v7 — undo правок, слэш-команды, поиск по истории
- ↩️ **Откат последней агентной правки** (кнопка «Откатить» + команда палитры, стек отмены).
- ⚡ **Слэш-команды** в чате: `/explain`, `/fix`, `/tests`, `/refactor`, `/docs`, `/commit`, `/review`
  с автодополнением (`slashCommands.ts`).
- 🔎 **Поиск по истории** сессий.
- ⬆️ Версия расширения 0.3.0 → **0.4.0**, собран `free-claude-chat-0.4.0.vsix`.

## v6 — подсветка кода, drag-and-drop, экспорт сессий
- 🖌️ **Подсветка синтаксиса** в код-блоках расширения + кнопка **⧉ Копировать** на каждом блоке
  (`media/highlight.js`, без внешних зависимостей).
- 📥 **Drag-and-drop** картинок и **вставка из буфера** (Ctrl+V) прямо в чат.
- 💾 **Экспорт/импорт сессий** в JSON (кнопки ⬇/⬆ и команды палитры, импорт с дедупликацией).
- ⬆️ Версия расширения 0.2.0 → **0.3.0**, собран `free-claude-chat-0.3.0.vsix`.

## v5 — мультимодальность, история сессий, публикация
- 🖼️ **Картинки в чате** (vision): расширение шлёт изображения как base64 `image_url`
  для мультимодальных моделей (Gemini/Qwen-VL/GPT-4o). Кнопка 🖼.
- 🕘 **История сессий**: автосохранение диалогов, панель истории, загрузка/удаление/очистка.
- 🚀 **Публикация расширения**: `vscode-extension/.github/workflows/publish.yml`
  (Marketplace + Open VSX) и `vscode-extension/PUBLISHING.md`.
- ⬆️ Версия расширения 0.1.0 → **0.2.0**, собран `free-claude-chat-0.2.0.vsix`.

## v4 — VS Code расширение + лаунчер + схема
- 💬 **VS Code расширение «Free Claude Chat»** (`vscode-extension/`): графическая оболочка в стиле
  Claude Code — чат-панель, выбор модели, контекст из файлов/выделения, встроенный терминал,
  агентная правка файлов (дифф + подтверждение). Два режима: direct и router.
  Собирается в `.vsix` (`npm run package`), ключи — в SecretStorage.
- 🎛️ **Меню-лаунчер**: `run.bat` и `run.ps1` — единая точка входа со списком действий.
- 🗺️ **Схема архитектуры**: `ARCHITECTURE.md`.
- 📄 **MIT LICENSE** и `.gitignore` — готово к публикации как репозиторий.

## v3 — Docker, CI и английская версия
- 🐳 **Docker**: `docker/Dockerfile`, `docker-compose.yml`, `.env.example`, гайд — роутер в контейнере.
- 🤖 **CI code-review**: `.github/workflows/ai-code-review.yml` — бесплатный AI-ревью PR через
  GitHub Models (без платных ключей), гайд `CI_CODE_REVIEW.md`.
- 🌍 **Английская версия**: `README.en.md`.
- 🔁 **Авто-fallback при 429**: `.claude-code-router/custom-router.js` (цепочки провайдеров,
  cooldown, отдельные цепочки для reasoning и длинного контекста).
- 💻 **PowerShell-скрипты**: `scripts/ps1/*.ps1` + README про ExecutionPolicy.
- 🗒️ **Шпаргалка**: `CHEATSHEET.md` (1 страница для печати).

## v2 — расширение провайдеров и интеграции
- ➕ Вариант **C — OpenCode** (open-source аналог): конфиг `opencode/opencode.json`,
  `install-opencode.bat`, `start-opencode.bat`, гайд `OPENCODE.md`.
- ➕ Интеграция **VS Code**: гайд `VSCODE.md`, `code-vscode.bat`.
- ➕ Новые бесплатные провайдеры в роутере и OpenCode:
  - **Cerebras** — 1M токенов/день, очень быстрый (`start-cerebras.bat`).
  - **Together AI** — 200+ моделей (`start-together.bat`).
  - **Google Gemini** (AI Studio) — длинный контекст до 1M.
  - **GitHub Models** — описаны в `FREE_MODELS.md`.
- 🔑 `2-set-key.bat` теперь принимает ключи OpenRouter / Groq / Cerebras / Together / Gemini.
- 📄 Обновлены `README.md`, `INSTALL_WINDOWS.md`, `FREE_MODELS.md`, `TROUBLESHOOTING.md`.

## v1 — базовый комплект
- Вариант **A** — Claude Code + Claude Code Router (OpenRouter/Groq/Ollama).
- Вариант **B** — прямое подключение Claude Code к OpenRouter.
- Скрипты установки/запуска, конфиг роутера, гайды по моделям и ошибкам.
