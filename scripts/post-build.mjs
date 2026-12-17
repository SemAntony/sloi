#!/usr/bin/env node
// После vite build: CJS-типы, необязательный base-слой (@sloi/ui-kit/base.css) и пресеты data-accent / data-gray
// (@sloi/ui-kit/presets/<accent|gray>-<семейство>.css). Файлы по умолчанию остаются без слоя (это контракт 1.x),
// а их копии в `@layer sloi` (D49) кладутся в dist/layered/ и подключаются через @sloi/ui-kit/layered/*.
// Список входов совпадает с build.lib.entry в vite.config.ts и с `exports` в package.json.
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { wrapInLayer } from './layer-css.mjs';

const entries = ['index', 'date-picker', 'data-table-v2', 'icon-catalog', 'icons-brands'];

for (const name of entries) {
  const source = `dist/${name}.d.ts`;
  if (!existsSync(source)) {
    throw new Error(`post-build: нет ${source}; вход есть в vite.config.ts, но dts его не собрал`);
  }
  copyFileSync(source, `dist/${name}.d.cts`);
}

copyFileSync('packages/tokens/src/base.css', 'dist/base.css');

const presetsSource = 'packages/tokens/src/presets';
const presetFiles = readdirSync(presetsSource).filter((name) => /^(accent|gray)-[a-z]+\.css$/.test(name));
if (presetFiles.length === 0) {
  throw new Error(`post-build: в ${presetsSource} нет пресетов, выполните pnpm tokens:build`);
}
mkdirSync('dist/presets', { recursive: true });
for (const name of presetFiles) {
  copyFileSync(`${presetsSource}/${name}`, `dist/presets/${name}`);
}

// Копии в слое: исходники и файлы по умолчанию остаются неслоёными (по умолчанию слой включит только major, ROADMAP D50).
mkdirSync('dist/layered/presets', { recursive: true });
const layeredCopies = [
  ['dist/style.css', 'dist/layered/style.css'],
  ['dist/base.css', 'dist/layered/base.css'],
  ...presetFiles.map((name) => [`dist/presets/${name}`, `dist/layered/presets/${name}`]),
];
for (const [source, target] of layeredCopies) {
  if (!existsSync(source)) {
    throw new Error(`post-build: нет ${source}; vite build должен собрать dist/style.css`);
  }
  writeFileSync(target, wrapInLayer(readFileSync(source, 'utf8')));
}
