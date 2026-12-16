# Icon Use-Case Evidence Registry

Реестр фиксирует use-case evidence для curated icon inventory и обязателен для каждого нового добавления.

Связанные документы:

1. [Iconography and color token policy](./iconography-color-token-policy.md)
2. [Icon/Token change request template](./icon-token-change-request-template.md)
3. [Adoption feedback loop](../adoption/feedback-loop.md)

## 1) Текущий состав

Цифры считаются скриптом `scripts/foundations-baseline.ts`, руками не правятся (`pnpm foundations:baseline`). Canonical source: [src/shared/ui/icon/icons.ts](../../src/shared/ui/icon/icons.ts). Исходный baseline на `2026-04-03`: `68` иконок в 5 категориях.

<!-- foundations-baseline:start -->
1. Palette: `22` families x `11` shades (`242` primitive tokens); semantic colors reference `50` steps in `12` families.
2. Color tokens (`packages/tokens/src/colors.css`): `61` unique semantic tokens, dark theme overrides: `51`.
3. Non-color tokens (`packages/tokens/src/tokens.css`): `52` (font `20`, motion `12`, radius `4`, size `3`, space `10`, z `3`).
4. All unique tokens: `113`, plus `22` role scale tokens `--sloi-scale-*` (a layer between palette and semantic tokens, counted separately).
5. Curated icons (`src/shared/ui/icon/icon-catalog.ts`): `85` (actions `17`, navigation `17`, status `10`, data `13`, system `14`, forms `3`, files `6`, communication `5`).

Блок сгенерирован командой `pnpm foundations:baseline`, вручную не править.
<!-- foundations-baseline:end -->

## 2) Coverage evidence by category

| Category | Evidence type | Covered scenarios | Linked artifacts |
| --- | --- | --- | --- |
| `actions` | Tier-1 component flows + adoption recipes | add/edit/delete/save/upload/download actions in buttons/menus/toolbars | [Icon catalog story](../../src/shared/ui/icon/icon.stories.tsx), [Adoption recipes](../adoption/recipes.md) |
| `navigation` | Tier-1 primitives + app navigation patterns | arrows/chevrons/back/overflow for select, menus, pagination-like flows | [Icon catalog story](../../src/shared/ui/icon/icon.stories.tsx), [Navigation menu stories](../../src/shared/ui/primitives/navigation-menu/navigation-menu.stories.tsx) |
| `status` | Feedback/status semantics in UI states | info/success/warning/error/loading indicators in alerts/toasts/states | [Icon catalog story](../../src/shared/ui/icon/icon.stories.tsx), [States examples](../../src/shared/ui/patterns/states-examples.stories.tsx) |
| `data` | DataTableV2 enterprise features | sort/filter/columns/pin/resize visual affordances | [DataTable V2 roadmap](../backlog/data-table-v2-roadmap.md), [Column pinning checklist](../backlog/data-table-v2-checklist-column-pinning.md), [Column resize checklist](../backlog/data-table-v2-checklist-column-resize.md) |
| `system` | Consumer integration screens | search/settings/user/notification/form/system actions in pilot + real track consumers | [sloi-pilot](../../consumers/sloi-pilot/src/app.tsx), [sloi-analytics](../../consumers/sloi-analytics/src/app.tsx), [sloi-operations](../../consumers/sloi-operations/src/app.tsx) |
| `forms` | Поля форм (`DatePicker`, `PasswordToggleField`) | выбор даты, показать и скрыть пароль | [DatePicker](../../src/shared/ui/date-picker/date-picker.tsx), [PasswordToggleField](../../src/shared/ui/primitives/password-toggle-field/password-toggle-field.tsx) |
| `files` | `FileUploader` и вложения | выбор файла, тип файла (документ, таблица, изображение), вложение | [FileUploader](../../src/shared/ui/file-uploader/file-uploader.tsx), [Icon catalog story](../../src/shared/ui/icon/icon.stories.tsx) |
| `communication` | `EmptyState` и сценарии обратной связи | пустые состояния («нет сообщений»), обсуждения и комментарии | [EmptyState](../../src/shared/ui/empty-state/empty-state.tsx), [Icon catalog story](../../src/shared/ui/icon/icon.stories.tsx) |

## 3) Addition log (mandatory for new icons)

Правило: любой PR, который меняет `ICON_LIBRARY_COUNT`, обязан добавить запись в таблицу.

| Date | Change | Evidence link | Consumer / Tier-1 scenario | Owner | Status |
| --- | --- | --- | --- | --- | --- |
| `2026-04-03` | Baseline curated inventory initialized (`68` icons) | [Icon policy baseline](./iconography-color-token-policy.md) | Tier-1 + adoption tracks (`sloi-pilot`, `sloi-analytics`, `sloi-operations`) | Design System Core | `done` |
| `2026-12-02` | `+IconArrowUpRight`, `+IconPlay`, `+IconSun`, `+IconMoon`, `+IconMonitor`, `+IconLanguages`, `+IconCircleUserRound`, `+IconRocket`, `+IconBoxes` | [Фаза 6, I2](../backlog/icons-and-tokens-plan.md) | `sem-portfolio` (внешний consumer, сейчас импортирует их напрямую из `lucide-react`): внешние ссылки, видео, переключатель темы (светлая/тёмная/системная) и языка, аватар, секции «запуск» и «модули» | Design System Core | `done` |
| `2026-12-02` | `+IconPaperclip`, `+IconFile`, `+IconFileSpreadsheet`, `+IconImage` (новая категория `files`) | [Фаза 6, I2](../backlog/icons-and-tokens-plan.md) | `FileUploader`: вложение, тип файла (документ, таблица, изображение) | Design System Core | `done` |
| `2026-12-02` | `+IconInbox`, `+IconMessagesSquare` (новая категория `communication`) | [Фаза 6, I2](../backlog/icons-and-tokens-plan.md) | `EmptyState` («нет сообщений»); `MessagesSquare` из списка кандидатов плана, потребитель пока не подтверждён, пересмотреть при отсутствии использования | Design System Core | `done` |
| `2026-12-02` | `+IconSlidersHorizontal`, `+IconLock` | [Фаза 6, I2](../backlog/icons-and-tokens-plan.md) | `FilterBar` (расширенные фильтры); `OneTimePasswordField` и `PasswordToggleField` (безопасность, доступ) | Design System Core | `done` |
| `2026-12-02` | Перераспределение основных категорий без добавления и удаления иконок: `Share2`, `Link2` в `actions`; `Home`, `ExternalLink` в `navigation`; `Calendar`, `Eye`, `EyeOff` в новую `forms`; `FileText`, `FolderOpen` в `files`; `Mail`, `Phone`, `Bell` в `communication` | [Фаза 6, I3](../backlog/icons-and-tokens-plan.md) | Потолки категорий плана (system 12–14: было 26, стало 14; actions 16–18; navigation 16–18); метаданные ведёт `src/shared/ui/icon/icon-catalog.ts` | Design System Core | `done` |

## 4) Entry template (copy-paste)

```md
| YYYY-MM-DD | `+IconName` (or `-IconName`) | issue/RFC link | consumer or Tier-1 scenario | owner | `planned/in-progress/done` |
```

## 5) Exit criteria for IC-01

1. Inventory остается в диапазоне `60-90`.
2. Для каждого нового добавления есть запись в этом реестре.
3. Добавление подтверждено через issue/RFC + story/tests/docs updates.
