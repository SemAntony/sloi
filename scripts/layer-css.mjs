// D49: оборачивает собранный CSS в `@layer sloi { ... }`, чтобы любой неслоёный CSS потребителя выигрывал у стилей kit
// без повышения специфичности (неслоёные правила всегда сильнее слоёных). Порядок слоёв объявляет потребитель
// (`@layer base, sloi, components, utilities;`), kit его не объявляет: иначе порядок зависел бы от того,
// какой файл подключён первым.
export const LAYER_NAME = 'sloi';

const CHARSET = /^\uFEFF?@charset\s+(?:"[^"]*"|'[^']*')\s*;\s*/;

/** Уже обёрнутый файл: единственное правило верхнего уровня `@layer sloi { ... }`. */
const isWrapped = (body, layer) => new RegExp(`^\\s*@layer\\s+${layer}\\s*\\{`).test(body) && body.trimEnd().endsWith('}');

/**
 * Возвращает CSS внутри `@layer <layer>`. `@charset` остаётся первым правилом файла, повторный вызов ничего не меняет.
 * `@import` внутри блока слоя недопустим, такой вход считается ошибкой сборки.
 */
export function wrapInLayer(css, layer = LAYER_NAME) {
  const charset = css.match(CHARSET)?.[0] ?? '';
  const body = css.slice(charset.length);

  if (isWrapped(body, layer)) return css;
  if (/@import\b/.test(body)) {
    throw new Error(`layer-css: в CSS есть @import, его нельзя вложить в @layer ${layer}; подключите файл отдельно`);
  }

  return `${charset}@layer ${layer} {\n${body.trim()}\n}\n`;
}
