# 🚀 Публикация расширения

Расширение можно опубликовать в **VS Code Marketplace** (для VS Code) и **Open VSX**
(для VSCodium, Cursor, Gitpod и др.).

---

## Подготовка

1. **Имя издателя (publisher).** В `package.json` уже стоит `"publisher": "free-claude-code"` —
   замени на свой. Издателя нужно создать заранее:
   - Marketplace: https://marketplace.visualstudio.com/manage
   - Open VSX: один раз `npx ovsx create-namespace <publisher> -p <OVSX_PAT>`

2. **Токены доступа (PAT):**
   - **VSCE_PAT** — Azure DevOps → User Settings → Personal Access Tokens →
     scope **Marketplace → Manage**. https://dev.azure.com
   - **OVSX_PAT** — https://open-vsx.org/user-settings/tokens

---

## Вариант 1 — вручную из терминала

```bash
cd vscode-extension
npm install
npm run build

# VS Code Marketplace
npx @vscode/vsce publish --no-dependencies -p <VSCE_PAT>

# Open VSX
npx ovsx publish -p <OVSX_PAT>
```
Или сначала собрать пакет, потом опубликовать готовый файл:
```bash
npx @vscode/vsce package --no-dependencies -o free-claude-chat.vsix
npx @vscode/vsce publish --packagePath free-claude-chat.vsix -p <VSCE_PAT>
npx ovsx publish free-claude-chat.vsix -p <OVSX_PAT>
```

---

## Вариант 2 — автоматически через GitHub Actions

Workflow: `.github/workflows/publish.yml` (внутри папки `vscode-extension`).

1. Добавь секреты репозитория (**Settings → Secrets and variables → Actions**):
   - `VSCE_PAT`
   - `OVSX_PAT`
2. Создай git-тег версии и запушь — публикация запустится автоматически:
   ```bash
   git tag v0.2.0
   git push origin v0.2.0
   ```
3. Либо запусти вручную (**Actions → Publish Extension → Run workflow**),
   с галкой *dryRun* для проверки сборки без публикации.

Workflow также прикрепляет `.vsix` к GitHub Release.

> ⚠️ Если переносишь workflow в корень репозитория, перемести его в общий `.github/workflows/`
> и поправь `working-directory`/`cache-dependency-path` под структуру проекта.

---

## Версионирование
Соблюдай semver в `package.json` (`MAJOR.MINOR.PATCH`). Версия тега должна совпадать
с версией в `package.json`. Marketplace не даст опубликовать уже существующую версию
(используй `--skip-duplicate` при необходимости).

## Локальная установка без публикации
```bash
npm run package
code --install-extension free-claude-chat-0.2.0.vsix
```
