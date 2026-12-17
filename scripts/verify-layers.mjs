#!/usr/bin/env node
// D49: проверка каскада в настоящем браузере (Chromium из Playwright) на собранном dist/.
// Запуск: `pnpm build && pnpm verify:layers` (Chromium, Firefox и WebKit; нужны `pnpm exec playwright install chromium firefox webkit`).
// Один браузер: `pnpm verify:layers -- --browser=webkit`. В build не входит, потому что требует установленные браузеры.
// Контроль без слоя получается снятием обёртки с того же файла, поэтому сравниваются одни и те же правила.
import { existsSync, readFileSync } from 'node:fs';
import { chromium, firefox, webkit } from '@playwright/test';

for (const path of ['dist/style.css', 'dist/layered/style.css', 'dist/layered/base.css', 'dist/presets/accent-violet.css', 'dist/layered/presets/accent-violet.css']) {
  if (!existsSync(path)) {
    console.error(`verify-layers: нет ${path}, сначала выполните pnpm build`);
    process.exit(1);
  }
}

const unwrap = (css) => css.replace(/^@layer sloi \{\n/, '').replace(/\n\}\n$/, '\n');
const layered = readFileSync('dist/layered/style.css', 'utf8');
const control = readFileSync('dist/style.css', 'utf8');
const base = readFileSync('dist/layered/base.css', 'utf8');
const violet = readFileSync('dist/layered/presets/accent-violet.css', 'utf8');
const violetPlain = readFileSync('dist/presets/accent-violet.css', 'utf8');
// Контроль без слоя это файл по умолчанию: слой не должен менять в нём ни одного правила.
if (unwrap(layered).trim() !== control.trim() || unwrap(violet).trim() !== violetPlain.trim() || control.startsWith('@layer')) {
  console.error('verify-layers: dist/layered/* должен быть ровно файлом по умолчанию внутри @layer sloi');
  process.exit(1);
}

// Имена классов и анимаций хешируются CSS-модулями (суффикс зависит от номера строки), поэтому ищем их в сборке.
const sizeClass = layered.match(/\.(_sizeMd_[A-Za-z0-9]+_\d+)\{[^}]*padding:/)?.[1];
const keyframes = layered.match(/@keyframes (_popover-slide-up_[A-Za-z0-9]+_\d+)/)?.[1];
if (!sizeClass || !keyframes) {
  console.error('verify-layers: в dist/layered/style.css не нашлись Button size md или popover-slide-up, обновите селекторы проверки');
  process.exit(1);
}

async function verify(browserType, name) {
  const browser = await browserType.launch();
  const page = await browser.newPage();
  const results = [];
  const check = (name, actual, expected) => results.push({ name, actual, expected, ok: String(actual) === String(expected) });

  const html = (head, body = '') => `<!doctype html><html><head>${head}</head><body>${body}</body></html>`;
  const styles = (...sheets) => sheets.map((sheet) => `<style>${sheet}</style>`).join('');

  async function buttonPadding(...sheets) {
    await page.setContent(html(styles(...sheets), `<button class="${sizeClass} mine p0">x</button>`));
    return page.evaluate(() => getComputedStyle(document.querySelector('button')).padding);
  }

  const kitPadding = await buttonPadding(control);

  // Простой класс потребителя перебивает kit, даже если объявлен раньше kit в исходнике.
  check('контроль без слоя: kit побеждает ранний класс потребителя', await buttonPadding('.mine{padding:10px}', control), kitPadding);
  check('со слоем: класс потребителя побеждает без повышения специфичности', await buttonPadding('.mine{padding:10px}', layered), '10px');

  // Неслоёный глобальный ресет теперь сильнее kit (это описано в README), ресет в слое base слабее.
  check('со слоем: неслоёный `button {}` побеждает kit', await buttonPadding('button{padding:0}', layered), '0px');
  check('со слоем: ресет в @layer base (порядок base, sloi) проигрывает kit', await buttonPadding('@layer base, sloi, components, utilities; @layer base{button{padding:0}}', layered), kitPadding);

  // Слой utilities (Tailwind v4) перебивает kit; без слоя kit перебивал бы utilities.
  check('со слоем: утилита из @layer utilities побеждает', await buttonPadding('@layer base, sloi, components, utilities; @layer utilities{.p0{padding:0}}', layered), '0px');
  check('контроль без слоя: kit перебивает @layer utilities', await buttonPadding('@layer base, components, utilities; @layer utilities{.p0{padding:0}}', control), kitPadding);

  // Пресеты и тёмная тема дают те же значения, что и без слоя.
  async function accent(kit, preset, attributes) {
    await page.setContent(`<!doctype html><html ${attributes}><head>${styles(kit, preset)}</head><body></body></html>`);
    return page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--sloi-scale-accent-9').trim());
  }
  const defaultAccent = await accent(layered, violet, '');
  const violetLight = await accent(layered, violet, 'data-accent="violet"');
  check('data-accent="violet" меняет шкалу акцента', violetLight !== '' && violetLight !== defaultAccent, true);
  check('пресет со слоем == без слоя (светлая тема)', violetLight, await accent(control, violetPlain, 'data-accent="violet"'));
  check(
    'пресет со слоем == без слоя (тёмная тема)',
    await accent(layered, violet, 'data-accent="violet" data-theme="dark"'),
    await accent(control, violetPlain, 'data-accent="violet" data-theme="dark"')
  );

  // Токены, base.css и @keyframes внутри слоя.
  await page.setContent(html(styles(':root{--sloi-space-2:1px}', layered)));
  check(':root-переопределение токена у потребителя побеждает', await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--sloi-space-2').trim()), '1px');

  await page.setContent(html(styles(base, 'body{background:rgb(1,2,3)}')));
  check('правило body потребителя побеждает base.css', await page.evaluate(() => getComputedStyle(document.body).backgroundColor), 'rgb(1, 2, 3)');

  await page.setContent(html(styles(layered), `<div style="animation:${keyframes} 1s infinite">x</div>`));
  check('@keyframes внутри слоя находятся и запускают анимацию', await page.evaluate(() => (document.getAnimations()[0]?.effect?.getKeyframes().length ?? 0) > 0), true);
  console.log(`verify-layers: ${name} ${browser.version()}`);
  for (const { name: title, ok, actual, expected } of results) console.log(`${ok ? 'ok  ' : 'FAIL'} ${title}${ok ? '' : ` (получили ${actual}, ожидали ${expected})`}`);
  await browser.close();
  return results.every((result) => result.ok);
}

const engines = { chromium, firefox, webkit };
const only = process.argv.find((argument) => argument.startsWith('--browser='))?.slice('--browser='.length);
if (only && !engines[only]) {
  console.error(`verify-layers: неизвестный браузер ${only}, доступны ${Object.keys(engines).join(', ')}`);
  process.exit(1);
}

let passed = true;
for (const [name, browserType] of Object.entries(engines)) {
  if (only && only !== name) continue;
  passed = (await verify(browserType, name)) && passed;
}
process.exit(passed ? 0 : 1);
