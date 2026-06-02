:root {
  --gap: 8px;
}
* { box-sizing: border-box; }
html, body {
  height: 100%;
  margin: 0;
  padding: 0;
  font-family: var(--vscode-font-family);
  font-size: var(--vscode-font-size);
  color: var(--vscode-foreground);
  background: var(--vscode-sideBar-background);
}
body {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

#toolbar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px;
  border-bottom: 1px solid var(--vscode-panel-border);
  flex: 0 0 auto;
}
#toolbar select {
  flex: 1;
  min-width: 0;
  background: var(--vscode-dropdown-background);
  color: var(--vscode-dropdown-foreground);
  border: 1px solid var(--vscode-dropdown-border);
  border-radius: 4px;
  padding: 3px 4px;
}
#toolbar button {
  background: transparent;
  color: var(--vscode-foreground);
  border: 1px solid var(--vscode-button-border, transparent);
  border-radius: 4px;
  cursor: pointer;
  padding: 3px 7px;
}
#toolbar button:hover { background: var(--vscode-toolbar-hoverBackground); }
#agentToggle { font-size: 12px; white-space: nowrap; display: flex; align-items: center; gap: 3px; }

/* Индикатор ключа */
#keyBtn.keyOk { outline: 1px solid var(--vscode-testing-iconPassed, #2ea043); border-radius: 4px; }
#keyBtn.keyMissing { outline: 1px solid var(--vscode-errorForeground); border-radius: 4px; animation: keyPulse 1.2s ease-in-out infinite; }
@keyframes keyPulse { 0%,100% { opacity: 1; } 50% { opacity: 0.45; } }

/* Вторая строка тулбара: профиль + агент + токены */
#toolbar2 {
  display: flex; align-items: center; gap: 8px;
  padding: 4px 6px;
  border-bottom: 1px solid var(--vscode-panel-border);
  flex: 0 0 auto;
}
#toolbar2 select {
  background: var(--vscode-dropdown-background);
  color: var(--vscode-dropdown-foreground);
  border: 1px solid var(--vscode-dropdown-border);
  border-radius: 4px; padding: 2px 4px; font-size: 12px;
}
#provider { max-width: 42%; }
#provider.hidden { display: none; }
#provider.limitFlash { outline: 2px solid var(--vscode-errorForeground); animation: limitPulse 0.5s ease-in-out 3; }
@keyframes limitPulse { 0%,100% { outline-color: var(--vscode-errorForeground); } 50% { outline-color: transparent; } }

.chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  background: var(--vscode-badge-background);
  color: var(--vscode-badge-foreground);
  border-radius: 10px;
  padding: 2px 8px;
}
.chip button {
  background: none; border: none; color: inherit; cursor: pointer; padding: 0; line-height: 1;
}

#messages {
  flex: 1 1 auto;
  overflow-y: auto;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.msg { display: flex; flex-direction: column; gap: 4px; }
.msg .role { font-size: 11px; opacity: 0.7; }
.msg.user .bubble {
  background: var(--vscode-input-background);
  border: 1px solid var(--vscode-input-border, var(--vscode-panel-border));
}
.msg.assistant .bubble {
  background: var(--vscode-editor-background);
  border: 1px solid var(--vscode-panel-border);
}
.bubble {
  padding: 8px 10px;
  border-radius: 8px;
  white-space: pre-wrap;
  word-wrap: break-word;
  line-height: 1.45;
}
.bubble pre {
  background: var(--vscode-textCodeBlock-background);
  padding: 8px;
  border-radius: 6px;
  overflow-x: auto;
}
.bubble code { font-family: var(--vscode-editor-font-family); }
.bubble pre code { background: none; }

.codeActions { display: flex; gap: 6px; margin-top: 4px; }
.codeActions button, .editActions button {
  font-size: 11px;
  cursor: pointer;
  border: 1px solid var(--vscode-button-border, transparent);
  border-radius: 4px;
  padding: 2px 8px;
  background: var(--vscode-button-secondaryBackground);
  color: var(--vscode-button-secondaryForeground);
}
.editCard {
  margin-top: 6px;
  border: 1px solid var(--vscode-panel-border);
  border-radius: 6px;
  padding: 6px 8px;
}
.editCard .path { font-family: var(--vscode-editor-font-family); font-size: 12px; }
.editActions { display: flex; gap: 6px; margin-top: 6px; }
.editActions .apply { background: var(--vscode-button-background); color: var(--vscode-button-foreground); }

.error {
  color: var(--vscode-errorForeground);
  border: 1px solid var(--vscode-errorForeground);
  border-radius: 6px;
  padding: 6px 8px;
  font-size: 12px;
}

#composer {
  flex: 0 0 auto;
  border-top: 1px solid var(--vscode-panel-border);
  padding: 6px;
}
#input {
  width: 100%;
  resize: vertical;
  background: var(--vscode-input-background);
  color: var(--vscode-input-foreground);
  border: 1px solid var(--vscode-input-border, var(--vscode-panel-border));
  border-radius: 6px;
  padding: 6px;
  font-family: inherit;
}
#composerBtns { display: flex; gap: 6px; margin-top: 6px; }
#composerBtns button {
  flex: 1;
  cursor: pointer;
  border: none;
  border-radius: 6px;
  padding: 6px;
}
#sendBtn { background: var(--vscode-button-background); color: var(--vscode-button-foreground); }
#sendBtn:hover { background: var(--vscode-button-hoverBackground); }
#stopBtn { background: var(--vscode-button-secondaryBackground); color: var(--vscode-button-secondaryForeground); }
#stopBtn:disabled { opacity: 0.5; cursor: default; }

.typing::after {
  content: '▋';
  animation: blink 1s steps(2) infinite;
}
@keyframes blink { 0%,50% { opacity: 1; } 50.01%,100% { opacity: 0; } }

/* История сессий */
.hidden { display: none !important; }
#historyPanel {
  flex: 0 0 auto;
  max-height: 40%;
  overflow-y: auto;
  border-bottom: 1px solid var(--vscode-panel-border);
  background: var(--vscode-editorWidget-background);
}
.historyHeader {
  display: flex; justify-content: space-between; align-items: center;
  padding: 6px 8px; font-size: 12px; opacity: 0.8;
  position: sticky; top: 0; background: var(--vscode-editorWidget-background);
}
.historyHeader button { background: none; border: none; color: inherit; cursor: pointer; }
.sessionRow {
  display: grid;
  grid-template-columns: 1fr auto auto;
  align-items: center;
  gap: 6px;
  padding: 5px 8px;
  cursor: pointer;
  border-top: 1px solid var(--vscode-panel-border);
}
.sessionRow:hover { background: var(--vscode-list-hoverBackground); }
.sessionRow.active { background: var(--vscode-list-activeSelectionBackground); color: var(--vscode-list-activeSelectionForeground); }
.sessionRow .sTitle { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; }
.sessionRow .sTime { font-size: 10px; opacity: 0.6; }
.sessionRow .sDel { background: none; border: none; color: inherit; cursor: pointer; opacity: 0.6; }
.sessionRow .sDel:hover { opacity: 1; color: var(--vscode-errorForeground); }
.empty { padding: 10px; font-size: 12px; opacity: 0.6; text-align: center; }

/* Картинки */
#attachments { display: flex; flex-wrap: wrap; gap: 4px; padding: 0 6px; flex: 0 0 auto; }
#attachments:not(:empty) { padding: 6px; }
.imgChip { padding-left: 4px; }
.miniThumb { width: 18px; height: 18px; object-fit: cover; border-radius: 3px; vertical-align: middle; }
.imgGallery { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 6px; }
.thumb { max-width: 160px; max-height: 160px; border-radius: 6px; border: 1px solid var(--vscode-panel-border); }
#imgBtn { flex: 0 0 auto !important; padding: 6px 10px; background: var(--vscode-button-secondaryBackground); color: var(--vscode-button-secondaryForeground); }

/* Код-блоки: панель, копирование, подсветка */
.codeBlock { margin-top: 6px; border: 1px solid var(--vscode-panel-border); border-radius: 6px; overflow: hidden; }
.codeBar {
  display: flex; justify-content: space-between; align-items: center;
  padding: 3px 6px; background: var(--vscode-editorGroupHeader-tabsBackground, var(--vscode-textCodeBlock-background));
  font-size: 11px;
}
.codeLang { opacity: 0.7; text-transform: lowercase; }
.codeBarBtns { display: flex; gap: 6px; }
.codeBtn {
  font-size: 11px; cursor: pointer;
  border: 1px solid var(--vscode-button-border, transparent); border-radius: 4px;
  padding: 1px 7px;
  background: var(--vscode-button-secondaryBackground); color: var(--vscode-button-secondaryForeground);
}
.codeBtn:hover { background: var(--vscode-button-hoverBackground); }
.codeBlock pre { margin: 0; border-radius: 0; }

/* Токены подсветки */
.tok-keyword { color: var(--vscode-symbolIcon-keywordForeground, #c586c0); font-weight: 600; }
.tok-string  { color: var(--vscode-debugTokenExpression-string, #ce9178); }
.tok-number  { color: var(--vscode-debugTokenExpression-number, #b5cea8); }
.tok-comment { color: var(--vscode-descriptionForeground, #6a9955); font-style: italic; }
.tok-func    { color: var(--vscode-symbolIcon-functionForeground, #dcdcaa); }

/* Действия истории */
.histActions { display: flex; gap: 4px; }

/* Поиск по истории */
#sessionSearch {
  width: calc(100% - 12px);
  margin: 6px;
  padding: 4px 6px;
  background: var(--vscode-input-background);
  color: var(--vscode-input-foreground);
  border: 1px solid var(--vscode-input-border, var(--vscode-panel-border));
  border-radius: 4px;
}

/* Слэш-команды (попап) */
#slashPop {
  border: 1px solid var(--vscode-panel-border);
  border-radius: 6px;
  background: var(--vscode-editorWidget-background);
  margin-bottom: 6px;
  max-height: 180px;
  overflow-y: auto;
}
#slashPop.hidden { display: none; }
.slashItem {
  display: flex; justify-content: space-between; gap: 8px;
  padding: 4px 8px; cursor: pointer; font-size: 12px;
}
.slashItem:hover, .slashItem.sel { background: var(--vscode-list-activeSelectionBackground); color: var(--vscode-list-activeSelectionForeground); }
.slashName { font-family: var(--vscode-editor-font-family); }
.slashHint { opacity: 0.7; }

/* Undo на карточке правки */
.editStatus { font-size: 11px; opacity: 0.8; margin-left: 6px; }
.editActions .undo { background: var(--vscode-button-secondaryBackground); color: var(--vscode-button-secondaryForeground); }
.editBulk { margin-top: 6px; }
.editBulk .undoAll {
  font-size: 11px; cursor: pointer;
  border: 1px solid var(--vscode-button-border, transparent); border-radius: 4px;
  padding: 3px 10px;
  background: var(--vscode-button-secondaryBackground); color: var(--vscode-button-secondaryForeground);
}

/* Счётчик токенов */
#tokenCounter {
  font-size: 10px; opacity: 0.7; white-space: nowrap;
  padding: 1px 6px; border: 1px solid var(--vscode-panel-border); border-radius: 10px;
}

/* Drag-and-drop оверлей */
body.dragging::after {
  content: 'Отпустите изображение, чтобы прикрепить';
  position: fixed; inset: 0;
  display: flex; align-items: center; justify-content: center;
  background: color-mix(in srgb, var(--vscode-editor-background) 70%, transparent);
  border: 2px dashed var(--vscode-focusBorder);
  font-size: 13px; z-index: 1000; pointer-events: none;
}
