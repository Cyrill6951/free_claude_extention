{
  "$schema": "https://opencode.ai/config.json",
  "provider": {
    "openrouter": {
      "options": {
        "baseURL": "https://openrouter.ai/api/v1"
      },
      "models": {
        "deepseek/deepseek-chat-v3-0324:free": {},
        "deepseek/deepseek-r1:free": {},
        "qwen/qwen3-coder:free": {},
        "qwen/qwen3-235b-a22b:free": {},
        "meta-llama/llama-3.3-70b-instruct:free": {},
        "google/gemini-2.0-flash-exp:free": {},
        "moonshotai/kimi-k2:free": {}
      }
    },
    "cerebras": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "Cerebras (fast, 1M tok/day)",
      "options": {
        "baseURL": "https://api.cerebras.ai/v1"
      },
      "models": {
        "llama-3.3-70b": {},
        "gpt-oss-120b": {},
        "qwen-3-235b-a22b-instruct-2507": {}
      }
    },
    "together": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "Together AI",
      "options": {
        "baseURL": "https://api.together.xyz/v1"
      },
      "models": {
        "meta-llama/Llama-3.3-70B-Instruct-Turbo": {},
        "Qwen/Qwen2.5-Coder-32B-Instruct": {},
        "deepseek-ai/DeepSeek-R1-Distill-Llama-70B": {}
      }
    },
    "ollama": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "Ollama (local)",
      "options": {
        "baseURL": "http://localhost:11434/v1"
      },
      "models": {
        "qwen2.5-coder:7b": {},
        "deepseek-coder:6.7b": {},
        "llama3.1:8b": {}
      }
    }
  },
  "model": "openrouter/deepseek/deepseek-chat-v3-0324:free",
  "small_model": "openrouter/qwen/qwen3-coder:free"
}
