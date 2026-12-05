#!/usr/bin/env node
/**
 * check-i18n.js — proves the three dictionaries share one key space and that
 * every data-i18n key used in the markup exists in all of them.
 *
 *   node tools/check-i18n.js
 *
 * Exit code 0 when the three languages are complete and consistent, 1 otherwise.
 * No dependencies: dict.js is read as text and evaluated in isolation.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..', 'src');
const dictPath = path.join(ROOT, 'assets', 'js', 'dict.js');
const htmlPaths = ['index.html', '404.html'].map(f => path.join(ROOT, f));

for (const p of [dictPath, ...htmlPaths]) {
  if (!fs.existsSync(p)) {
    console.error(`FAIL  ${p} does not exist yet`);
    process.exit(1);
  }
}

const LANGS = ['kk', 'ru', 'en'];

const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(dictPath, 'utf8'), sandbox);

// dict.js declares one object per language at the top level.
const DICT = sandbox.DICT || sandbox.window.DICT ||
  LANGS.reduce((acc, l) => { if (sandbox[l]) acc[l] = sandbox[l]; return acc; }, {});

if (!Object.keys(DICT).length) {
  console.error('FAIL  dict.js defines none of DICT, kk, ru, en');
  process.exit(1);
}
let failures = 0;
function check(ok, label) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}`);
  if (!ok) failures++;
}

for (const l of LANGS) check(!!DICT[l], `dictionary "${l}" exists`);
if (failures) process.exit(1);

// One key space across all three
const keysets = LANGS.map(l => new Set(Object.keys(DICT[l])));
const union = new Set(keysets.flatMap(s => [...s]));
for (let i = 0; i < LANGS.length; i++) {
  const missing = [...union].filter(k => !keysets[i].has(k));
  check(missing.length === 0,
        `"${LANGS[i]}" has all ${union.size} keys${missing.length ? ' — missing: ' + missing.join(', ') : ''}`);
}

// No empty strings
for (const l of LANGS) {
  const empty = Object.entries(DICT[l]).filter(([, v]) => !String(v).trim());
  check(empty.length === 0,
        `"${l}" has no empty strings${empty.length ? ' — ' + empty.map(([k]) => k).join(', ') : ''}`);
}

// No string left identical across all three (a sign of an untranslated key).
// Proper nouns are legitimately identical, so they are listed as allowed.
// Proper nouns are legitimately the same in all three languages.
const ALLOW_IDENTICAL = new Set([
  'act.icpc.title',        // "ICPC 2024"
  'proj.wardrobe.title'    // product name, not translated
]);
const untranslated = [...union].filter(k =>
  !ALLOW_IDENTICAL.has(k) &&
  DICT.kk[k] === DICT.ru[k] && DICT.ru[k] === DICT.en[k]);
check(untranslated.length === 0,
      `no key is identical in all three languages${untranslated.length ? ' — check: ' + untranslated.join(', ') : ''}`);

// Every data-i18n key used in the markup is defined
for (const hp of htmlPaths) {
  const html = fs.readFileSync(hp, 'utf8');
  const used = [...html.matchAll(/data-i18n=["']([^"']+)["']/g)].map(m => m[1]);
  const missing = [...new Set(used)].filter(k => !union.has(k));
  check(missing.length === 0,
        `every data-i18n key in ${path.basename(hp)} is defined (${new Set(used).size} used)${missing.length ? ' — undefined: ' + missing.join(', ') : ''}`);
}

// The inline English in index.html is the no-JavaScript default. It is a mirror of the
// en dictionary, so it must not drift away from it.
{
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const inline = [...html.matchAll(/data-i18n="([^"]+)"[^>]*>([^<]*)</g)];
  const drifted = inline
    .filter(([, k, t]) => DICT.en[k] !== undefined && t.trim() && t.trim() !== DICT.en[k])
    .map(([, k]) => k);
  check(drifted.length === 0,
        `inline English matches the en dictionary (${inline.length} nodes)${drifted.length ? ' — drifted: ' + drifted.join(', ') : ''}`);
}

console.log(failures === 0
  ? '\nAll three languages are complete and consistent.'
  : `\n${failures} i18n check(s) failed.`);
process.exit(failures === 0 ? 0 : 1);
