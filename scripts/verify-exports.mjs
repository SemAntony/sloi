#!/usr/bin/env node
// Gate после сборки (docs/architecture/EXPORT-SUBPATHS.md, раздел 2.5):
// 1. `exports` не ссылается на файлы, которых нет в dist/;
// 2. публичные .d.ts не импортируют типы тяжёлых зависимостей;
// 3. каждая JS-точка входа начинается с 'use client' (контракт для Server Components, ROADMAP D43),
//    кроме server-safe подпутей (чистые данные, граф импортов только из относительных чанков без директивы, ROADMAP I3);
// 4. в бандле нет dev-рантайма JSX (`jsxDEV`);
// 5. CSS по умолчанию (style.css, base.css, пресеты) без слоя (контракт 1.x), а dist/layered/* целиком в `@layer sloi` (ROADMAP D49, D50).
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname } from 'node:path';

// При выносе нового heavy-компонента (правило 2.2, зависимость не торчит в API) добавить пакет сюда.
const HEAVY_DEPENDENCIES = ['react-day-picker', 'date-fns', '@date-fns/tz'];

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const errors = [];

const collectPaths = (value, found = []) => {
  if (typeof value === 'string') {
    if (value.startsWith('./dist/')) found.push(value);
  } else if (value && typeof value === 'object') {
    for (const nested of Object.values(value)) collectPaths(nested, found);
  }
  return found;
};

for (const path of new Set(collectPaths(pkg.exports))) {
  if (path.includes('*')) {
    // Wildcard export (for example ./presets/*.css): the directory must exist and match at least one file.
    const directory = dirname(path);
    const [prefix, suffix] = path.slice(directory.length + 1).split('*');
    const matched = existsSync(directory) && readdirSync(directory).some((name) => name.startsWith(prefix) && name.endsWith(suffix));
    if (!matched) errors.push(`exports ссылается на ${path}, но под этот шаблон нет ни одного файла`);
    continue;
  }
  if (!existsSync(path)) errors.push(`exports ссылается на ${path}, но файла нет`);
}

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const heavyImport = new RegExp(
  `(?:from|import)\\s*\\(?\\s*['"](?:${HEAVY_DEPENDENCIES.map(escapeRegExp).join('|')})(?:/[^'"]*)?['"]`
);

for (const file of readdirSync('dist').filter((name) => /\.d\.c?ts$/.test(name))) {
  const match = readFileSync(`dist/${file}`, 'utf8').match(heavyImport);
  if (match) errors.push(`dist/${file}: в публичных типах торчит тяжёлая зависимость (${match[0].trim()})`);
}

// The root entry must not reach heavy dependencies (docs/architecture/EXPORT-SUBPATHS.md, 2.5 item 2).
const rootQueue = [...new Set(collectPaths(pkg.exports['.'] ?? {}))].filter((path) => /\.(c?js|mjs)$/.test(path));
const rootVisited = new Set();
while (rootQueue.length > 0) {
  const current = rootQueue.pop();
  if (rootVisited.has(current) || !existsSync(current)) continue;
  rootVisited.add(current);
  const content = readFileSync(current, 'utf8');
  const heavy = content.match(new RegExp(`(?:from|import|require)\\s*\\(?\\s*['"](?:${HEAVY_DEPENDENCIES.map(escapeRegExp).join('|')})(?:/[^'"]*)?['"]`));
  if (heavy) errors.push(`${current}: корень тянет тяжёлую зависимость (${heavy[0].trim()})`);
  for (const match of content.matchAll(/(?:\bfrom|\bimport|\brequire\s*\()\s*\(?\s*["'](\.\/[^"']+)["']/g)) {
    rootQueue.push(`${dirname(current)}/${match[1].slice(2)}`);
  }
}

// Every runtime entry must be a client module, otherwise Next.js App Router would try to run client-only
// code (hooks, effects) inside a Server Component.
const isJsFile = (path) => /\.(c?js|mjs)$/.test(path);
const jsEntries = new Set(collectPaths(pkg.exports).filter(isJsFile));
const USE_CLIENT_DIRECTIVE = /^\s*['"]use client['"]/;

// Subpaths that carry plain data and must stay readable from Server Components (ROADMAP I3,
// docs/architecture/EXPORT-SUBPATHS.md, criterion 2.1.3). The whole import graph of such an entry may consist only
// of relative dist chunks without a client directive: any bare import (react, lucide-react, ...) or a client chunk
// would pull client-only code into the server graph.
const SERVER_SAFE_SUBPATHS = ['./icon-catalog'];
const serverSafeEntries = new Set(
  SERVER_SAFE_SUBPATHS.flatMap((subpath) => collectPaths(pkg.exports[subpath] ?? {})).filter(isJsFile)
);
const MODULE_SPECIFIER = /(?:\bfrom|\bimport|\brequire\s*\()\s*\(?\s*["']([^"']+)["']/g;

const verifyServerSafeGraph = (entryPath) => {
  const visited = new Set();
  const queue = [entryPath];

  while (queue.length > 0) {
    const current = queue.pop();
    if (visited.has(current) || !existsSync(current)) continue;
    visited.add(current);

    const content = readFileSync(current, 'utf8');
    if (USE_CLIENT_DIRECTIVE.test(content.slice(0, 200))) {
      errors.push(`${current}: входит в граф server-safe точки ${entryPath}, но помечен 'use client'`);
    }

    for (const match of content.matchAll(MODULE_SPECIFIER)) {
      const specifier = match[1];
      if (!specifier.startsWith('./')) {
        errors.push(`${current}: server-safe граф (${entryPath}) импортирует '${specifier}', разрешены только относительные чанки`);
        continue;
      }
      queue.push(`${dirname(current)}/${specifier.slice(2)}`);
    }
  }
};

for (const path of jsEntries) {
  if (!existsSync(path)) continue;

  if (serverSafeEntries.has(path)) {
    verifyServerSafeGraph(path);
    continue;
  }

  if (!USE_CLIENT_DIRECTIVE.test(readFileSync(path, 'utf8').slice(0, 200))) {
    errors.push(`${path}: в начале файла нет директивы 'use client' (Server Components не смогут его импортировать)`);
  }
}
for (const subpath of SERVER_SAFE_SUBPATHS) {
  if (!pkg.exports[subpath]) errors.push(`exports не содержит server-safe подпуть ${subpath}`);
}

// A bundle built with NODE_ENV=test/development contains the dev JSX runtime (`jsxDEV`), which does not exist
// in production React and crashes consumers with "jsxDEV is not a function". Build with NODE_ENV=production.
for (const file of readdirSync('dist').filter((name) => /\.(c?js|mjs)$/.test(name))) {
  if (readFileSync(`dist/${file}`, 'utf8').includes('jsxDEV')) {
    errors.push(`dist/${file}: в бандле dev-рантайм JSX (jsxDEV), собирайте с NODE_ENV=production`);
  }
}

// D49: the default CSS must stay unlayered in 1.x (a layer by default is a breaking change, planned for 2.0.0),
// while the opt-in copies under dist/layered must sit entirely inside `@layer sloi`.
const listCss = (directory) =>
  existsSync(directory) ? readdirSync(directory).filter((name) => name.endsWith('.css')).map((name) => `${directory}/${name}`) : [];
const isLayered = (file) => {
  const css = readFileSync(file, 'utf8').replace(/^\uFEFF?@charset\s+(?:"[^"]*"|'[^']*')\s*;\s*/, '');
  return /^\s*@layer\s+sloi\s*\{/.test(css) && css.trimEnd().endsWith('}');
};
const defaultCss = ['dist/style.css', 'dist/base.css', ...listCss('dist/presets')];
const layeredCss = ['dist/layered/style.css', 'dist/layered/base.css', ...listCss('dist/layered/presets')];
for (const file of [...defaultCss, ...layeredCss]) {
  if (!existsSync(file)) errors.push(`${file}: файла нет`);
}
for (const file of defaultCss.filter(existsSync)) {
  if (isLayered(file)) errors.push(`${file}: CSS по умолчанию не должен быть в @layer в 1.x (breaking, ROADMAP D50)`);
}
for (const file of layeredCss.filter(existsSync)) {
  if (!isLayered(file)) errors.push(`${file}: CSS не обёрнут в @layer sloi (ROADMAP D49)`);
}
if (listCss('dist/layered/presets').length !== listCss('dist/presets').length) {
  errors.push('dist/layered/presets: число пресетов не совпадает с dist/presets');
}

if (errors.length > 0) {
  console.error(['verify-exports: найдены проблемы', ...errors.map((line) => `  - ${line}`)].join('\n'));
  process.exit(1);
}

console.log('verify-exports: ok');
