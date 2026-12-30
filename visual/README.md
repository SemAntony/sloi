# Визуальные регрессии (Playwright)

Снимки делаются со статической сборки Storybook, поэтому сначала нужен `pnpm storybook:build`.

```bash
pnpm storybook:build          # собрать storybook-static
pnpm test:visual              # сравнить с базовыми снимками
pnpm test:visual:update       # осознанно обновить базовые снимки после изменения дизайна
```

- Тема переключается глобалом Storybook: `/iframe.html?id=<story-id>&viewMode=story&globals=theme:dark`.
- Базовые снимки лежат в `visual/*.spec.ts-snapshots/`, в имени файла суффикс ОС (`-darwin`, `-linux`):
  шрифты и сглаживание на macOS и Linux различаются, поэтому снимки с Mac не годятся для Linux-CI.
- Новый компонент: добавить его story-id в массив в `*.visual.spec.ts` (или новый файл), запустить
  `pnpm test:visual:update`, открыть получившиеся PNG и проверить их глазами перед коммитом.
- Анимации отключены (`animations: 'disabled'`, `reducedMotion: 'reduce'`), допуск на различие нулевой.
- Отчёт о падении: `playwright-report/` (в git не попадает), `pnpm exec playwright show-report`.

## Linux-снимки и CI (D33b)

Job `visual` в `quality-gate.yml` идёт внутри образа `mcr.microsoft.com/playwright:v1.65.1-noble`, и Linux-снимки (`*-chromium-linux.png`) должны быть сгенерированы в том же образе, иначе шрифты и сглаживание не совпадут. Тег образа обязан совпадать с версией `@playwright/test` (это проверяет `src/test/playwright-image.test.ts`): при обновлении Playwright меняйте тег в `quality-gate.yml` и здесь, затем пересоздайте снимки.

Пересоздать Linux-снимки на Mac (Apple Silicon нужен `--platform linux/amd64`, как у раннера GitHub; сначала `pnpm storybook:build`):

```bash
docker run --rm --platform linux/amd64 --ipc=host -e CI=1 -v "$PWD":/work -w /work \
  mcr.microsoft.com/playwright:v1.65.1-noble \
  node node_modules/@playwright/test/cli.js test --update-snapshots
```

После обновления откройте получившиеся `*-linux.png` и проверьте их глазами перед коммитом. Снимки `-darwin` остаются для локальной проверки на Mac. Падение в CI: артефакт `playwright-report` в запуске workflow.
