// Слэш-команды чата. Превращают короткую команду в развёрнутый промпт.
// Пример: "/fix почему падает" -> промпт с инструкцией исправить + текст пользователя.

export interface SlashCommand {
  name: string;        // без слэша
  title: string;       // подпись для подсказки
  hint: string;        // краткое описание
  /** Собирает финальный промпт из аргумента пользователя. */
  build: (arg: string) => string;
  /** Включить ли агентный режим (правки файлов) для этой команды. */
  agent?: boolean;
}

export const SLASH_COMMANDS: SlashCommand[] = [
  {
    name: 'explain',
    title: '/explain',
    hint: 'объяснить код из контекста',
    build: (a) =>
      `Объясни подробно, что делает код ниже (из приложенного контекста). ` +
      `Опиши логику, краевые случаи и возможные проблемы.${a ? '\n\nДополнительно: ' + a : ''}`
  },
  {
    name: 'fix',
    title: '/fix',
    hint: 'найти и исправить баг',
    agent: true,
    build: (a) =>
      `Найди и исправь ошибку в коде из контекста. Сначала кратко объясни причину, ` +
      `затем дай исправление в виде блока edit с полным новым содержимым файла.${a ? '\n\nДетали: ' + a : ''}`
  },
  {
    name: 'tests',
    title: '/tests',
    hint: 'сгенерировать юнит-тесты',
    agent: true,
    build: (a) =>
      `Напиши юнит-тесты для кода из контекста. Используй принятый в проекте тест-фреймворк ` +
      `(если не ясно — выбери популярный для языка). Дай тесты блоком edit в подходящем файле.${a ? '\n\nУточнение: ' + a : ''}`
  },
  {
    name: 'refactor',
    title: '/refactor',
    hint: 'отрефакторить код',
    agent: true,
    build: (a) =>
      `Отрефактори код из контекста: улучшай читаемость, устрани дублирование, сохрани поведение. ` +
      `Дай результат блоком edit с полным новым содержимым файла.${a ? '\n\nЦель: ' + a : ''}`
  },
  {
    name: 'docs',
    title: '/docs',
    hint: 'добавить комментарии/документацию',
    agent: true,
    build: (a) =>
      `Добавь понятные комментарии и docstring/JSDoc к коду из контекста, не меняя логику. ` +
      `Верни блок edit с полным новым содержимым файла.${a ? '\n\nСтиль: ' + a : ''}`
  },
  {
    name: 'commit',
    title: '/commit',
    hint: 'предложить сообщение коммита',
    build: (a) =>
      `На основе изменений/кода из контекста предложи сообщение коммита в стиле Conventional Commits ` +
      `(заголовок + при необходимости тело). Только текст коммита.${a ? '\n\nКонтекст: ' + a : ''}`
  },
  {
    name: 'review',
    title: '/review',
    hint: 'код-ревью',
    build: (a) =>
      `Проведи код-ревью кода из контекста: баги, безопасность, производительность, читаемость. ` +
      `Короткие пункты, в конце вердикт.${a ? '\n\nФокус: ' + a : ''}`
  }
];

/** Описание кастомной команды из настроек пользователя. */
export interface CustomSlash {
  name: string;
  hint?: string;
  prompt: string;     // шаблон с плейсхолдером {arg}
  agent?: boolean;
}

/** Преобразовать кастомные команды из настроек в SlashCommand[]. */
export function buildCustomCommands(custom: CustomSlash[]): SlashCommand[] {
  return (custom || [])
    .filter((c) => c && c.name && c.prompt)
    .map((c) => ({
      name: c.name.toLowerCase().replace(/[^a-z0-9_]/g, ''),
      title: '/' + c.name,
      hint: c.hint || 'кастомная команда',
      agent: !!c.agent,
      build: (arg: string) => c.prompt.includes('{arg}')
        ? c.prompt.replace(/\{arg\}/g, arg)
        : (c.prompt + (arg ? '\n\n' + arg : ''))
    }));
}

/** Полный список команд = встроенные + кастомные (кастомные перекрывают по имени). */
export function allCommands(custom: CustomSlash[] = []): SlashCommand[] {
  const customCmds = buildCustomCommands(custom);
  const names = new Set(customCmds.map((c) => c.name));
  return [...customCmds, ...SLASH_COMMANDS.filter((c) => !names.has(c.name))];
}

export function parseSlash(
  input: string,
  custom: CustomSlash[] = []
): { command: SlashCommand; prompt: string } | null {
  const m = input.match(/^\/(\w+)\s*([\s\S]*)$/);
  if (!m) return null;
  const cmd = allCommands(custom).find((c) => c.name === m[1].toLowerCase());
  if (!cmd) return null;
  return { command: cmd, prompt: cmd.build(m[2].trim()) };
}
