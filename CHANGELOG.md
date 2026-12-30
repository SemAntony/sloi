# Changelog

## 2.0.0

### Major Changes

- 0ba6f4d: **Breaking:** `styles.css`, `base.css` and `presets/*.css` are now inside `@layer sloi`. Unlayered CSS of your app, including global resets, overrides component styles. Before: `button { padding: 0 }` lost to the kit. After: put it in `@layer base` and declare `@layer base, sloi, components, utilities;`. Requires Chrome 99, Safari 15.4, Firefox 97. `layered/*` paths are deprecated. See `docs/adoption/migration-2.0.md`.
- 3e05745: **Breaking:** `DatePicker`, `DataTableV2` and their types are no longer exported from the package root. Import them from `@sloi/ui-kit/date-picker` and `@sloi/ui-kit/data-table-v2`. See `docs/adoption/migration-2.0.md`.

### Patch Changes

- 9eb7f8a: `FileUploader` with `name` now sends the selected and dropped files with the surrounding form.
- a74d915: `DatePicker`: a range no longer closes after the first click (a range is now at least two days), an explicit `locale` translates the calendar, and `required` blocks form submission.
- b79f244: `DataTable` and `DataTableV2` keep the row selection between pages in server mode.
- b79f244: `DataTable` and `DataTableV2`: with `onRowClick`, Enter and Space on a control inside a row now activate that control.
- 220c67a: `Combobox` lists all options when reopened after a selection, with the selected one active.
- 2a67d6f: `NumberField` no longer rewrites the text while you type when `min` or `max` is set; the value is clamped on blur.

## 1.1.0

### Minor Changes

- dd46a96: New opt-in cascade layer build: `@sloi/ui-kit/layered/styles.css`, `@sloi/ui-kit/layered/base.css` and `@sloi/ui-kit/layered/presets/*.css` contain the same rules as the default files, wrapped in `@layer sloi`, so a plain consumer class overrides kit styles without raising specificity or using `!important`. Declare the layer order once at the top of your main stylesheet: `@layer base, sloi, components, utilities;`. Use the layered files for everything you import (styles, base and presets), never a mix. The default `styles.css`, `base.css` and `presets/*.css` are unchanged and stay unlayered; a layer by default is planned for 2.0.0. Layers need Chrome 99, Safari 15.4 or Firefox 97.
- c7af3bc: Icon catalog grows from 68 to 85 curated icons, no existing name changes. New icons: `IconArrowUpRight`, `IconPlay`, `IconSun`, `IconMoon`, `IconMonitor`, `IconLanguages`, `IconCircleUserRound`, `IconRocket`, `IconBoxes`, `IconSlidersHorizontal`, `IconLock`, `IconPaperclip`, `IconFile`, `IconFileSpreadsheet`, `IconImage`, `IconInbox`, `IconMessagesSquare`. Two categories are added to `ICON_LIBRARY` and `ICON_LIBRARY_CATEGORIES`: `files` and `communication` (existing categories keep their keys).
- 6e7b725: New server-readable subpath `@sloi/ui-kit/icon-catalog`: plain data without a client directive (`ICON_CATALOG`, `ICON_CATALOG_CATEGORIES`, `ICON_CATALOG_COUNT`, `getIconCatalogEntry`, `getIconCatalogEntriesByCategory`) with the name, primary category and `mirrorInRtl` flag of every icon, safe to import in Server Components. `ICON_LIBRARY` entries get a `mirrorInRtl` field and a new `forms` category is added. Primary categories are rebalanced without adding or removing icons: `system` shrinks (`Mail`, `Phone`, `Bell` move to `communication`, `FileText`, `FolderOpen` to `files`, `Home`, `ExternalLink` to `navigation`, `Share2`, `Link2` to `actions`, `Calendar`, `Eye`, `EyeOff` to `forms`), so code that iterates `ICON_LIBRARY.system` now sees fewer icons. Icon export names are unchanged.
- da7d93d: New opt-in subpath `@sloi/ui-kit/icons/brands` with 11 brand marks (`BrandFacebook`, `BrandInstagram`, `BrandYouTube`, `BrandTikTok`, `BrandWhatsApp`, `BrandX`, `BrandTelegram`, `BrandReddit`, `BrandDiscord`, `BrandGitHub`, `BrandSlack`) and a `BrandIcon` component (`variant="mono"` draws the mark in `currentColor`, `variant="brand"` uses the owner's official colours), with the same accessibility contract as `Icon`. The marks are not part of the root entry, so they cost nothing for consumers who do not import them. Brand metadata (`BRAND_CATALOG`, `BRAND_CATALOG_COUNT`, `getBrandCatalogEntry`: official colour, guidelines URL, source, recolour restriction) is plain data readable in Server Components from `@sloi/ui-kit/icon-catalog`. Brand marks are trademarks of their owners: follow the linked guidelines (TikTok forbids recolouring, prefer `variant="brand"`) and do not imply endorsement.
- cda07d3: Optional colour presets: `@sloi/ui-kit/presets/accent-<family>.css` (17 families) and `@sloi/ui-kit/presets/gray-<family>.css` (5 families). Import the ones you need after `styles.css` and set `data-accent` / `data-gray` on `<html>` or on any element to retheme its subtree; it works together with `data-theme="dark"`, nested in either direction. Every accent x gray combination passes the WCAG AA contrast pairs in both themes, so some bright families use a one-step darker primary button in the light theme. Nothing changes for apps that do not import a preset.
- 701b29c: New public CSS custom properties `--sloi-scale-accent-1..11` and `--sloi-scale-gray-1..11` (the role scales). They default to the `blue` and `slate` palette steps, and every semantic colour that used `blue` or `slate` now reaches it through them, so the rendered colours are unchanged in both themes. They are the hook for the upcoming `data-accent` and `data-gray` presets; you can already override them on any element to retheme a subtree. Components keep using semantic tokens only.
- 3d6f746: New foundation tokens: `--sloi-radius-full` (pill and circle shapes), `--sloi-font-size-150` (0.8125rem, the small text size) and the layer scale `--sloi-z-overlay` (50), `--sloi-z-modal` (51), `--sloi-z-toast` (100). Component styles now read durations, spacing, font sizes, radii and layers from the tokens instead of raw values. Values are unchanged apart from two transitions: 150ms became 140ms and 200ms became 220ms. Nothing changes for apps that do not override these tokens.
- a97de48: Первый релиз через Changesets: подпути `@sloi/ui-kit/date-picker` и `@sloi/ui-kit/data-table-v2`, `Button` (`loading`, `danger`, слоты иконок), токены `interactive-danger-*`, тесты и исправления доступности. Корневые `DatePicker` и `DataTableV2` помечены `@deprecated` в пользу подпутей. Полный список накопленных до этого изменений: раздел `[Unreleased]` ниже в этом файле.

### Patch Changes

- 7cf2d15: Внутренний рефакторинг без изменения API: сброс активного пункта в `Combobox` и состояние виртуализации в `DataTableV2` (фокус строки, скролл, высота вьюпорта) теперь вычисляются во время рендера, а не в эффектах и не через чтение ref. Поведение сохранено, лишний кадр со старыми значениями убран.
- 9b8342d: `DataTable` и `DataTableV2`: состояние из `persistStateKey` восстанавливается во время рендера через `useSyncExternalStore`, а не в эффекте. В клиентском рендере сохранённые сортировка, страница и видимость колонок применяются уже в первом коммите (без кадра со значениями по умолчанию), при SSR и гидратации разметка совпадает с серверной, значения по умолчанию не затирают сохранённое состояние. Нормализация `pinnedColumns` и `columnSizes` в `DataTableV2` тоже выполняется в рендере, уведомления `onPinnedColumnsChange` и `onColumnSizesChange` сохранены (один раз на действие).
- 573245e: RTL support for Tier-1 components: physical `left`/`right` CSS properties are replaced with logical ones (`inset-inline-*`, `padding-inline-*`, `margin-inline-*`, `border-inline-*`, `text-align: start|end`) in Dialog, Modal, DropdownMenu, ContextMenu, Menubar, Select, Switch, Accordion, Table, NumberField, SearchInput, PasswordToggleField, Combobox, DatePicker and DataTableV2. The submenu chevron is mirrored and the Switch thumb moves the other way when an ancestor has `dir="rtl"`. DataTableV2 column resizing (pointer and ArrowLeft/ArrowRight) now follows the text direction. LTR behavior is unchanged. See `docs/adoption/rtl-audit.md` for what remains (DataTableV2 pinning, Toast, NavigationMenu, Progress).
- ceddc12: Метаданные пакета: полный текст лицензии MIT в `LICENSE`, поля `license`, `author`, `repository`, `homepage`, `bugs` и `keywords` в `package.json`, публикация с provenance через npm Trusted Publishing. Код компонентов не менялся.

## 1.1.0-rc.1

### Patch Changes

- ceddc12: Метаданные пакета: полный текст лицензии MIT в `LICENSE`, поля `license`, `author`, `repository`, `homepage`, `bugs` и `keywords` в `package.json`, публикация с provenance через npm Trusted Publishing. Код компонентов не менялся.

## 1.1.0-rc.0

### Minor Changes

- a97de48: Первый релиз через Changesets: подпути `@sloi/ui-kit/date-picker` и `@sloi/ui-kit/data-table-v2`, `Button` (`loading`, `danger`, слоты иконок), токены `interactive-danger-*`, тесты и исправления доступности. Корневые `DatePicker` и `DataTableV2` помечены `@deprecated` в пользу подпутей. Полный список накопленных до этого изменений: раздел `[Unreleased]` ниже в этом файле.

## [Unreleased] (до перехода на Changesets)

> Записи ниже написаны вручную в формате [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) до перехода на
> [Changesets](https://github.com/changesets/changesets); проект следует [SemVer](https://semver.org/spec/v2.0.0.html).
> Они войдут в первый релиз, собранный через Changesets (см. `.changeset/`). Новые записи генерируются выше этого
> раздела командой `pnpm version-packages`, вручную их добавлять не нужно (см. «Версии и релизы» в `README.md`).

### Added
- Подпути экспорта `@sloi/ui-kit/date-picker` и `@sloi/ui-kit/data-table-v2` (ESM/CJS и типы); тяжёлые компоненты подключаются отдельно от корня. Решение и критерии: `docs/architecture/EXPORT-SUBPATHS.md`.
- Gate после сборки `scripts/verify-exports.mjs`: `exports` не ссылается на отсутствующие файлы, в публичных `.d.ts` нет типов тяжёлых зависимостей; бюджеты размера в `mf:validate` теперь по каждому входу.
- Тесты для `Table`, `Textarea`, `NumberField`, `PhoneField`, `SearchInput`, `FilterBar` и glyph-компонентов примитивов.
- `Button`: `loading` (`aria-busy` + `aria-disabled`, клики блокируются, кнопка остаётся фокусируемой, CSS-спиннер), вариант `danger`, декоративные слоты `startIcon`/`endIcon` (работают и с `asChild`).
- Токены `--sloi-interactive-danger-{bg,bg-hover,bg-active,text,shadow}` (контраст текста проверяется `tokens:contrast`).
- Root public API export for `DataTableV2` (`src/shared/ui/index.ts`).
- Migration notes for DataTable V2 column pinning adoption.
- Pilot consumer app for adoption metrics baseline (`consumers/sloi-pilot`).
- Second real consumer for adoption metrics baseline (`consumers/sloi-analytics`).
- DataTable V2 column resize API (`enableColumnResize`, controlled/uncontrolled `columnSizes`, `min/max` limits).
- DataTable V2 resize migration notes.
- DataTable V2 virtualization API (`enableVirtualization`, `rowHeight`, `overscan`).
- Virtualization stories (`VirtualizationSmallDataset`, `VirtualizationLargeDataset`) with keyboard interaction flow.
- DataTable V2 virtualization migration notes.
- Curated icon library exports (`68` icons) with `Icon*` aliases via `src/shared/ui/icon/icons.ts`.
- Icon catalog Storybook showcase for curated categories and naming.
- Governance docs for icon/token intake flow: one-pager, change-request template, and GitHub issue form.
- Workspace package `@sloi/tokens` with public CSS exports and generated JSON/JS token artifacts.
- Stage B adoption docs: feedback loop backlog and copy-paste recipes (`form`, `modal form`, `table + filters`).
- Integration migration notes with consumer rollout template for `DataTableV2` enterprise profile.
- Semver audit artifact for current cycle (`docs/release/semver-audit-2026-04-04.md`).
- Typography/Spacing/Motion foundations module with explicit usage contracts and reference snippets (`docs/governance/typography-spacing-motion-foundations.md`).
- Motion token scale in `@sloi/tokens` (`duration` + `easing`) with synced JSON/JS artifacts.
- Icon governance artifacts for Stage C:
  - use-case evidence registry (`docs/governance/icon-use-case-evidence.md`);
  - icon accessibility contract (`docs/governance/icon-a11y-contract.md`).
- Product-level pattern stories for Stage C (`auth form`, `search + filters`, `table toolbar`, `modal workflow`) in `src/shared/ui/patterns/product-patterns.stories.tsx`.
- Public API semver contract for multi-framework rollout gate (`docs/governance/public-api-semver-contract.md`).
- Workspace package `@sloi/headless-core` with shared controllers for `Dialog`, `Select`, `Tabs`, `Tooltip`, and `Combobox`.
- Thin wrappers governance contract (`docs/governance/wrapper-thin-contract.md`) and Lit wrappers scaffold (`packages/lit-wrappers`).
- Multi-framework readiness gate artifacts for MF-04:
  - readiness validator script (`scripts/multi-framework-readiness.ts`);
  - parity manifest (`docs/governance/multi-framework-a11y-parity.json`);
  - readiness governance spec (`docs/governance/multi-framework-readiness.md`);
  - TS DX smoke fixture (`src/test/fixtures/multi-framework/*`);
  - readiness CI artifact (`reports/multi-framework/latest.json`).

### Changed
- `react-day-picker` (вместе с `date-fns` и `@date-fns/tz`) больше не вшивается в бандл: он стал внешней `dependency` пакета и устанавливается автоматически. Его CSS остаётся внутри единого `styles.css`. `dist/index.js` 231 KB → 81 KB raw (остальное в общих чанках).
- `OneTimePasswordField` и `PasswordToggleField` (обёртки над `unstable_*` из radix-ui) явно помечены как experimental: `@experimental` в JSDoc, тег `experimental` и описание в stories. Из экспорта не убраны, чтобы не ломать текущих потребителей; API не считается semver-stable до выхода из эксперимента (см. `docs/governance/public-api-semver-contract.md`).
- Индикаторы примитивов (`ChevronDown/Up/Right`, `Check`, `Dot`) теперь svg-иконки из курируемого набора вместо текстовых глифов «▾ ▴ ▸ ✓ •»; размер по-прежнему задаётся `font-size` родителя.
- DataTable V2 column pinning RFC moved to `Accepted` with resolved rollout decisions.
- Column pinning Phase 1 checklist closed (including docs/release + sign-off records).
- DataTable V2 column resize RFC moved to `Accepted` with acceptance validation and owner sign-off.
- DataTable V2 roadmap updated: Phase 2 (`column resize`) marked as complete.
- Column resize Phase 2 checklist closed.
- DataTable V2 virtualization RFC moved to `Accepted`, including reference dataset definition.
- DataTable V2 roadmap updated: Phase 3 (`virtualization`) moved from pending to started.
- Icon foundation docs aligned with curated icon baseline and token governance KPIs.
- `@sloi/ui-kit` style entry switched to consume tokens from `@sloi/tokens`.
- Release policy/checklist synced with mandatory semver audit step and Stage B migration artifacts.
- Tier-1 motion styles moved to token-driven timing/easing for `Button`, `Input`, `Dialog`, `Select`, `DropdownMenu`, and `Tooltip`.
- `DataTableV2` governance artifacts synchronized: phase status and owner sign-off registry updated across roadmap/checklists and virtualization RFC.
- `DataTableV2` roadmap status refreshed: Phase 3 (`virtualization`) is marked complete with sign-off, Phase 4 (`adoption and GA`) is marked started.
- Icon governance policy/template/index docs synchronized with mandatory evidence registry and a11y contract references.
- Icon stories/tests strengthened with explicit accessibility contract examples and runtime guard coverage.
- Release checklist now validates changes against the public API semver contract before version classification.
- `Dialog`, `Select`, `Tabs`, `Tooltip`, and `Combobox` wrappers now consume shared headless controllers from `@sloi/headless-core`.
- Multi-framework static contract test enforces React thin-wrapper boundary and Lit wrapper scaffold readiness.
- Quality gate now includes `multi-framework-readiness` check (`pnpm run mf:validate`) with bundle budgets, TS DX validation, and a11y parity baseline enforcement.

### Deprecated
- Импорт `DatePicker` и `DataTableV2` из корня `@sloi/ui-kit`: используйте `@sloi/ui-kit/date-picker` и `@sloi/ui-kit/data-table-v2`. Экспорт из корня будет удалён в следующем major.

### Removed
- None.

### Fixed
- `Input`, `Textarea`, `NumberField`, `PhoneField`, `SearchInput`: явный `aria-invalid="false"` больше не перебивает `invalid`.
- `NumberField`: шаг `0.1` больше не накапливает float-ошибку (`0.30000000000000004`).
- DataTable V2 layout regression coverage for constrained viewport and `pinning + resize` combination.
- Test environment pointer-event support for stable resize interaction tests in jsdom.
- DataTable V2 virtualization regression coverage for overscan windowing and focused-row stability on scroll.

### Security
- None.

## [1.0.0] - 2026-03-30

### Added
- Stable Core governance/release/adoption policy docs.
- DataTable V2 backlog definition and DataTable V1 freeze policy docs.
- Initial `adoption:metrics` CLI contract for local JSON reporting.

### Changed
- Package version promoted to `1.0.0`.
- Release policy moved to strict semver with explicit major/minor/patch contract.

### Deprecated
- None.

### Removed
- None.

### Fixed
- None.

### Security
- None.
