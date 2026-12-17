# Semver Audit - 2026-12-17

Цель: формально проверить semver discipline для user-visible изменений между `1.1.0-rc.1` и стабильным `1.1.0`.

## Scope

1. Публичный пакет `@sloi/ui-kit` (`package.json` exports, CSS-файлы, public component API).
2. `@sloi/tokens` не публикуется (`ignore` в Changesets, `publish.yml` публикует только корень), в audit не входит.

## Evidence

1. [Versioning policy](./versioning-policy.md)
2. [Breaking changes policy](./breaking-changes-policy.md)
3. [Release checklist](./release-checklist.md)
4. [CHANGELOG](../../CHANGELOG.md)
5. [UI-kit package exports](../../package.json)
6. `pnpm verify:layers` (Chromium, Firefox, WebKit) и `scripts/verify-exports.mjs`

## User-visible changes and semver class

| Change | Surface | Compatibility | Semver class |
| --- | --- | --- | --- |
| Каталог иконок 68 -> 85, новые имена без переименований (I2) | `@sloi/ui-kit` | Backward-compatible | `minor` |
| Подпуть `@sloi/ui-kit/icon-catalog` (I3) | новый export | Backward-compatible | `minor` |
| Подпуть `@sloi/ui-kit/icons/brands`, `BrandIcon` (I4) | новый export | Backward-compatible | `minor` |
| Role scales `--sloi-scale-accent/gray-*` (I6a), значения по умолчанию совпадают с прежними | CSS custom properties | Backward-compatible, рендер не меняется | `minor` |
| Пресеты `presets/accent-*.css`, `presets/gray-*.css` (I6c) | новые exports | Backward-compatible, подключаются явно | `minor` |
| Токены `--sloi-radius-full`, `--sloi-font-size-150`, `--sloi-z-*`; сырые значения в стилях заменены токенами (I7); 150ms -> 140ms, 200ms -> 220ms | CSS | Backward-compatible; визуальное отличие только в длительности двух переходов на 10-20 мс | `minor` |
| Слоёная сборка `layered/styles.css`, `layered/base.css`, `layered/presets/*` (D49) | новые exports | Backward-compatible: файлы по умолчанию не меняются и не получают слой (проверяет `verify-exports`) | `minor` |
| RTL: логические свойства вместо `left`/`right` | CSS Tier-1 компонентов | Для LTR без отличий | `patch` |
| Рефакторинг `Combobox` и виртуализации `DataTableV2`, восстановление `persistStateKey` при рендере | поведение без изменения API | Backward-compatible | `patch` |

## Breaking check

1. Удаления публичных экспортов: `0`.
2. Переименования публичных props/types: `0`.
3. Изменения default behavior с incompatibility-риском: `0`. Слой по умолчанию (D49) в 1.x намеренно не включён: это изменило бы каскад у приложений с глобальными reset и отключило бы стили в браузерах без `@layer`, а такие изменения допускаются только в `major`. Включение по умолчанию вынесено в 2.0.0 (ROADMAP D50, нужен RFC).
4. Требование `major` bump: не требуется.

## Decision

1. Набор изменений соответствует `minor` релизу (`new backward-compatible capabilities`).
2. Release bump: `1.1.0` (выход из pre-режима `rc`).
3. `major` не требуется, breaking changes не обнаружены.
