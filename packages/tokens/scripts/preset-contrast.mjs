#!/usr/bin/env node
/**
 * ROADMAP I6b: контраст всех комбинаций пресетов data-accent x data-gray в обеих темах.
 *
 * Пресет-файлы (src/presets/*.css) разбираются так, как их применит браузер на одном элементе:
 * шкалы и зависящие токены из блока `:root[data-x]` перекрывают colors.css, затем блок
 * `[data-theme='dark'][data-x]` возвращает тёмные значения (тот же специфичность, позже по порядку).
 * Пары берутся из contrast-pairs.json, то есть те же правила, что и для темы по умолчанию.
 *
 * Запуск: node scripts/preset-contrast.mjs [--all]
 * Код выхода: 1, если у какой-то комбинации есть провал обязательной пары.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { buildThemes, parseDeclarations, runChecks } from './check-contrast.mjs';

const scriptsDir = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.resolve(scriptsDir, '../src');

/** { light, dark }: объявления из пресет-файла, раздельно по блокам. */
export function parsePreset(css) {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const result = { light: {}, dark: {} };
  for (const match of clean.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selector = match[1].trim();
    const target = selector.startsWith(':root[') ? 'light' : selector.startsWith("[data-theme='dark'][") ? 'dark' : undefined;
    if (target) Object.assign(result[target], parseDeclarations(match[2]));
  }
  return result;
}

export function listPresets(dir = path.join(srcDir, 'presets')) {
  const byKind = { accent: [], gray: [] };
  for (const file of fs.readdirSync(dir).sort()) {
    const match = file.match(/^(accent|gray)-([a-z]+)\.css$/);
    if (match) byKind[match[1]].push({ family: match[2], ...parsePreset(fs.readFileSync(path.join(dir, file), 'utf8')) });
  }
  return byKind;
}

export function applyPresets(themes, presets) {
  const light = { ...themes.light };
  const dark = { ...themes.dark };
  for (const preset of presets) Object.assign(light, preset.light), Object.assign(dark, preset.light);
  for (const preset of presets) Object.assign(dark, preset.dark);
  return { light, dark };
}

export function presetMatrix({ config, dir = srcDir } = {}) {
  const themes = buildThemes(
    fs.readFileSync(path.join(dir, 'palette.css'), 'utf8'),
    fs.readFileSync(path.join(dir, 'colors.css'), 'utf8')
  );
  const presets = listPresets(path.join(dir, 'presets'));
  const rows = [];
  for (const accent of presets.accent) {
    for (const gray of presets.gray) {
      const { results } = runChecks(applyPresets(themes, [accent, gray]), config);
      for (const result of results) {
        if (result.status === 'pass' || result.status === 'advisory') continue;
        rows.push({ accent: accent.family, gray: gray.family, theme: result.theme, fg: result.fg, bg: result.bg, ratio: result.ratio, min: result.min, status: result.status, error: result.error });
      }
    }
  }
  return { rows, combinations: presets.accent.length * presets.gray.length };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const config = JSON.parse(fs.readFileSync(path.join(scriptsDir, 'contrast-pairs.json'), 'utf8'));
  const { rows, combinations } = presetMatrix({ config });
  const short = (token) => token.replace('--sloi-', '');
  const grouped = new Map();
  for (const row of rows) {
    const key = `${row.accent}|${row.theme}|${short(row.fg)} на ${short(row.bg)}`;
    const entry = grouped.get(key) ?? { ...row, grays: new Set(), worst: row.ratio };
    entry.grays.add(row.gray);
    entry.worst = Math.min(entry.worst ?? Infinity, row.ratio ?? Infinity);
    grouped.set(key, entry);
  }
  console.log(`комбинаций: ${combinations} x 2 темы, провалов: ${rows.length}`);
  for (const [key, entry] of [...grouped].sort()) {
    console.log(`${key}: ${entry.worst?.toFixed(2)} < ${entry.min}  (серых с провалом: ${entry.grays.size})`);
  }
  process.exit(rows.length > 0 ? 1 : 0);
}
