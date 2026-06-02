import { ChatMessage, ContentPart } from './chatClient';

/**
 * Грубая оценка числа токенов без внешних зависимостей.
 * Эвристика: ~4 символа на токен для текста + фикс. стоимость за картинку.
 * Это приблизительно (±20%), но достаточно для индикатора в шапке.
 */

const CHARS_PER_TOKEN = 4;
const IMAGE_TOKENS = 1000; // усреднённая «стоимость» одной картинки для vision-моделей

function partTokens(part: ContentPart): number {
  if (part.type === 'text') return Math.ceil((part.text || '').length / CHARS_PER_TOKEN);
  if (part.type === 'image_url') return IMAGE_TOKENS;
  return 0;
}

export function estimateMessageTokens(m: ChatMessage): number {
  if (typeof m.content === 'string') {
    return Math.ceil(m.content.length / CHARS_PER_TOKEN) + 4; // +оверхед роли
  }
  return m.content.reduce((sum, p) => sum + partTokens(p), 0) + 4;
}

export function estimateConversationTokens(messages: ChatMessage[]): number {
  return messages.reduce((sum, m) => sum + estimateMessageTokens(m), 0);
}

export function formatTokens(n: number): string {
  if (n >= 1000) return (n / 1000).toFixed(n >= 10000 ? 0 : 1) + 'k';
  return String(n);
}
