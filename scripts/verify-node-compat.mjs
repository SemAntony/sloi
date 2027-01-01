#!/usr/bin/env node
// D46: проверяет обещание `engines.node` на настоящем потребителе: ставит упакованный tarball в пустой проект
// и на ТЕКУЩЕЙ версии Node подключает пакет как ESM и как CJS, импортирует подпути и рендерит компонент на сервере.
// Dev-инструменты репозитория (vite, vitest) здесь не участвуют, поэтому скрипт идёт и на Node 18.
// Запуск: `pnpm build && npm pack --pack-destination <dir> && node scripts/verify-node-compat.mjs <dir>/sloi-ui-kit-*.tgz`.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const tarball = process.argv[2];
if (!tarball || !existsSync(tarball)) {
  console.error('verify-node-compat: укажите путь к tarball, полученному через `npm pack`');
  process.exit(1);
}

const project = mkdtempSync(join(tmpdir(), 'sloi-node-compat-'));
const run = (command, args) => execFileSync(command, args, { cwd: project, stdio: ['ignore', 'pipe', 'inherit'], encoding: 'utf8' });

try {
  writeFileSync(join(project, 'package.json'), JSON.stringify({ name: 'node-compat', private: true }));
  // react и react-dom это peer-зависимости пакета.
  run('npm', ['install', '--no-audit', '--no-fund', '--loglevel=error', resolve(tarball), 'react@19', 'react-dom@19']);

  const esm = `
    import { createElement } from 'react';
    import { renderToString } from 'react-dom/server';
    import * as kit from '@sloi/ui-kit';
    import * as iconCatalog from '@sloi/ui-kit/icon-catalog';
    import * as brands from '@sloi/ui-kit/icons/brands';
    const html = renderToString(createElement(kit.Button, null, 'Save'));
    if (!html.includes('Save')) throw new Error('Button не отрендерился на сервере');
    if (Object.keys(kit).length < 50) throw new Error('в @sloi/ui-kit слишком мало экспортов');
    if (Object.keys(iconCatalog).length === 0 || Object.keys(brands).length === 0) throw new Error('пустые подпути icon-catalog или icons/brands');
    console.log('esm ok, exports: ' + Object.keys(kit).length);
  `;
  const cjs = `
    const { createElement } = require('react');
    const { renderToString } = require('react-dom/server');
    const kit = require('@sloi/ui-kit');
    const html = renderToString(createElement(kit.Button, null, 'Save'));
    if (!html.includes('Save')) throw new Error('Button не отрендерился на сервере (CJS)');
    for (const css of ['styles.css', 'base.css', 'layered/styles.css', 'layered/base.css', 'presets/accent-violet.css', 'layered/presets/accent-violet.css']) {
      require.resolve('@sloi/ui-kit/' + css);
    }
    console.log('cjs ok, css subpaths resolve');
  `;

  console.log(`verify-node-compat: node ${process.version}`);
  console.log(run('node', ['--input-type=module', '-e', esm]).trim());
  console.log(run('node', ['-e', cjs]).trim());
} finally {
  rmSync(project, { recursive: true, force: true });
}
