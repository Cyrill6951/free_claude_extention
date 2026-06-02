{
  "name": "free-claude-chat",
  "displayName": "Free Claude Chat",
  "description": "Чат с бесплатными AI-моделями (OpenRouter/Groq/Cerebras/Together/Gemini/Ollama) в стиле Claude Code: диалог, выбор модели, контекст из файлов, встроенный терминал и агентная правка файлов.",
  "version": "0.8.0",
  "publisher": "free-claude-code",
  "license": "MIT",
  "repository": {
    "type": "git",
    "url": "https://github.com/free-claude-code/free-claude-chat"
  },
  "engines": {
    "vscode": "^1.85.0"
  },
  "categories": ["AI", "Chat", "Programming Languages", "Other"],
  "keywords": ["ai", "chat", "claude", "openrouter", "groq", "cerebras", "ollama", "free", "copilot", "vision", "multimodal"],
  "icon": "media/icon.png",
  "activationEvents": [],
  "main": "./dist/extension.js",
  "contributes": {
    "viewsContainers": {
      "activitybar": [
        {
          "id": "freeClaudeChat",
          "title": "Free Claude Chat",
          "icon": "media/sidebar-icon.svg"
        }
      ]
    },
    "views": {
      "freeClaudeChat": [
        {
          "type": "webview",
          "id": "freeClaudeChat.view",
          "name": "Чат"
        }
      ]
    },
    "commands": [
      {
        "command": "freeClaudeChat.openChat",
        "title": "Free Claude: Открыть чат",
        "category": "Free Claude"
      },
      {
        "command": "freeClaudeChat.addSelection",
        "title": "Free Claude: Добавить выделение в чат",
        "category": "Free Claude"
      },
      {
        "command": "freeClaudeChat.addFile",
        "title": "Free Claude: Добавить файл в чат",
        "category": "Free Claude"
      },
      {
        "command": "freeClaudeChat.newSession",
        "title": "Free Claude: Новая сессия",
        "category": "Free Claude",
        "icon": "$(add)"
      },
      {
        "command": "freeClaudeChat.openTerminal",
        "title": "Free Claude: Открыть терминал агента",
        "category": "Free Claude",
        "icon": "$(terminal)"
      },
      {
        "command": "freeClaudeChat.setApiKey",
        "title": "Free Claude: Задать API-ключ",
        "category": "Free Claude",
        "icon": "$(key)"
      },
      {
        "command": "freeClaudeChat.history",
        "title": "Free Claude: История сессий",
        "category": "Free Claude",
        "icon": "$(history)"
      },
      {
        "command": "freeClaudeChat.exportSessions",
        "title": "Free Claude: Экспорт сессий (JSON)",
        "category": "Free Claude",
        "icon": "$(cloud-download)"
      },
      {
        "command": "freeClaudeChat.importSessions",
        "title": "Free Claude: Импорт сессий (JSON)",
        "category": "Free Claude",
        "icon": "$(cloud-upload)"
      },
      {
        "command": "freeClaudeChat.undoLastEdit",
        "title": "Free Claude: Откатить последнюю правку",
        "category": "Free Claude",
        "icon": "$(discard)"
      },
      {
        "command": "freeClaudeChat.undoAllEdits",
        "title": "Free Claude: Откатить все правки сессии",
        "category": "Free Claude",
        "icon": "$(clear-all)"
      }
    ],
    "menus": {
      "view/title": [
        {
          "command": "freeClaudeChat.newSession",
          "when": "view == freeClaudeChat.view",
          "group": "navigation@1"
        },
        {
          "command": "freeClaudeChat.openTerminal",
          "when": "view == freeClaudeChat.view",
          "group": "navigation@2"
        }
      ],
      "editor/context": [
        {
          "command": "freeClaudeChat.addSelection",
          "when": "editorHasSelection",
          "group": "freeClaude@1"
        }
      ],
      "explorer/context": [
        {
          "command": "freeClaudeChat.addFile",
          "group": "freeClaude@1"
        }
      ]
    },
    "keybindings": [
      {
        "command": "freeClaudeChat.addSelection",
        "key": "ctrl+shift+a",
        "mac": "cmd+shift+a",
        "when": "editorHasSelection"
      }
    ],
    "configuration": {
      "title": "Free Claude Chat",
      "properties": {
        "freeClaudeChat.backendMode": {
          "type": "string",
          "enum": ["direct", "router"],
          "enumDescriptions": [
            "Напрямую к провайдеру (OpenRouter/Groq/Cerebras/Together/Gemini/Ollama)",
            "Через локальный Claude Code Router (порт 3456)"
          ],
          "default": "direct",
          "scope": "resource",
          "description": "Как обращаться к моделям. (можно задать отдельно для рабочей папки)"
        },
        "freeClaudeChat.provider": {
          "type": "string",
          "enum": ["openrouter", "groq", "cerebras", "together", "gemini", "nvidia", "github", "ollama", "router"],
          "default": "openrouter",
          "scope": "resource",
          "description": "Провайдер при режиме direct. github = бесплатный Claude/GPT через GitHub Models; nvidia = NVIDIA NIM (100+ моделей). (запоминается per-workspace)"
        },
        "freeClaudeChat.model": {
          "type": "string",
          "default": "deepseek/deepseek-chat-v3-0324:free",
          "scope": "resource",
          "description": "Модель по умолчанию (можно менять в панели; запоминается per-workspace)."
        },
        "freeClaudeChat.routerBaseUrl": {
          "type": "string",
          "default": "http://127.0.0.1:3456",
          "description": "URL локального Claude Code Router (режим router)."
        },
        "freeClaudeChat.apiKeys": {
          "type": "object",
          "default": {},
          "description": "Опционально: ключи провайдеров { openrouter, groq, cerebras, together, gemini }. Если пусто — берутся из переменных окружения OPENROUTER_API_KEY и т.д. Рекомендуется использовать команду 'Free Claude: Задать API-ключ' (хранится в SecretStorage)."
        },
        "freeClaudeChat.maxContextChars": {
          "type": "number",
          "default": 60000,
          "description": "Максимум символов контекста (обрезка длинных файлов)."
        },
        "freeClaudeChat.enableAgentEdits": {
          "type": "boolean",
          "default": true,
          "description": "Разрешить модели предлагать правки файлов (с предпросмотром диффа и подтверждением)."
        },
        "freeClaudeChat.temperature": {
          "type": "number",
          "default": 0.3,
          "description": "Температура генерации."
        },
        "freeClaudeChat.customSlashCommands": {
          "type": "array",
          "default": [],
          "description": "Свои слэш-команды. Каждая: { name, hint, prompt, agent }. В prompt используй {arg} как место для текста пользователя.",
          "items": {
            "type": "object",
            "properties": {
              "name": { "type": "string", "description": "имя без слэша, напр. sql" },
              "hint": { "type": "string", "description": "краткое описание" },
              "prompt": { "type": "string", "description": "шаблон промпта; {arg} = ввод пользователя" },
              "agent": { "type": "boolean", "description": "включать ли агентную правку файлов" }
            },
            "required": ["name", "prompt"]
          }
        },
        "freeClaudeChat.showTokenCounter": {
          "type": "boolean",
          "default": true,
          "description": "Показывать счётчик токенов сессии в шапке панели."
        }
      }
    }
  },
  "scripts": {
    "vscode:prepublish": "npm run build",
    "build": "node esbuild.js --production",
    "watch": "node esbuild.js --watch",
    "package": "vsce package --no-dependencies",
    "compile-tests": "tsc -p ./"
  },
  "devDependencies": {
    "@types/node": "^20.11.0",
    "@types/vscode": "^1.85.0",
    "esbuild": "^0.20.0",
    "typescript": "^5.4.0",
    "@vscode/vsce": "^2.24.0",
    "ovsx": "^0.9.0"
  }
}
