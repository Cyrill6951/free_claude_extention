import * as vscode from 'vscode';
import { ChatViewProvider } from './ChatViewProvider';
import { setSecretKey } from './providers';

export function activate(context: vscode.ExtensionContext) {
  const provider = new ChatViewProvider(context);

  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider(ChatViewProvider.viewType, provider, {
      webviewOptions: { retainContextWhenHidden: true }
    })
  );

  // Открыть чат (фокус на панели)
  context.subscriptions.push(
    vscode.commands.registerCommand('freeClaudeChat.openChat', () => {
      vscode.commands.executeCommand('freeClaudeChat.view.focus');
    })
  );

  // Добавить выделенный текст в чат как контекст
  context.subscriptions.push(
    vscode.commands.registerCommand('freeClaudeChat.addSelection', () => {
      const editor = vscode.window.activeTextEditor;
      if (!editor || editor.selection.isEmpty) {
        vscode.window.showInformationMessage('Нет выделенного текста.');
        return;
      }
      const sel = editor.selection;
      const text = editor.document.getText(sel);
      const rel = vscode.workspace.asRelativePath(editor.document.uri);
      provider.addContext({
        kind: 'selection',
        path: rel,
        startLine: sel.start.line + 1,
        endLine: sel.end.line + 1,
        content: text
      });
      vscode.commands.executeCommand('freeClaudeChat.view.focus');
    })
  );

  // Добавить файл целиком
  context.subscriptions.push(
    vscode.commands.registerCommand('freeClaudeChat.addFile', async (uri?: vscode.Uri) => {
      const target = uri || vscode.window.activeTextEditor?.document.uri;
      if (!target) {
        vscode.window.showInformationMessage('Файл не выбран.');
        return;
      }
      try {
        const bytes = await vscode.workspace.fs.readFile(target);
        const content = Buffer.from(bytes).toString('utf8');
        provider.addContext({
          kind: 'file',
          path: vscode.workspace.asRelativePath(target),
          content
        });
        vscode.commands.executeCommand('freeClaudeChat.view.focus');
      } catch (e) {
        vscode.window.showErrorMessage('Не удалось прочитать файл: ' + String(e));
      }
    })
  );

  // Новая сессия
  context.subscriptions.push(
    vscode.commands.registerCommand('freeClaudeChat.newSession', () => provider.newSession())
  );

  // Терминал агента
  context.subscriptions.push(
    vscode.commands.registerCommand('freeClaudeChat.openTerminal', () => provider.openAgentTerminal())
  );

  // История сессий (фокус панели)
  context.subscriptions.push(
    vscode.commands.registerCommand('freeClaudeChat.history', () => {
      vscode.commands.executeCommand('freeClaudeChat.view.focus');
    })
  );

  // Экспорт / импорт сессий
  context.subscriptions.push(
    vscode.commands.registerCommand('freeClaudeChat.exportSessions', () => provider.triggerExport())
  );
  context.subscriptions.push(
    vscode.commands.registerCommand('freeClaudeChat.importSessions', () => provider.triggerImport())
  );

  // Откатить последнюю агентную правку
  context.subscriptions.push(
    vscode.commands.registerCommand('freeClaudeChat.undoLastEdit', () => provider.triggerUndo())
  );
  // Откатить все правки сессии
  context.subscriptions.push(
    vscode.commands.registerCommand('freeClaudeChat.undoAllEdits', () => provider.triggerUndoAll())
  );

  // Задать API-ключ (в безопасное хранилище)
  context.subscriptions.push(
    vscode.commands.registerCommand('freeClaudeChat.setApiKey', async () => {
      const prov = await vscode.window.showQuickPick(
        ['openrouter', 'groq', 'cerebras', 'together', 'gemini', 'nvidia', 'github'],
        { placeHolder: 'Провайдер для ключа (github = бесплатный Claude; nvidia = NVIDIA NIM)' }
      );
      if (!prov) return;
      const key = await vscode.window.showInputBox({
        prompt: `API-ключ для ${prov}`,
        password: true,
        ignoreFocusOut: true
      });
      if (key) {
        await setSecretKey(context, prov, key.trim());
        vscode.window.showInformationMessage(`Ключ для ${prov} сохранён в SecretStorage.`);
        provider.refresh();
      }
    })
  );
}

export function deactivate() {}
