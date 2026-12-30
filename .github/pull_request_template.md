## Что сделано

<!-- 1–3 предложения: что изменилось и зачем. -->

## Изменения для потребителей

<!-- Новое, исправления, breaking changes. Для breaking: ссылка на раздел миграции и RFC. Если изменений нет, напишите «нет». -->

## Как проверить

<!-- Шаги или stories, где видно изменение. -->

## Чек-лист

- [ ] `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm test:a11y`, `pnpm docs:check`
- [ ] `pnpm build` (если менялись экспорты или стили)
- [ ] `pnpm storybook:build` и `pnpm test:stories-a11y`
- [ ] `pnpm test:visual` (если менялся внешний вид)
- [ ] Добавлен changeset (если изменение видно потребителю)
- [ ] TSDoc по [стандарту](../docs/governance/documentation-standard.md)
