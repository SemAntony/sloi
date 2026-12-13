# Color Foundations Module

Документ формализует color foundation как самостоятельный модуль в `@sloi/tokens`.

## 1) Canonical file map

1. Primitive palette: `packages/tokens/src/palette.css`.
2. Semantic colors (light + dark): `packages/tokens/src/colors.css`.
3. Non-color global tokens: `packages/tokens/src/tokens.css`.
4. Public aggregate entrypoint: `packages/tokens/src/styles.css`.

## 2) Layering contract

1. `primitive -> role scale -> semantic -> component usage`.
2. Компоненты в `src/shared/ui/*` используют только semantic tokens.
3. Прямое использование `--sloi-palette-*` и `--sloi-scale-*` в компонентах запрещено.
4. Raw HEX в компонентных стилях запрещен.
5. Шкалы ролей (ROADMAP I6a): `--sloi-scale-accent-1..11` (по умолчанию `blue`) и `--sloi-scale-gray-1..11` (по умолчанию `slate`), источник `packages/tokens/source/semantic/scales.json`, объявлены в `:root` и в dark не переопределяются. Семантические токены достигают `blue` и `slate` только через них (проверяет `src/test/token-scales.test.ts`), чтобы пресеты `data-accent` и `data-gray` (I6b) могли подменить 11 значений. Это отдельная группа токенов: в бюджет семантических цветов и в `tokens_total` она не входит.

## 3) Semantic color domains

1. Surface: `--sloi-surface-*`.
2. Text: `--sloi-text-*`.
3. Border/focus: `--sloi-border-*`, `--sloi-focus-ring`.
4. Interactive roles: `--sloi-interactive-*`.
5. Field roles: `--sloi-field-*`.
6. Status roles: `--sloi-status-{info|success|warning|danger}-*`.
7. Accent/backdrop/floating: `--sloi-accent-*`, `--sloi-overlay-*`, `--sloi-shadow-*`.

## 4) Dark theme contract

1. Dark overrides живут только в `packages/tokens/src/colors.css` внутри `[data-theme='dark']`.
2. Если semantic token относится к color-domain, он обязан иметь light mapping и при необходимости dark override.
3. Нельзя добавлять dark overrides в компонентных стилях.

## 5) Change policy

1. Любой новый semantic color token требует use-case и обновления governance policy.
2. Любое изменение primitive palette family/scale требует RFC.
3. После изменений обязательно выполнить:
   - `pnpm run tokens:build`
   - `pnpm run adoption:metrics:ci`
   - quality gates (`typecheck`, `lint`, `test`, `test:a11y`, `storybook:build`).

## 6) Baseline targets

1. Semantic color tokens: целевой диапазон `45-70`.
2. Unknown consumer overrides: `0`.
3. `tokens_used_in_ui / tokens_total >= 0.75`.

## 7) Аудит ролей и шкал (ROADMAP I5, 2026-12-12)

Числа ниже берутся из `reports/foundations/baseline.json` (`pnpm foundations:baseline`), а не считаются руками.

### Какие роли какие шаги используют

1. Семантические цвета ссылаются на `50` шагов из `242` в `12` семействах из `22`. Не использует ни один семантический токен: `emerald`, `indigo`, `lime`, `orange`, `pink`, `purple`, `sky`, `stone`, `teal`, `yellow`.
2. Поверхности и границы: `slate` (в light ещё `neutral.1` и `zinc.1`, в dark `slate.9–11`). Текст: `neutral` и `gray`. Фокус и интерактив: `blue` (шаги `3–9`). Опасное действие: `red`.
3. Статусы (`info`, `success`, `warning`, `danger`): семейства `cyan`, `green`, `amber`, `red`; в light заливка `2`, рамка `5`, текст `10`, в dark наоборот (`10`, `7`, `2`).
4. `--sloi-accent-{violet,cyan,fuchsia,rose}` (шаг `7`, в dark только `violet.6`) не использует ни один компонент, только story `icon.stories`. Токены публичные, поэтому остаются до решения по deprecation. Для I6: это не то же самое, что будущие пресеты `data-accent`, имена нужно развести.

### Решения

1. Все `11` ступеней и `22` семейства сохраняются. Новые семейства не добавляются: непокрытых ролей нет, а обязательные контрастные пары проходят (`75` из `83` в каждой теме, `FAIL: 0`).
2. Восемь advisory-пар в каждой теме (`16` всего) остаются advisory осознанно: это декоративные разделители (`border-primary`, `surface-floating-border` на поверхностях, `1.43–2.31:1`) и рамки статусных плашек на их заливке (`1.53–2.84:1`). WCAG 1.4.11 требует `3:1` для элементов, которые несут смысл сами; здесь смысл дублирует текст и иконка. Границы полей ввода (`field-border*`, включая invalid) в обязательных парах и проходят `3:1`.
3. Если когда-нибудь рамка плашки или карточки станет единственным признаком границы, пару нужно перевести из advisory в `required` и подобрать шаг расчётом через `pnpm tokens:contrast`, а не на глаз.
4. Semantic-роли `selection` и `data-visualization` не добавляются: нет сценария и потребителя. Добавлять только с конкретным компонентом и записью в governance policy (раздел 5).

### High-contrast режим

1. Вывод: отдельный режим (`prefers-contrast: more` или своя тема) в первый объём не входит.
2. Факты: правил `forced-colors` и `prefers-contrast` в `src` нет. Фокус рисуется через `outline` (`50` деклараций в `41` файле, ring через `box-shadow` в контексте `:focus-visible` нет), поэтому в `forced-colors: active` фокус остаётся видимым.
3. Не проверено и остаётся на ручную проверку (эмуляция `forced-colors` в DevTools): состояния, которые показаны только заливкой фона (кандидаты: `Checkbox`, `Radio`, `Switch`, `Progress`, `Slider`), и `10` мест с `outline: none/0` (убедиться, что рядом есть замена).

## 8) Пресеты `data-accent` и `data-gray` (ROADMAP I6b)

Файлы `packages/tokens/src/presets/accent-<семейство>.css` (17) и `gray-<семейство>.css` (5) порождает `pnpm tokens:build` из палитры и `packages/tokens/source/presets.json`. Руками они не правятся. До I6c в пакет `@sloi/ui-kit` они не входят.

1. Accent: `amber`, `blue`, `cyan`, `emerald`, `fuchsia`, `green`, `indigo`, `lime`, `orange`, `pink`, `purple`, `red`, `rose`, `sky`, `teal`, `violet`, `yellow`. Gray: `slate`, `gray`, `zinc`, `neutral`, `stone`. Использование: `<html data-accent="violet" data-gray="stone">` или любой элемент поддерева.
2. Почему пресет не ограничивается 11 значениями шкалы: custom property наследуется уже вычисленной. Если подменить только шкалу на вложенном элементе, семантические токены, объявленные выше, остались бы со старым акцентом. Поэтому пресет заново объявляет шкалу и все токены, которые от неё зависят (транзитивно, например `field-border-focus -> focus-ring -> шкала`), отдельно для светлой и тёмной темы. Селекторы: `:root[data-x='y'], [data-x='y']` и `[data-theme='dark'][data-x='y'], [data-theme='dark'] [data-x='y']`.
3. `data-gray` кроме шкалы переопределяет светлые поверхности и тексты, которые в теме по умолчанию берут `neutral`, `gray` и `zinc` (все такие ссылки заменяются на выбранное семейство, тот же шаг). Поэтому `data-gray="slate"` не равно теме по умолчанию: поверхности чуть другого оттенка. Тема по умолчанию остаётся прежней.
4. Accent- и gray-пресеты не объявляют общих токенов, итог не зависит от порядка подключения файлов (генератор падает, если зависимость появится). Токен, зависящий от обеих шкал сразу, придётся развести.
5. Контраст: `pnpm tokens:presets-contrast` и тест `src/test/token-presets.test.ts` проверяют все `17 x 5 x 2` комбинаций по тем же парам, что и тема по умолчанию. Результат: `0` провалов обязательных пар, исключённых семейств нет.
6. Поправки для светлой темы (`presets.json`, 13 семейств). С шагом по умолчанию кнопка `primary` с светлым текстом, фокус-кольцо и ghost-текст не проходят AA у `amber`, `cyan`, `emerald`, `fuchsia`, `green`, `lime`, `orange`, `pink`, `red`, `rose`, `sky`, `teal`, `yellow`. Для них `primary-bg`, `-hover`, `-active` сдвинуты на один шаг темнее (`8/9/10` вместо `7/8/9`); у `amber`, `lime`, `yellow` фокус-кольцо на шаг темнее (`8`); у `amber`, `green`, `orange`, `rose`, `yellow` ghost-текст и `secondary-text-hover` на `9`. Тёмная тема поправок не требует. Темный текст на кнопке не понадобился.
7. Проверено в настоящем браузере (headless Chrome): пресет на `<html>`, во вложенном поддереве, тёмная тема внутри пресета и пресет внутри тёмной темы, оба атрибута на одном элементе, accent внутри gray, цепочки алиасов; 16 проверок, все прошли.
