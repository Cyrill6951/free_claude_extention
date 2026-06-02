import * as vscode from 'vscode';
import { ChatMessage } from './chatClient';

export interface Session {
  id: string;
  title: string;
  createdAt: number;
  updatedAt: number;
  messages: ChatMessage[];
}

const STORE_KEY = 'freeClaudeChat.sessions';
const MAX_SESSIONS = 50;

/** Хранилище сессий в globalState (переживает перезапуск VS Code). */
export class SessionStore {
  constructor(private readonly ctx: vscode.ExtensionContext) {}

  list(): Session[] {
    const all = this.ctx.globalState.get<Session[]>(STORE_KEY) || [];
    return all.sort((a, b) => b.updatedAt - a.updatedAt);
  }

  get(id: string): Session | undefined {
    return this.list().find((s) => s.id === id);
  }

  async save(session: Session): Promise<void> {
    const all = this.ctx.globalState.get<Session[]>(STORE_KEY) || [];
    const idx = all.findIndex((s) => s.id === session.id);
    session.updatedAt = Date.now();
    if (idx >= 0) all[idx] = session;
    else all.unshift(session);
    // ограничиваем количество
    const trimmed = all.sort((a, b) => b.updatedAt - a.updatedAt).slice(0, MAX_SESSIONS);
    await this.ctx.globalState.update(STORE_KEY, trimmed);
  }

  async delete(id: string): Promise<void> {
    const all = (this.ctx.globalState.get<Session[]>(STORE_KEY) || []).filter((s) => s.id !== id);
    await this.ctx.globalState.update(STORE_KEY, all);
  }

  async clearAll(): Promise<void> {
    await this.ctx.globalState.update(STORE_KEY, []);
  }

  /** Все сессии как есть (для экспорта). */
  raw(): Session[] {
    return this.ctx.globalState.get<Session[]>(STORE_KEY) || [];
  }

  /** Импорт массива сессий с дедупликацией по id (новые перезаписывают старые по updatedAt). */
  async importSessions(incoming: Session[]): Promise<number> {
    const existing = this.raw();
    const map = new Map<string, Session>();
    for (const s of existing) map.set(s.id, s);
    let added = 0;
    for (const s of incoming) {
      if (!s || !s.id || !Array.isArray(s.messages)) continue;
      const prev = map.get(s.id);
      if (!prev || (s.updatedAt || 0) >= (prev.updatedAt || 0)) {
        map.set(s.id, s);
        if (!prev) added++;
      }
    }
    const merged = Array.from(map.values())
      .sort((a, b) => b.updatedAt - a.updatedAt)
      .slice(0, MAX_SESSIONS);
    await this.ctx.globalState.update(STORE_KEY, merged);
    return added;
  }

  newSession(): Session {
    const now = Date.now();
    return {
      id: 'sess_' + now.toString(36) + Math.random().toString(36).slice(2, 7),
      title: 'Новая сессия',
      createdAt: now,
      updatedAt: now,
      messages: []
    };
  }
}

/** Сформировать заголовок из первого пользовательского сообщения. */
export function deriveTitle(messages: ChatMessage[]): string {
  const firstUser = messages.find((m) => m.role === 'user');
  if (!firstUser) return 'Новая сессия';
  const text =
    typeof firstUser.content === 'string'
      ? firstUser.content
      : firstUser.content.find((p) => p.type === 'text')?.['text'] || 'Сессия';
  return text.replace(/\s+/g, ' ').trim().slice(0, 48) || 'Сессия';
}
