# 🤖 Бесплатный AI code-review в CI (GitHub Actions)

Workflow `.github/workflows/ai-code-review.yml` автоматически комментирует каждый Pull Request
ревью от ИИ — **бесплатно**, через **GitHub Models** (встроенный сервис GitHub).

## Чем хорош этот способ
- ❌ Не нужен платный API-ключ и секреты — используется встроенный `GITHUB_TOKEN`.
- ✅ Доступ к моделям (GPT-4o, Llama и др.) через permission `models: read`.
- 🔁 Бот обновляет свой прошлый комментарий, а не плодит новые.

## Установка (1 минута)
1. Скопируй файл в свой репозиторий по тому же пути:
   ```
   .github/workflows/ai-code-review.yml
   ```
2. Закоммить и запушь в ветку по умолчанию.
3. Открой любой Pull Request — через минуту появится комментарий **«🤖 AI Code Review»**.

> Репозиторий должен иметь доступ к GitHub Models (включено для большинства аккаунтов
> с Copilot/Models). Для приватных репозиториев организации админ может включить Models
> в настройках.

## Что делает workflow
1. Собирает `git diff` PR (исключая lock-файлы, `dist/`, `build/`), при необходимости усекает.
2. Отправляет diff в GitHub Models с system-промптом «senior engineer review».
3. Публикует ответ как комментарий к PR (на русском; вердикт APPROVE/COMMENT/REQUEST_CHANGES).

## Настройка
- **Модель:** поменяй `openai/gpt-4o` в шаге *AI-ревью* (например на `meta-llama/Llama-3.3-70B-Instruct`).
- **Язык ответа:** в `SYSTEM` замени `Respond in Russian` на нужный.
- **Размер diff:** лимит `12000` строк в шаге *Собрать diff*.
- **Когда запускать:** блок `on.pull_request.types`.

## Альтернатива — официальный action
Можно упростить запрос через `actions/ai-inference@v1`:
```yaml
      - name: Run AI Review
        id: ai
        uses: actions/ai-inference@v1
        with:
          model: openai/gpt-4o
          system-prompt: "You are a senior engineer reviewing a PR. Reply in Russian."
          prompt: |
            Review this diff:
            ${{ steps.diff.outputs.text }}
      - run: echo "${{ steps.ai.outputs.response }}"
```

## Частые проблемы
| Проблема | Решение |
|---|---|
| `403` / нет доступа к Models | включи GitHub Models для репозитория/организации |
| комментарий не появился | проверь `permissions: pull-requests: write` в workflow |
| пустой ответ | diff слишком большой — уменьши лимит строк |
| лимит запросов | у GitHub Models есть суточные лимиты, повтори позже |
