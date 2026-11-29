// 界面语言（js/i18n.js）：几份字表的键要一一对应、变量要对得上；页面和代码里用到的键字表里都要有。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const read = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const engine = read('js/i18n.js');
const codes = [...engine.matchAll(/\{ code: '([^']+)', name: /g)].map((m) => m[1]);
const dicts = Object.fromEntries(await Promise.all(codes.map(async (c) => [c, (await import(`../js/i18n/${c}.js`)).default])));
const en = dicts.en;
const vars = (s) => [...String(s).matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
const SAMPLE = { n: 2, num: '2', i: 1, owner: 'Ada', label: 'Papers', date: 'Nov 24', when: 'Nov 2024', pct: 40, name: 'Side A' };

test('每种语言都有一份字表，英文是第一种', () => {
  assert.equal(codes[0], 'en');
  assert.deepEqual(readdirSync(new URL('../js/i18n/', import.meta.url)).map((f) => f.replace(/\.js$/, '')).sort(), [...codes].sort());
});

for (const code of codes.slice(1)) {
  test(`${code} 的键和英文一一对应，变量对得上`, () => {
    const d = dicts[code];
    assert.deepEqual(Object.keys(d).filter((k) => !(k in en)), [], '英文里没有的键');
    assert.deepEqual(Object.keys(en).filter((k) => !(k in d)), [], '还没翻的键');
    for (const [k, v] of Object.entries(en)) {
      const mine = d[k];
      if (typeof v === 'string' && typeof mine === 'string') assert.deepEqual(vars(mine), vars(v), `${k} 的变量`);
      const out = typeof mine === 'function' ? mine(SAMPLE) : mine;
      assert.ok(typeof out === 'string' && out.trim(), `${k} 是空的`);
      assert.ok(!/\{\w+\}/.test(typeof mine === 'function' ? out : ''), `${k} 有没换掉的变量`);
    }
  });
}

test('页面上 data-i18n 用到的键字表里都有', () => {
  const html = read('index.html');
  const keys = [
    ...[...html.matchAll(/data-i18n(?:-html)?="([^"]+)"/g)].map((m) => m[1]),
    ...[...html.matchAll(/data-i18n-attr="([^"]+)"/g)].flatMap((m) => m[1].split(';').map((p) => p.split(':')[1].trim())),
  ];
  assert.ok(keys.length > 10);
  assert.deepEqual(keys.filter((k) => !(k in en)), []);
});

test('代码里 t(…) 用到的键字表里都有', () => {
  const files = ['js/i18n.js', 'js/lang-picker.js', ...readdirSync(new URL('../js/', import.meta.url)).filter((f) => f.endsWith('.js')).map((f) => 'js/' + f), 'js/activity/board.js', 'js/activity/calendar.js'];
  const missing = [];
  for (const f of new Set(files)) {
    const src = read(f);
    for (const m of src.matchAll(/\bt\(\s*'([\w.]+)'\s*[,)]/g)) if (!(m[1] in en)) missing.push(`${f}: ${m[1]}`); // 'music.' + k 这种拼出来的不算
    for (const m of src.matchAll(/\bt\(\s*\w+ \? '([\w.]+)' : '([\w.]+)'/g)) for (const k of [m[1], m[2]]) if (!(k in en)) missing.push(`${f}: ${k}`);
    for (const m of src.matchAll(/data-i18n(?:-attr)?=\\?"(?:[\w-]+:)?([\w.]+)\\?"/g)) if (!(m[1] in en)) missing.push(`${f}: ${m[1]}`);
  }
  assert.deepEqual(missing, []);
  // 动态拼出来的键：物件提示、成就、几节的名字
  for (const k of ['activity', 'mug', 'about', 'papers', 'work', 'shelf', 'photos', 'online', 'window']) assert.ok(`hint.${k}` in en, `hint.${k}`);
  for (const id of ['resume', 'shelf', 'photos']) for (const p of ['title', 'desc']) assert.ok(`achv.${id}.${p}` in en, `achv.${id}.${p}`);
  for (const id of ['about', 'papers', 'work', 'shelf', 'photos', 'online', 'credits']) assert.ok(`section.${id}` in en, `section.${id}`);
});

test('英文字表里模板自带的名字和 index.html 原样写的一致（英文页面不变）', () => {
  const html = read('index.html');
  for (const m of html.matchAll(/<section id="(\w+)" data-nav="([^"]+)">/g)) assert.equal(en['section.' + m[1]], m[2], `section.${m[1]}`);
  for (const m of html.matchAll(/<p class="intro" data-i18n-html="([\w.]+)">([\s\S]*?)<\/p>/g)) assert.equal(en[m[1]], m[2], m[1]);
  for (const m of html.matchAll(/data-i18n="([\w.]+)">([^<]+)</g)) assert.equal(en[m[1]], m[2], m[1]);
});

test('头部小脚本、加载画面和字表的语言一致', () => {
  const html = read('index.html');
  assert.match(html, new RegExp(`html\\.dataset\\.langs \\|\\| '${codes.join(' ')}'`), 'index.html 头部的默认语言列表');
  const boot = read('js/boot.js');
  for (const c of codes) assert.match(boot, new RegExp(`(^|\\n)  (${c}|'${c}'): \\{ head: `), `js/boot.js 的 BOOT 少了 ${c}`);
});
