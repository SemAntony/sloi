// Finds public exports and own props that lack IDE documentation (TSDoc), and duplicate or non-English blocks.
// Usage: node scripts/verify-docs.mjs [filter] [--check] [--summary]
//   filter     only report paths containing this text, e.g. "ui/button"
//   --check    exit with code 1 if anything is missing
//   --summary  print counts per folder instead of every name
// The standard being checked: docs/governance/documentation-standard.md
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ENTRIES = ['index', 'data-table-v2', 'date-picker', 'icon-catalog', 'icons-brands'];
const SECTIONS = ['## Features', '## Examples', '### Props', '### Returns'];

const args = process.argv.slice(2);
const filter = args.find((arg) => !arg.startsWith('--')) ?? '';

const config = ts.readConfigFile(path.join(root, 'tsconfig.json'), ts.sys.readFile).config;
const { options } = ts.parseJsonConfigFileContent(config, ts.sys, root);
const entries = ENTRIES.map((name) => path.join(root, 'src', `${name}.ts`));
const program = ts.createProgram(entries, options);
const checker = program.getTypeChecker();

const problems = new Map();
const seenSymbols = new Set();
const seenProps = new Set();

const relative = (node) => path.relative(root, node.getSourceFile().fileName);
const textOf = (symbol) => ts.displayPartsToString(symbol.getDocumentationComment(checker)).trim();
const hasTag = (symbol, name) => symbol.getJsDocTags(checker).some((tag) => tag.name === name);

function report(file, message) {
  if (!file.includes(filter)) return;
  const folder = file.includes('node_modules') ? 'lucide-react (re-exported icons)' : path.dirname(file);
  if (!problems.has(folder)) problems.set(folder, []);
  problems.get(folder).push(message);
}

// Props declared in this repository. Inherited HTML and Radix props are documented by their own types.
function checkProps(owner, type) {
  for (const prop of type.getProperties()) {
    const declaration = prop.declarations?.[0];
    if (!declaration || declaration.getSourceFile().fileName.includes('node_modules')) continue;
    if (seenProps.has(declaration)) continue;
    seenProps.add(declaration);
    if (!textOf(prop)) report(relative(declaration), `prop ${owner}.${prop.name}: no description`);
  }
}

function checkExport(name, symbol) {
  const declaration = symbol.declarations?.[0];
  if (!declaration) return;
  const file = relative(declaration);
  const text = textOf(symbol);

  if (!(symbol.flags & ts.SymbolFlags.Value)) {
    if (!text) report(file, `type ${name}: no description`);
    if (name.endsWith('Props')) checkProps(name, checker.getDeclaredTypeOfSymbol(symbol));
    return;
  }

  const isGlyph = /^(Icon|Brand)[A-Z]/.test(name) && name !== 'BrandIcon' && /lucide-react|brand-glyphs|icons?\.ts/.test(file);
  const isComponent = !isGlyph && /^[A-Z][a-z]/.test(name);

  if (!text) {
    report(file, `${isGlyph ? 'icon' : isComponent ? 'component' : 'export'} ${name}: no description`);
  } else if (isComponent) {
    const missing = SECTIONS.filter((section) => !text.includes(section));
    if (missing.length) report(file, `component ${name}: missing ${missing.join(', ')}`);
  }

  if (isGlyph) return;

  const type = checker.getTypeOfSymbolAtLocation(symbol, declaration);
  const [signature] = type.getCallSignatures();
  if (!signature) return;

  if (isComponent) {
    const [props] = signature.getParameters();
    if (props) checkProps(name, checker.getTypeOfSymbolAtLocation(props, declaration));
  } else {
    if (signature.getParameters().length && !hasTag(symbol, 'param')) report(file, `function ${name}: no @param`);
    if (!hasTag(symbol, 'returns')) report(file, `function ${name}: no @returns`);
    if (!hasTag(symbol, 'example')) report(file, `function ${name}: no @example`);
  }
}

for (const entry of entries) {
  const moduleSymbol = checker.getSymbolAtLocation(program.getSourceFile(entry));
  for (const exported of checker.getExportsOfModule(moduleSymbol)) {
    const symbol = exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported;
    if (seenSymbols.has(symbol)) continue;
    seenSymbols.add(symbol);
    checkExport(exported.name, symbol);
  }
}

// Comment hygiene in all library sources: one block per declaration, written in English.
for (const sourceFile of program.getSourceFiles()) {
  const file = path.relative(root, sourceFile.fileName);
  if (!file.startsWith('src/') || /\.(test|stories)\./.test(file)) continue;
  const text = sourceFile.getFullText();
  const blocks = [...text.matchAll(/\/\*\*[\s\S]*?\*\//g)];
  blocks.forEach((block, index) => {
    const where = `line ${text.slice(0, block.index).split('\n').length}`;
    const next = blocks[index + 1];
    if (next && /^\s*$/.test(text.slice(block.index + block[0].length, next.index))) {
      report(file, `${where}: two comment blocks in a row`);
    }
    if (/[\u0400-\u04FF]/.test(block[0])) report(file, `${where}: comment is not in English`);
  });
}

let total = 0;
for (const [folder, messages] of [...problems].sort(([a], [b]) => a.localeCompare(b))) {
  total += messages.length;
  console.log(`\n${folder} (${messages.length})`);
  if (!args.includes('--summary')) messages.forEach((message) => console.log(`  ${message}`));
}
console.log(`\nMissing documentation: ${total}`);
if (total && args.includes('--check')) process.exitCode = 1;
