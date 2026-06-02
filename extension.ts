// @ts-check
(function () {
  const vscode = acquireVsCodeApi();
  const $ = (id) => document.getElementById(id);
  const messagesEl = $('messages');
  const attachEl = $('attachments');
  const inputEl = /** @type {HTMLTextAreaElement} */ ($('input'));
  const modelEl = /** @type {HTMLSelectElement} */ ($('model'));
  const agentEl = /** @type {HTMLInputElement} */ ($('agent'));
  const sendBtn = $('sendBtn');
  const stopBtn = $('stopBtn');
  const providerEl = /** @type {HTMLSelectElement} */ ($('provider'));
  const profileEl = /** @type {HTMLSelectElement} */ ($('profile'));
  const imgBtn = $('imgBtn');
  const historyPanel = $('historyPanel');
  const sessionListEl = $('sessionList');
  const sessionSearch = $('sessionSearch');

  let currentAssistantBubble = null;
  let streaming = false;
  let allSessions = [];
  let slashCommands = [];

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function renderMarkdown(text) {
    const parts = [];
    let last = 0;
    const re = /```(\w+)?\n?([\s\S]*?)```/g;
    let m;
    while ((m = re.exec(text)) !== null) {
      if (m.index > last) parts.push({ type: 'text', value: text.slice(last, m.index) });
      parts.push({ type: 'code', lang: m[1] || '', value: m[2] });
      last = re.lastIndex;
    }
    if (last < text.length) parts.push({ type: 'text', value: text.slice(last) });
    return parts.map((p) => {
      if (p.type === 'code') {
        const raw = p.value.replace(/\n$/, '');
        const highlighted = (window.__fcHighlight ? window.__fcHighlight(raw, p.lang) : escapeHtml(raw));
        const cmd = raw.trim();
        const runBtn = /^(npm |yarn |pnpm |git |node |python |pip |bash |sh |docker |cd |ls |mkdir )/.test(cmd)
          ? `<button class="codeBtn" data-run="${escapeAttr(cmd)}">▶ В терминал</button>`
          : '';
        const langLabel = p.lang ? `<span class="codeLang">${escapeHtml(p.lang)}</span>` : '';
        return `<div class="codeBlock">
          <div class="codeBar">${langLabel}<span class="codeBarBtns">${runBtn}<button class="codeBtn copyBtn" data-copy="${escapeAttr(raw)}">⧉ Копировать</button></span></div>
          <pre><code>${highlighted}</code></pre>
        </div>`;
      }
      return escapeHtml(p.value).replace(/`([^`]+)`/g, '<code>$1</code>');
    }).join('');
  }

  function escapeAttr(s) {
    return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function addMessage(role, text, images) {
    const wrap = document.createElement('div');
    wrap.className = 'msg ' + role;
    const r = document.createElement('div');
    r.className = 'role';
    r.textContent = role === 'user' ? 'Вы' : 'Ассистент';
    const b = document.createElement('div');
    b.className = 'bubble';
    if (images && images.length) {
      const gallery = document.createElement('div');
      gallery.className = 'imgGallery';
      images.forEach((src) => {
        const im = document.createElement('img');
        im.src = src; im.className = 'thumb';
        gallery.appendChild(im);
      });
      b.appendChild(gallery);
    }
    const body = document.createElement('div');
    body.innerHTML = role === 'user' ? escapeHtml(text) : renderMarkdown(text);
    b.appendChild(body);
    b._body = body;
    wrap.appendChild(r);
    wrap.appendChild(b);
    messagesEl.appendChild(wrap);
    scrollDown();
    return b;
  }

  function scrollDown() { messagesEl.scrollTop = messagesEl.scrollHeight; }
  function setStreaming(on) { streaming = on; sendBtn.disabled = on; stopBtn.disabled = !on; }

  function send() {
    const text = inputEl.value.trim();
    if (!text || streaming) return;
    inputEl.value = '';
    vscode.postMessage({ type: 'send', text, agent: agentEl.checked });
  }

  sendBtn.addEventListener('click', send);
  stopBtn.addEventListener('click', () => vscode.postMessage({ type: 'stop' }));
  $('newBtn').addEventListener('click', () => vscode.postMessage({ type: 'newSession' }));
  $('settingsBtn').addEventListener('click', () => vscode.postMessage({ type: 'openSettings' }));
  $('keyBtn').addEventListener('click', () => vscode.postMessage({ type: 'setApiKey' }));
  $('imgBtn').addEventListener('click', () => vscode.postMessage({ type: 'attachImage' }));
  $('historyBtn').addEventListener('click', () => historyPanel.classList.toggle('hidden'));
  $('clearSessions').addEventListener('click', () => vscode.postMessage({ type: 'clearSessions' }));
  $('exportSessions').addEventListener('click', () => vscode.postMessage({ type: 'exportSessions' }));
  $('importSessions').addEventListener('click', () => vscode.postMessage({ type: 'importSessions' }));
  sessionSearch.addEventListener('input', () => renderSessions(filterSessions(sessionSearch.value)));
  modelEl.addEventListener('change', () => vscode.postMessage({ type: 'setModel', model: modelEl.value }));
  providerEl.addEventListener('change', () => vscode.postMessage({ type: 'setProvider', provider: providerEl.value }));
  profileEl.addEventListener('change', () => {
    if (profileEl.value) { vscode.postMessage({ type: 'applyProfile', id: profileEl.value }); profileEl.value = ''; }
  });

  inputEl.addEventListener('keydown', (e) => {
    const pop = $('slashPop');
    if (pop && !pop.classList.contains('hidden')) {
      const items = Array.from(pop.querySelectorAll('.slashItem'));
      let idx = items.findIndex((el) => el.classList.contains('sel'));
      if (e.key === 'ArrowDown') { e.preventDefault(); setSel(items, (idx + 1) % items.length); return; }
      if (e.key === 'ArrowUp') { e.preventDefault(); setSel(items, (idx - 1 + items.length) % items.length); return; }
      if (e.key === 'Enter' || e.key === 'Tab') {
        if (idx >= 0) { e.preventDefault(); applySlash(items[idx].dataset.name); return; }
      }
      if (e.key === 'Escape') { pop.classList.add('hidden'); return; }
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); send(); }
  });

  // Подсказки слэш-команд
  inputEl.addEventListener('input', () => {
    const val = inputEl.value;
    if (/^\/\w*$/.test(val.trim()) && val.trim().length >= 1 && slashCommands.length) {
      showSlashPop(val.trim().slice(1).toLowerCase());
    } else {
      hideSlashPop();
    }
  });

  function showSlashPop(prefix) {
    let pop = $('slashPop');
    if (!pop) {
      pop = document.createElement('div');
      pop.id = 'slashPop';
      $('composer').insertBefore(pop, $('composer').firstChild);
    }
    const matches = slashCommands.filter((c) => c.name.startsWith(prefix));
    if (!matches.length) { hideSlashPop(); return; }
    pop.classList.remove('hidden');
    pop.innerHTML = matches.map((c, i) =>
      `<div class="slashItem${i === 0 ? ' sel' : ''}" data-name="${c.name}">
         <span class="slashName">${c.title}</span><span class="slashHint">${escapeHtml(c.hint)}</span>
       </div>`).join('');
    pop.querySelectorAll('.slashItem').forEach((el) => {
      el.addEventListener('click', () => applySlash(el.dataset.name));
    });
  }
  function hideSlashPop() { const pop = $('slashPop'); if (pop) pop.classList.add('hidden'); }
  function setSel(items, i) { items.forEach((el, k) => el.classList.toggle('sel', k === i)); }
  function applySlash(name) {
    const rest = inputEl.value.replace(/^\/\w*/, '').replace(/^\s+/, '');
    inputEl.value = '/' + name + ' ' + rest;
    hideSlashPop();
    inputEl.focus();
  }

  // Вставка картинки из буфера (Ctrl+V)
  inputEl.addEventListener('paste', (e) => {
    const items = (e.clipboardData && e.clipboardData.items) || [];
    for (const it of items) {
      if (it.type && it.type.startsWith('image/')) {
        const file = it.getAsFile();
        if (file) { e.preventDefault(); readImageFile(file); }
      }
    }
  });

  // Drag-and-drop картинок на всю панель
  ['dragover', 'drop'].forEach((ev) => {
    document.body.addEventListener(ev, (e) => { e.preventDefault(); e.stopPropagation(); });
  });
  document.body.addEventListener('dragenter', () => document.body.classList.add('dragging'));
  document.body.addEventListener('dragleave', (e) => {
    if (e.target === document.body) document.body.classList.remove('dragging');
  });
  document.body.addEventListener('drop', (e) => {
    document.body.classList.remove('dragging');
    const files = (e.dataTransfer && e.dataTransfer.files) || [];
    for (const f of files) {
      if (f.type && f.type.startsWith('image/')) readImageFile(f);
    }
  });

  function readImageFile(file) {
    const reader = new FileReader();
    reader.onload = () => {
      vscode.postMessage({ type: 'addImageData', dataUrl: reader.result, name: file.name || 'image' });
    };
    reader.readAsDataURL(file);
  }

  messagesEl.addEventListener('click', (e) => {
    const t = /** @type {HTMLElement} */ (e.target);
    if (t.dataset && t.dataset.run) {
      vscode.postMessage({ type: 'runInTerminal', command: t.dataset.run });
    } else if (t.dataset && t.dataset.copy !== undefined) {
      const text = t.getAttribute('data-copy') || '';
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (_) {}
      document.body.removeChild(ta);
      const old = t.textContent; t.textContent = '✓ Скопировано';
      setTimeout(() => { t.textContent = old; }, 1200);
    }
  });

  window.addEventListener('message', (event) => {
    const msg = event.data;
    switch (msg.type) {
      case 'models': {
        // провайдеры
        if (msg.providers) {
          providerEl.innerHTML = '';
          for (const p of msg.providers) {
            const o = document.createElement('option');
            o.value = p.id; o.textContent = p.label;
            if (p.id === msg.provider) o.selected = true;
            providerEl.appendChild(o);
          }
          // в режиме router выпадашка провайдера не нужна
          providerEl.classList.toggle('hidden', msg.mode === 'router');
        }
        // профили
        if (msg.profiles && profileEl.options.length <= 1) {
          for (const pr of msg.profiles) {
            const o = document.createElement('option');
            o.value = pr.id; o.textContent = pr.label;
            profileEl.appendChild(o);
          }
        }
        // модели
        modelEl.innerHTML = '';
        for (const m of msg.models) {
          const opt = document.createElement('option');
          opt.value = m; opt.textContent = m;
          if (m === msg.current) opt.selected = true;
          modelEl.appendChild(opt);
        }
        // кнопка картинок только для vision-моделей
        imgBtn.classList.toggle('hidden', !msg.vision);
        // индикатор ключа
        updateKeyIndicator(msg.keyOk, msg.mode);
        break;
      }
      case 'sessions':
        allSessions = msg.sessions || [];
        renderSessions(filterSessions(sessionSearch.value));
        break;
      case 'slashCommands':
        slashCommands = msg.commands || [];
        break;
      case 'editUndone':
        markUndone(msg.path);
        break;
      case 'tokens': {
        const tc = $('tokenCounter');
        if (!msg.show) { tc.classList.add('hidden'); }
        else { tc.classList.remove('hidden'); tc.textContent = '~' + msg.label + ' tok'; }
        break;
      }
      case 'attachments':
        renderAttachments(msg.context, msg.images);
        break;
      case 'userMessage':
        addMessage('user', msg.text, msg.images);
        break;
      case 'replayMessage':
        addMessage(msg.role, msg.text, msg.images);
        break;
      case 'replayEdits':
        if (messagesEl.lastElementChild) {
          const bubble = messagesEl.lastElementChild.querySelector('.bubble');
          if (bubble) renderEdits(bubble, msg.edits);
        }
        break;
      case 'assistantStart':
        currentAssistantBubble = addMessage('assistant', '');
        currentAssistantBubble._body.classList.add('typing');
        currentAssistantBubble._raw = '';
        setStreaming(true);
        break;
      case 'assistantDelta':
        if (currentAssistantBubble) {
          currentAssistantBubble._raw += msg.text;
          currentAssistantBubble._body.innerHTML = renderMarkdown(currentAssistantBubble._raw);
          scrollDown();
        }
        break;
      case 'assistantDone':
        if (currentAssistantBubble) {
          currentAssistantBubble._body.classList.remove('typing');
          if (msg.edits && msg.edits.length) renderEdits(currentAssistantBubble, msg.edits);
        }
        setStreaming(false);
        currentAssistantBubble = null;
        break;
      case 'reset':
        messagesEl.innerHTML = '';
        setStreaming(false);
        break;
      case 'editApplied':
        break;
      case 'error': {
        const err = document.createElement('div');
        err.className = 'error';
        if (msg.rateLimited) {
          err.innerHTML = '⚠ Лимит провайдера (429). Смени провайдера/модель в шапке ' +
            'или включи профиль «🔁 Авто-fallback».<br>' + escapeHtml(msg.text);
          tc_flashLimit();
        } else {
          err.textContent = '⚠ ' + msg.text;
        }
        messagesEl.appendChild(err);
        scrollDown();
        setStreaming(false);
        if (currentAssistantBubble) currentAssistantBubble._body.classList.remove('typing');
        break;
      }
    }
  });

  function tc_flashLimit() {
    // мигаем выпадашкой провайдера, подсказывая сменить его
    providerEl.classList.add('limitFlash');
    setTimeout(() => providerEl.classList.remove('limitFlash'), 2500);
  }

  function updateKeyIndicator(keyOk, mode) {
    const btn = $('keyBtn');
    if (mode === 'router') {
      // в режиме router ключ не нужен в расширении
      btn.textContent = '🔑';
      btn.classList.remove('keyOk', 'keyMissing');
      btn.title = 'Режим router: ключи задаются в роутере';
      return;
    }
    if (keyOk) {
      btn.textContent = '🔑';
      btn.classList.add('keyOk'); btn.classList.remove('keyMissing');
      btn.title = 'Ключ задан. Нажми, чтобы изменить';
    } else {
      btn.textContent = '🔓';
      btn.classList.add('keyMissing'); btn.classList.remove('keyOk');
      btn.title = 'Ключ не задан! Нажми, чтобы добавить';
    }
  }

  function filterSessions(q) {
    q = (q || '').trim().toLowerCase();
    if (!q) return allSessions;
    return allSessions.filter((s) => (s.title || '').toLowerCase().includes(q));
  }

  function markUndone(path) {
    // визуально отметить применённые карточки этого файла как откатанные
    messagesEl.querySelectorAll('.editCard').forEach((card) => {
      const p = card.querySelector('.path');
      if (p && p.textContent && p.textContent.includes(path)) {
        const status = card.querySelector('.editStatus');
        if (status) status.textContent = '↩ откатано';
      }
    });
  }

  function renderSessions(sessions) {
    sessionListEl.innerHTML = '';
    if (!sessions.length) {
      sessionListEl.innerHTML = '<div class="empty">Ничего не найдено</div>';
      return;
    }
    sessions.forEach((s) => {
      const row = document.createElement('div');
      row.className = 'sessionRow' + (s.current ? ' active' : '');
      const d = new Date(s.updatedAt);
      const time = d.toLocaleDateString() + ' ' + d.toLocaleTimeString().slice(0, 5);
      row.innerHTML = `<span class="sTitle">${escapeHtml(s.title)}</span>
        <span class="sTime">${time}</span>
        <button class="sDel" title="Удалить">✕</button>`;
      row.querySelector('.sTitle').addEventListener('click', () => {
        vscode.postMessage({ type: 'loadSession', id: s.id });
        historyPanel.classList.add('hidden');
      });
      row.querySelector('.sTime').addEventListener('click', () => {
        vscode.postMessage({ type: 'loadSession', id: s.id });
        historyPanel.classList.add('hidden');
      });
      row.querySelector('.sDel').addEventListener('click', (e) => {
        e.stopPropagation();
        vscode.postMessage({ type: 'deleteSession', id: s.id });
      });
      sessionListEl.appendChild(row);
    });
  }

  function renderAttachments(context, images) {
    attachEl.innerHTML = '';
    (context || []).forEach((it, i) => {
      const chip = document.createElement('span');
      chip.className = 'chip';
      const label = it.kind === 'selection' ? `${it.path}:${it.startLine}-${it.endLine}` : it.path;
      chip.innerHTML = `📎 ${escapeHtml(label)} <button>✕</button>`;
      chip.querySelector('button').addEventListener('click', () =>
        vscode.postMessage({ type: 'removeContext', index: i }));
      attachEl.appendChild(chip);
    });
    (images || []).forEach((img, i) => {
      const chip = document.createElement('span');
      chip.className = 'chip imgChip';
      chip.innerHTML = `<img class="miniThumb" src="${img.dataUrl}"> ${escapeHtml(img.name)} <button>✕</button>`;
      chip.querySelector('button').addEventListener('click', () =>
        vscode.postMessage({ type: 'removeImage', index: i }));
      attachEl.appendChild(chip);
    });
  }

  function renderEdits(bubble, edits) {
    edits.forEach((edit) => {
      const card = document.createElement('div');
      card.className = 'editCard';
      card.innerHTML = `<div class="path">✏ ${escapeHtml(edit.path)} <span class="editStatus"></span></div>
        <div class="editActions">
          <button class="preview">Показать дифф</button>
          <button class="apply">Применить</button>
          <button class="undo">↩ Откатить</button>
        </div>`;
      const status = card.querySelector('.editStatus');
      card.querySelector('.preview').addEventListener('click', () =>
        vscode.postMessage({ type: 'previewEdit', edit }));
      card.querySelector('.apply').addEventListener('click', () => {
        vscode.postMessage({ type: 'applyEdit', edit });
        status.textContent = '✓ применено';
      });
      card.querySelector('.undo').addEventListener('click', () =>
        vscode.postMessage({ type: 'undoLastEdit' }));
      bubble.appendChild(card);
    });
    if (edits.length > 1) {
      const bar = document.createElement('div');
      bar.className = 'editBulk';
      bar.innerHTML = `<button class="undoAll">↩ Откатить все (${edits.length})</button>`;
      bar.querySelector('.undoAll').addEventListener('click', () =>
        vscode.postMessage({ type: 'undoAllEdits' }));
      bubble.appendChild(bar);
    }
    scrollDown();
  }

  vscode.postMessage({ type: 'ready' });
})();
