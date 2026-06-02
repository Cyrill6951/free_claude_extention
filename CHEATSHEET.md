import * as vscode from 'vscode';

export type ProviderId = 'openrouter' | 'groq' | 'cerebras' | 'together' | 'gemini' | 'nvidia' | 'ollama' | 'github' | 'router';

interface ProviderInfo {
  label: string;        // человекочитаемое имя для шапки
  baseUrl: string;       // OpenAI-совместимый базовый URL (без /chat/completions)
  envKey?: string;       // имя переменной окружения с ключом
  defaultModel: string;
  models: string[];
  /** Модели этого провайдера, поддерживающие приём изображений (vision). */
  visionModels?: string[];
}

export const PROVIDERS: Record<ProviderId, ProviderInfo> = {
  openrouter: {
    label: 'OpenRouter',
    baseUrl: 'https://openrouter.ai/api/v1',
    envKey: 'OPENROUTER_API_KEY',
    defaultModel: 'deepseek/deepseek-chat-v3-0324:free',
    models: [
      'deepseek/deepseek-chat-v3-0324:free',
      'deepseek/deepseek-r1:free',
      'qwen/qwen3-coder:free',
      'qwen/qwen3-235b-a22b:free',
      'meta-llama/llama-3.3-70b-instruct:free',
      'google/gemini-2.0-flash-exp:free',
      'openai/gpt-oss-20b:free',
      'anthropic/claude-3.5-sonnet',
      'anthropic/claude-3.5-haiku'
    ],
    visionModels: [
      'google/gemini-2.0-flash-exp:free',
      'anthropic/claude-3.5-sonnet',
      'qwen/qwen2.5-vl-72b-instruct'
    ]
  },
  groq: {
    label: 'Groq',
    baseUrl: 'https://api.groq.com/openai/v1',
    envKey: 'GROQ_API_KEY',
    defaultModel: 'llama-3.3-70b-versatile',
    models: ['llama-3.3-70b-versatile', 'qwen-2.5-coder-32b', 'deepseek-r1-distill-llama-70b', 'llama-3.1-8b-instant']
  },
  cerebras: {
    label: 'Cerebras',
    baseUrl: 'https://api.cerebras.ai/v1',
    envKey: 'CEREBRAS_API_KEY',
    defaultModel: 'llama-3.3-70b',
    models: ['llama-3.3-70b', 'gpt-oss-120b', 'qwen-3-235b-a22b-instruct-2507']
  },
  together: {
    label: 'Together',
    baseUrl: 'https://api.together.xyz/v1',
    envKey: 'TOGETHER_API_KEY',
    defaultModel: 'meta-llama/Llama-3.3-70B-Instruct-Turbo',
    models: ['meta-llama/Llama-3.3-70B-Instruct-Turbo', 'Qwen/Qwen2.5-Coder-32B-Instruct', 'deepseek-ai/DeepSeek-R1-Distill-Llama-70B'],
    visionModels: ['meta-llama/Llama-3.2-90B-Vision-Instruct-Turbo']
  },
  gemini: {
    label: 'Gemini',
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai',
    envKey: 'GEMINI_API_KEY',
    defaultModel: 'gemini-2.0-flash',
    models: ['gemini-2.0-flash', 'gemini-2.5-flash'],
    visionModels: ['gemini-2.0-flash', 'gemini-2.5-flash']
  },
  nvidia: {
    label: 'NVIDIA NIM',
    baseUrl: 'https://integrate.api.nvidia.com/v1',
    envKey: 'NVIDIA_API_KEY',
    defaultModel: 'meta/llama-3.3-70b-instruct',
    models: [
      'meta/llama-3.3-70b-instruct',
      'qwen/qwen2.5-coder-32b-instruct',
      'deepseek-ai/deepseek-r1',
      'nvidia/llama-3.1-nemotron-70b-instruct',
      'meta/llama-3.2-90b-vision-instruct'
    ],
    visionModels: ['meta/llama-3.2-90b-vision-instruct']
  },
  github: {
    label: 'GitHub Models (Claude/GPT free)',
    baseUrl: 'https://models.github.ai/inference',
    envKey: 'GITHUB_TOKEN',
    defaultModel: 'openai/gpt-4o-mini',
    models: [
      'openai/gpt-4o',
      'openai/gpt-4o-mini',
      'anthropic/claude-3.5-sonnet',
      'meta/llama-3.3-70b-instruct',
      'deepseek/deepseek-r1'
    ],
    visionModels: ['openai/gpt-4o', 'openai/gpt-4o-mini', 'anthropic/claude-3.5-sonnet']
  },
  ollama: {
    label: 'Ollama (локально)',
    baseUrl: 'http://localhost:11434/v1',
    defaultModel: 'qwen2.5-coder:7b',
    models: ['qwen2.5-coder:7b', 'deepseek-coder:6.7b', 'llama3.1:8b', 'llava:7b'],
    visionModels: ['llava:7b']
  },
  router: {
    label: 'Claude Code Router',
    baseUrl: 'http://127.0.0.1:3456',
    defaultModel: 'openrouter,deepseek/deepseek-chat-v3-0324:free',
    models: [
      'openrouter,deepseek/deepseek-chat-v3-0324:free',
      'openrouter,qwen/qwen3-coder:free',
      'cerebras,llama-3.3-70b',
      'groq,llama-3.3-70b-versatile',
      'gemini,gemini-2.0-flash',
      'ollama,qwen2.5-coder:7b'
    ],
    visionModels: ['gemini,gemini-2.0-flash']
  }
};

/** Профили-пресеты: быстрый выбор провайдера+модели под задачу. */
export interface ModelProfile {
  id: string;
  label: string;
  provider: ProviderId;
  model: string;
  /** Если true — профиль переключает в режим router (авто-fallback), а не direct. */
  router?: boolean;
}

export const MODEL_PROFILES: ModelProfile[] = [
  { id: 'code',     label: '💻 Код',             provider: 'openrouter', model: 'deepseek/deepseek-chat-v3-0324:free' },
  { id: 'reason',   label: '🧠 Рассуждение',     provider: 'openrouter', model: 'deepseek/deepseek-r1:free' },
  { id: 'long',     label: '📜 Длинный контекст', provider: 'gemini',    model: 'gemini-2.0-flash' },
  { id: 'fast',     label: '⚡ Быстро',           provider: 'cerebras',   model: 'llama-3.3-70b' },
  { id: 'vision',   label: '🖼️ Картинки',         provider: 'gemini',     model: 'gemini-2.0-flash' },
  { id: 'claude',   label: '🟣 Claude (бесплатно)', provider: 'github',  model: 'anthropic/claude-3.5-sonnet' },
  { id: 'nvidia',   label: '🟩 NVIDIA',           provider: 'nvidia',     model: 'meta/llama-3.3-70b-instruct' },
  { id: 'local',    label: '🔒 Локально',         provider: 'ollama',     model: 'qwen2.5-coder:7b' },
  { id: 'fallback', label: '🔁 Авто-fallback (router)', provider: 'openrouter', model: 'openrouter,deepseek/deepseek-chat-v3-0324:free', router: true }
];

/** Есть ли ключ у провайдера (ollama не требует ключа). */
export async function hasApiKey(ctx: vscode.ExtensionContext, provider: ProviderId): Promise<boolean> {
  const info = PROVIDERS[provider];
  if (!info || !info.envKey) return true; // провайдер без ключа (ollama) — считаем «ок»
  const key = await getApiKey(ctx, provider);
  return !!key;
}

// Кэш динамического каталога моделей NVIDIA (на время сессии).
let nvidiaCache: { ts: number; models: string[] } | null = null;
const NVIDIA_CACHE_MS = 24 * 60 * 60 * 1000;

/** Подтянуть актуальный список моделей NVIDIA через /v1/models. Фолбэк — статический список. */
export async function fetchNvidiaModels(ctx: vscode.ExtensionContext): Promise<string[]> {
  const fallback = PROVIDERS.nvidia.models;
  if (nvidiaCache && Date.now() - nvidiaCache.ts < NVIDIA_CACHE_MS) return nvidiaCache.models;
  const key = await getApiKey(ctx, 'nvidia');
  if (!key) return fallback;
  try {
    const res = await fetch('https://integrate.api.nvidia.com/v1/models', {
      headers: { Authorization: `Bearer ${key}` }
    });
    if (!res.ok) return fallback;
    const json: any = await res.json();
    const ids: string[] = (json.data || []).map((m: any) => m.id).filter(Boolean);
    if (!ids.length) return fallback;
    // сортируем и оставляем разумный объём для выпадашки
    ids.sort();
    nvidiaCache = { ts: Date.now(), models: ids };
    return ids;
  } catch {
    return fallback;
  }
}

/** Проверка: поддерживает ли модель vision (по списку visionModels или эвристике). */
export function modelSupportsVision(provider: ProviderId, model: string): boolean {
  const info = PROVIDERS[provider];
  if (!info) return false;
  if (info.visionModels && info.visionModels.includes(model)) return true;
  // эвристика по названию
  return /(vision|vl|gemini|gpt-4o|claude-3|llava|flash)/i.test(model);
}

export async function setSecretKey(ctx: vscode.ExtensionContext, provider: string, key: string) {
  await ctx.secrets.store(`freeClaudeChat.key.${provider}`, key);
}

export async function getApiKey(ctx: vscode.ExtensionContext, provider: ProviderId): Promise<string | undefined> {
  // 1) SecretStorage
  const secret = await ctx.secrets.get(`freeClaudeChat.key.${provider}`);
  if (secret) return secret;
  // 2) Настройка apiKeys
  const cfg = vscode.workspace.getConfiguration('freeClaudeChat');
  const keys = cfg.get<Record<string, string>>('apiKeys') || {};
  if (keys[provider]) return keys[provider];
  // 3) Переменная окружения
  const env = PROVIDERS[provider].envKey;
  if (env && process.env[env]) return process.env[env];
  return undefined;
}

export interface ResolvedEndpoint {
  url: string;            // полный URL chat/completions
  headers: Record<string, string>;
  model: string;         // финальный id модели для тела запроса
}

/** Возвращает endpoint и заголовки для текущих настроек. */
export async function resolveEndpoint(
  ctx: vscode.ExtensionContext,
  modelOverride?: string
): Promise<ResolvedEndpoint> {
  const cfg = vscode.workspace.getConfiguration('freeClaudeChat');
  const mode = cfg.get<string>('backendMode', 'direct');

  if (mode === 'router') {
    const base = cfg.get<string>('routerBaseUrl', 'http://127.0.0.1:3456');
    // Роутер ожидает Anthropic-совместимый или OpenAI-совместимый путь; CCR проксирует OpenAI.
    return {
      url: `${base.replace(/\/$/, '')}/v1/chat/completions`,
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer router' },
      model: modelOverride || cfg.get<string>('model') || PROVIDERS.router.defaultModel
    };
  }

  const provider = (cfg.get<string>('provider', 'openrouter') as ProviderId);
  const info = PROVIDERS[provider];
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };

  if (info.envKey) {
    const key = await getApiKey(ctx, provider);
    if (!key) {
      throw new Error(
        `Не задан API-ключ для ${provider}. Выполни команду «Free Claude: Задать API-ключ» ` +
        `или задай переменную окружения ${info.envKey}.`
      );
    }
    headers['Authorization'] = `Bearer ${key}`;
    if (provider === 'openrouter') {
      headers['HTTP-Referer'] = 'https://github.com/free-claude-code';
      headers['X-Title'] = 'Free Claude Chat (VS Code)';
    }
  }

  return {
    url: `${info.baseUrl}/chat/completions`,
    headers,
    model: modelOverride || cfg.get<string>('model') || info.defaultModel
  };
}

export function listModelsForCurrentMode(): {
  mode: string;
  provider: string;
  models: string[];
  providers: { id: string; label: string }[];
  visionModels: string[];
} {
  const cfg = vscode.workspace.getConfiguration('freeClaudeChat');
  const mode = cfg.get<string>('backendMode', 'direct');
  // список провайдеров для выпадашки в шапке (router идёт отдельным режимом)
  const providers = (Object.keys(PROVIDERS) as ProviderId[])
    .filter((p) => p !== 'router')
    .map((p) => ({ id: p, label: PROVIDERS[p].label }));

  if (mode === 'router') {
    return { mode, provider: 'router', models: PROVIDERS.router.models, providers, visionModels: PROVIDERS.router.visionModels || [] };
  }
  const provider = cfg.get<string>('provider', 'openrouter') as ProviderId;
  return {
    mode,
    provider,
    models: PROVIDERS[provider]?.models || [],
    providers,
    visionModels: PROVIDERS[provider]?.visionModels || []
  };
}
