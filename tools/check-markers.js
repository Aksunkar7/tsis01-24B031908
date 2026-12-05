#!/usr/bin/env node
/**
 * check-markers.js — verifies the markers the course's automated browser check
 * requires. Static analysis of the HTML, no dependencies, no network.
 *
 *   node tools/check-markers.js
 *
 * Exit code 0 when every marker is present, 1 otherwise.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', 'src');
const SECTIONS = ['intro', 'education', 'subjects', 'activities',
                  'projects', 'plans', 'contact', 'privacy'];
const LANGS = ['kk', 'ru', 'en'];

let failures = 0;
function check(ok, label) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}`);
  if (!ok) failures++;
}

const indexPath = path.join(ROOT, 'index.html');
if (!fs.existsSync(indexPath)) {
  console.error(`FAIL  ${indexPath} does not exist yet`);
  process.exit(1);
}
const html = fs.readFileSync(indexPath, 'utf8');

// Language buttons
for (const l of LANGS) {
  check(new RegExp(`data-testid=["']lang-${l}["']`).test(html),
        `language button data-testid="lang-${l}"`);
}

// Mobile menu toggle
check(/data-testid=["']menu["']/.test(html),
      'mobile menu toggle data-testid="menu"');

// Content sections
for (const s of SECTIONS) {
  check(new RegExp(`data-section=["']${s}["']`).test(html),
        `section data-section="${s}"`);
}

// Head requirements
check(/<meta\s+charset=["']?utf-8["']?/i.test(html), '<meta charset="utf-8">');
check(/name=["']viewport["']/i.test(html), 'viewport meta tag');
const title = html.match(/<title>([^<]*)<\/title>/i);
check(!!title && title[1].trim().length > 10, 'meaningful <title>');

// html lang present and one of the supported values
const lang = html.match(/<html[^>]*\slang=["']([^"']+)["']/i);
check(!!lang && LANGS.includes(lang[1]), '<html lang> is kk, ru or en');

// Every image has a non-empty alt
const imgs = html.match(/<img\b[^>]*>/gi) || [];
const badImgs = imgs.filter(t => !/\balt=["'][^"']+["']/i.test(t));
check(badImgs.length === 0,
      `every <img> has non-empty alt (${imgs.length} images, ${badImgs.length} bad)`);

// No insecure assets anywhere under src/
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}
const textFiles = walk(ROOT).filter(f => /\.(html|css|js|htaccess)$/.test(f) || f.endsWith('.htaccess'));
const insecure = [];
for (const f of textFiles) {
  const body = fs.readFileSync(f, 'utf8');
  // http:// is only allowed inside an XML namespace declaration
  const hits = (body.match(/http:\/\/[^\s"')]+/g) || [])
    .filter(u => !u.startsWith('http://www.w3.org/'));
  if (hits.length) insecure.push(`${path.relative(ROOT, f)}: ${hits.join(', ')}`);
}
check(insecure.length === 0, `no insecure http:// references${insecure.length ? ' — ' + insecure.join(' | ') : ''}`);

console.log(failures === 0
  ? '\nAll marker checks passed.'
  : `\n${failures} marker check(s) failed.`);
process.exit(failures === 0 ? 0 : 1);
