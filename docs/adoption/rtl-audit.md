# RTL: аудит физических свойств

Дата: `2026-11-29`. Задача ROADMAP: D42. Вопрос из `docs/architecture/VISION.md` (нужна ли полноценная RTL-поддержка) этим аудитом не решается: здесь зафиксировано, что есть, что исправлено и что осталось.

## Как искали

1. `*.module.scss` (`src/` и `packages/`): `left`/`right`, `margin-left`/`margin-right`, `padding-left`/`padding-right`, `border-left`/`border-right`, `text-align: left|right`, `float`, физические `border-*-radius`.
2. `transform`: `translateX`, `translate()`, `rotate()`.
3. `*.ts`/`*.tsx`: инлайн-стили с физическими свойствами, стрелки-иконки (`Chevron*`, `Arrow*`), клавиши `ArrowLeft`/`ArrowRight`, расчёты по оси X.
4. Радиус-свойства (`border-top-left-radius` и т. п.) в проекте не найдены.

## Исправлено

Tier-1 (см. `docs/governance/tier-1-styling-contract.md`):

| Компонент | Что было | Что сделано |
| --- | --- | --- |
| `Dialog` | `right` у кнопки закрытия | `inset-inline-end` |
| `DropdownMenu` | `padding-left` у inset-пункта, `left` у индикатора, `margin-left: auto` у shortcut, стрелка подменю смотрит вправо | `padding-inline-start`, `inset-inline-start`, `margin-inline-start`; стрелка подменю отражается в RTL |
| `Select` | `padding` с большим левым отступом под индикатор, `left` у индикатора | `padding-inline: 1.8rem 0.55rem`, `inset-inline-start` |
| `Switch` | `margin-left` у флажка и `translateX(0.95rem)` при включении | `margin-inline-start`; в RTL флажок сдвигается влево |
| `DataTableV2` | ручка изменения ширины стояла у физического правого края, жесты и стрелки работали в физических направлениях | `padding-inline-end`/`inset-inline-end` для ручки; направление определяется через `resolveInlineDirection`: в RTL движение указателя влево и клавиша `ArrowLeft` расширяют колонку (тесты: `data-table-v2.rtl.test.tsx`) |

Остальные (1:1 замены, поведение в LTR не меняется): `Modal` (`padding-inline-end` у заголовка, `inset-inline-end` у кнопки закрытия), `ContextMenu` и `Menubar` (то же, что `DropdownMenu`), `NumberField`, `SearchInput`, `PasswordToggleField` (`border-inline-start` у разделителя), `Combobox`, `DatePicker`, `Accordion` (`text-align: start`, `border-inline-end` у горизонтального разделителя), `Table` (`text-align: start`/`end`).

## Безопасно, менять не нужно

1. `Dialog`, `AlertDialog`, `Modal`: `left: 50%` + `translate(-50%, -50%)`. Центрирование симметрично, направление не влияет.
2. `Tooltip`, `Popover`, `Select` (анимации появления): `translateX` задаётся по `data-side`, а Radix отдаёт физическую сторону (`left`/`right`), то есть анимация уже согласована с позиционированием.
3. `Button` (спиннер): `border-right-color: transparent` у вращающегося кольца, форма симметрична при вращении.
4. `Accordion`, `Collapsible`, `NavigationMenu` (стрелка): `rotate(180deg)` у вертикальной шевронной стрелки (вверх/вниз), не зависит от направления.
5. `Pagination`: подписи «Prev»/«Next» текстовые (через `labels`), стрелок-иконок нет.
6. Stories-стили (`*.stories.module.scss`: `toast`, `toolbar`, `popover`, `utilities`, `typography`) не попадают в пакет, физические свойства оставлены.

## Остаток (не исправлено)

| Что | Почему не сделано | Предложение |
| --- | --- | --- |
| `DataTableV2` pinning (`pinnedColumns.left/right`, `DataTablePinSide`, подписи «Pinned left/right», инлайн `left`/`right` у sticky-ячеек) | Публичный API физический. В RTL колонки `left` идут первыми в DOM (то есть справа), а sticky-смещение прижимает их к физическому левому краю: закрепление в RTL работает неверно. Смена на `start`/`end` ломает API | Отдельная задача: логический API (`start`/`end`) в major или явный `dir`-aware маппинг для `left`/`right` |
| `Toast` (позиция `right: 1rem`, swipe-анимации `translateX(120%)`, `swipeDirection`) | Позиция, анимации и направление свайпа связаны. Перенос позиции без смены `swipeDirection` даст «выезд» не в ту сторону | Читать направление из `DirectionProvider`, ставить `inset-inline-end` и `swipeDirection` в одном изменении |
| `NavigationMenu` (вертикальная ориентация: `margin-left` у viewport, `transform-origin: left`, `translateX` в анимациях, геометрия индикатора) | Геометрия viewport и индикатора завязана на физическую сторону | Отдельная задача вместе со story для NavigationMenu |
| `Progress` (indeterminate-анимация `translateX(-120%) → 260%`) | Косметика: полоса бежит слева направо и в RTL | Инвертировать направление анимации в RTL |
| Иконки-стрелки в потребительском коде (`IconChevronLeft`/`Right`, `IconArrowLeft`/`Right`) | Решает потребитель, что отражать. Внутри библиотеки направленные иконки только в подменю (исправлено) | Признак `mirrorInRtl` для 10 направленных иконок уже в каталоге (`@sloi/ui-kit/icon-catalog`, ROADMAP I3, 2026-12-02). Автоматическое отражение в `Icon` не включено: оно удвоило бы ручные отражения потребителей, решать отдельно |

## Ограничение реализации

Отражение стрелки подменю и сдвиг флажка `Switch` сделаны селектором `[dir='rtl']` (через `:global`), а не `:dir(rtl)`. Сборка (Lightning CSS) заменяет `:dir(rtl)` на список `:lang(ar), :lang(he), ...`, что неверно: язык не равен направлению. Следствия селектора по атрибуту:

1. `dir='rtl'` должен стоять на предке (обычно `<html dir='rtl'>` или контейнер приложения). CSS `direction: rtl` без атрибута не распознаётся.
2. Порталы (меню, select) вне контейнера получают `dir` от Radix (`DirectionProvider` или проп `dir`); в историях дополнительно ставится `dir` на `<html>`.
3. Вложенный `dir='ltr'` внутри `dir='rtl'` не учитывается этим селектором (редкий случай).

Когда целевые браузеры позволят отдать `:dir()` как есть, заменить селекторы на `:dir(rtl)`.

## Проверки

1. Unit: `src/shared/lib/direction/resolve-inline-direction.test.ts`.
2. Поведение: `src/shared/ui/data-table-v2/data-table-v2.rtl.test.tsx` (клавиши и указатель в LTR и RTL).
3. Визуально: story `Foundations/RTL` (`src/shared/ui/foundations/rtl.stories.tsx`): Button, Input, Switch, Checkbox, Select, DropdownMenu с подменю, Tabs, DataTableV2.
