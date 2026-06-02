// @ts-check
// Лёгкая подсветка синтаксиса без внешних зависимостей (работает в песочнице webview).
// Поддерживает базово: js/ts, python, json, bash, html. Для прочих — нейтральная подсветка строк/чисел/комментариев.
(function () {
  const KEYWORDS = {
    common: ['if', 'else', 'for', 'while', 'return', 'function', 'class', 'const', 'let', 'var',
      'import', 'export', 'from', 'new', 'try', 'catch', 'finally', 'throw', 'await', 'async',
      'def', 'elif', 'lambda', 'pass', 'with', 'as', 'in', 'is', 'not', 'and', 'or', 'None',
      'True', 'False', 'null', 'true', 'false', 'undefined', 'public', 'private', 'static',
      'void', 'int', 'string', 'boolean', 'interface', 'type', 'enum', 'extends', 'implements',
      'this', 'super', 'yield', 'switch', 'case', 'break', 'continue', 'default', 'do', 'then',
      'fi', 'echo', 'fn', 'struct', 'impl', 'mut', 'use', 'pub', 'match', 'self']
  };

  function escapeHtml(s) {
    return s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  }

  // Токенайзер: бережно экранируем и оборачиваем в span с классами.
  function highlight(code, lang) {
    const kwSet = new Set(KEYWORDS.common);
    let out = '';
    let i = 0;
    const n = code.length;

    const isIdentStart = (c) => /[A-Za-z_$]/.test(c);
    const isIdent = (c) => /[A-Za-z0-9_$]/.test(c);

    while (i < n) {
      const c = code[i];

      // комментарии // и #
      if ((c === '/' && code[i + 1] === '/') || c === '#') {
        let j = i;
        while (j < n && code[j] !== '\n') j++;
        out += `<span class="tok-comment">${escapeHtml(code.slice(i, j))}</span>`;
        i = j;
        continue;
      }
      // блочный комментарий /* */
      if (c === '/' && code[i + 1] === '*') {
        let j = i + 2;
        while (j < n && !(code[j] === '*' && code[j + 1] === '/')) j++;
        j = Math.min(n, j + 2);
        out += `<span class="tok-comment">${escapeHtml(code.slice(i, j))}</span>`;
        i = j;
        continue;
      }
      // строки ' " `
      if (c === '"' || c === "'" || c === '`') {
        const quote = c;
        let j = i + 1;
        while (j < n && code[j] !== quote) {
          if (code[j] === '\\') j++;
          j++;
        }
        j = Math.min(n, j + 1);
        out += `<span class="tok-string">${escapeHtml(code.slice(i, j))}</span>`;
        i = j;
        continue;
      }
      // числа
      if (/[0-9]/.test(c)) {
        let j = i;
        while (j < n && /[0-9._xXa-fA-F]/.test(code[j])) j++;
        out += `<span class="tok-number">${escapeHtml(code.slice(i, j))}</span>`;
        i = j;
        continue;
      }
      // идентификаторы / ключевые слова
      if (isIdentStart(c)) {
        let j = i;
        while (j < n && isIdent(code[j])) j++;
        const word = code.slice(i, j);
        // функция: слово, за которым (
        let k = j;
        while (k < n && /\s/.test(code[k])) k++;
        if (kwSet.has(word)) {
          out += `<span class="tok-keyword">${escapeHtml(word)}</span>`;
        } else if (code[k] === '(') {
          out += `<span class="tok-func">${escapeHtml(word)}</span>`;
        } else {
          out += escapeHtml(word);
        }
        i = j;
        continue;
      }
      // прочее
      out += escapeHtml(c);
      i++;
    }
    return out;
  }

  // экспорт в window для main.js
  window.__fcHighlight = highlight;
})();
