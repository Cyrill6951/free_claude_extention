import * as vscode from 'vscode';
import { resolveEndpoint } from './providers';

// Контент сообщения: либо строка, либо мультимодальные части (текст + картинки)
export type ContentPart =
  | { type: 'text'; text: string }
  | { type: 'image_url'; image_url: { url: string } };

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string | ContentPart[];
}

export interface StreamCallbacks {
  onDelta: (text: string) => void;
  onDone: (full: string) => void;
  onError: (err: string) => void;
}

/**
 * Потоковый запрос к OpenAI-совместимому API.
 * Использует глобальный fetch (Node 18+ / VS Code 1.85+) и ручной парсинг SSE.
 */
export async function streamChat(
  ctx: vscode.ExtensionContext,
  messages: ChatMessage[],
  modelOverride: string | undefined,
  token: vscode.CancellationToken,
  cb: StreamCallbacks
): Promise<void> {
  let endpoint;
  try {
    endpoint = await resolveEndpoint(ctx, modelOverride);
  } catch (e: any) {
    cb.onError(e?.message || String(e));
    return;
  }

  const cfg = vscode.workspace.getConfiguration('freeClaudeChat');
  const temperature = cfg.get<number>('temperature', 0.3);

  const controller = new AbortController();
  token.onCancellationRequested(() => controller.abort());

  let full = '';
  try {
    const res = await fetch(endpoint.url, {
      method: 'POST',
      headers: endpoint.headers,
      signal: controller.signal,
      body: JSON.stringify({
        model: endpoint.model,
        messages,
        temperature,
        stream: true
      })
    });

    if (!res.ok || !res.body) {
      const errText = await safeText(res);
      cb.onError(`HTTP ${res.status}: ${errText}`);
      return;
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      // SSE: строки вида "data: {...}\n\n"
      let idx;
      while ((idx = buffer.indexOf('\n')) >= 0) {
        const line = buffer.slice(0, idx).trim();
        buffer = buffer.slice(idx + 1);
        if (!line || !line.startsWith('data:')) continue;
        const data = line.slice(5).trim();
        if (data === '[DONE]') {
          cb.onDone(full);
          return;
        }
        try {
          const json = JSON.parse(data);
          const delta = json.choices?.[0]?.delta?.content
            ?? json.choices?.[0]?.message?.content
            ?? '';
          if (delta) {
            full += delta;
            cb.onDelta(delta);
          }
        } catch {
          // частичный JSON — ждём следующий чанк
          buffer = 'data: ' + data + '\n' + buffer;
          break;
        }
      }
    }
    cb.onDone(full);
  } catch (e: any) {
    if (e?.name === 'AbortError') {
      cb.onDone(full);
    } else {
      cb.onError(e?.message || String(e));
    }
  }
}

async function safeText(res: Response): Promise<string> {
  try {
    const t = await res.text();
    return t.slice(0, 500);
  } catch {
    return '(нет тела ответа)';
  }
}
