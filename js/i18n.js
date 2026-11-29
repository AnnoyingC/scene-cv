// 界面语言：导航栏、提示、面板、按钮这些"界面上的字"跟着访客选的语言走；网站主人写的内容（介绍、论文、书、录像带、留言）不翻译。
//   - 用哪种语言，index.html 头部的小脚本最早就定好了，写在 <html lang>：
//       网址里的 ?lang= > 访客上次选的（localStorage）> 浏览器的首选语言 > index.html 原本写的 <html lang>
//     网站主人原本写的 lang 留在 <html data-lang-default>，也写到内容层 <main id="content" lang> 上（内容还是那种语言）
//   - <html data-langs="en zh-CN"> 可以只开放其中几种（不写 = 下面 LANGS 全部）
//   - 每种语言一份字表：js/i18n/<代码>.js。加一种语言：照 en.js 抄一份、翻好，在 LANGS 里加一行，
//     再在 index.html 头部小脚本的默认列表和 js/boot.js 的 BOOT 表里各加一份（加载画面要在这个文件之前出来）
//   - 换语言不刷新页面：setLang() 以后，带 data-i18n 的元素当场换字，各模块 onLang() 里重画自己的贴图
//
// 字表的值：普通字符串里 {name} 换成变量；要按数量变（复数）的写成函数 ({ n }) => …
// HTML 里：data-i18n="键"（换 textContent）、data-i18n-html="键"（换 innerHTML，只给字表里自己写的字用）、
//         data-i18n-attr="aria-label:键;placeholder:键"、data-i18n-vars='{"n":3}'（变量）
import en from './i18n/en.js';
import zhCN from './i18n/zh-CN.js';
import fr from './i18n/fr.js';
import ja from './i18n/ja.js';

export const LANGS = [
  { code: 'en', name: 'English', dict: en },
  { code: 'zh-CN', name: '简体中文', dict: zhCN },
  { code: 'fr', name: 'Français', dict: fr },
  { code: 'ja', name: '日本語', dict: ja },
];
const KEY = 'scenecv.lang';
const html = document.documentElement;

// 'zh-TW' → zh-CN、'fr-CA' → fr、'ja-JP' → ja；对不上返回 undefined
export function fit(tag, list = LANGS.map((l) => l.code)) {
  const s = String(tag || '').toLowerCase();
  if (!s) return undefined;
  return list.find((c) => c.toLowerCase() === s) || list.find((c) => c.split('-')[0].toLowerCase() === s.split('-')[0]);
}

export const offered = (() => {
  const want = (html.dataset.langs || '').split(/\s+/).filter(Boolean);
  const list = LANGS.filter((l) => !want.length || want.some((w) => fit(w, [l.code])));
  return list.length ? list : LANGS.slice(0, 1);
})();

export let lang = fit(html.lang, offered.map((l) => l.code)) || offered[0].code;
const dictOf = (tag) => (LANGS.find((l) => l.code === fit(tag)) || LANGS[0]).dict;

// t('hint.about') / t('am.play', { n: 3 }) / t('pc.back', {}, 'zh-CN')（第三个参数：不按界面语言，按指定的语言取）
export function t(key, vars = {}, as = lang) {
  let v = dictOf(as)[key];
  if (v == null) v = en[key];
  if (v == null) { console.warn('i18n: no string for', key); return key; }
  if (typeof v === 'function') return v(vars);
  return v.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? String(vars[k]) : m));
}
export const langName = (code) => LANGS.find((l) => l.code === code)?.name || code;
// 日期、数字按界面语言写：fmtDate(d, { month: 'short' })
export const fmtDate = (d, opts) => new Intl.DateTimeFormat(lang, opts).format(d);
export const fmtNumber = (n, opts) => new Intl.NumberFormat(lang, opts).format(n);
export const isCJK = (as = lang) => /^(zh|ja|ko)/i.test(as);
// 画布上写字用的字体：读 css/style.css 里按语言定好的 --serif / --display / --sans（画布用不了 CSS 变量）
export function cssFont(name = '--serif') {
  return getComputedStyle(html).getPropertyValue(name).trim() || 'serif';
}

// 把 root 底下带 data-i18n* 的元素换成当前语言。内容层里的界面字（纯文字版的标题、留言表单）单独标上界面语言
export function translate(root = document) {
  const vars = (el) => { try { return JSON.parse(el.dataset.i18nVars || '{}'); } catch { return {}; } };
  const mark = (el) => { if (el.closest('#content')) el.lang = lang; };
  for (const el of root.querySelectorAll('[data-i18n]')) { el.textContent = t(el.dataset.i18n, vars(el)); mark(el); }
  for (const el of root.querySelectorAll('[data-i18n-html]')) { el.innerHTML = t(el.dataset.i18nHtml, vars(el)); mark(el); }
  for (const el of root.querySelectorAll('[data-i18n-attr]')) {
    for (const pair of el.dataset.i18nAttr.split(';')) {
      const [attr, key] = pair.split(':').map((s) => s.trim());
      if (attr && key) el.setAttribute(attr, t(key, vars(el)));
    }
  }
}

// 模板自带的几节（About、Papers…）：导航栏和标题上的名字，网站主人没改过（还是英文原样）就跟着界面语言走；
// 改过就用主人写的。也可以给每种语言单独写：<section data-nav="Research" data-nav-fr="Recherche">
export function sectionLabel(s) {
  const own = s.getAttribute('data-nav-' + lang.toLowerCase());
  if (own) return own;
  const def = (s.dataset.nav || s.querySelector('h2')?.textContent || '').replace(/\s+/g, ' ').trim();
  const key = 'section.' + s.id;
  return en[key] && def === en[key] ? t(key) : def;
}
// 内容的几种语言版本：同一块内容写好几份，每份标上 lang 和同一个 data-l10n（比如三份 <ol class="messages" data-l10n="messages">），
// 显示和界面语言一样的那份；没有就显示网站主人原本那种语言的（没写 lang 的那份），其余的加 hidden。
// 3D 房间读内容时跳过 hidden 的（电脑的菜单例外：几份都读，屏幕上按 L 换）
const ownLang = (el) => el.closest('[lang]')?.getAttribute('lang') || '';
export function pickVersions(root = document) {
  const groups = new Map();
  for (const el of root.querySelectorAll('[data-l10n]')) {
    const key = el.parentElement;
    if (!groups.has(key)) groups.set(key, new Map());
    const g = groups.get(key);
    if (!g.has(el.dataset.l10n)) g.set(el.dataset.l10n, []);
    g.get(el.dataset.l10n).push(el);
  }
  const home = html.dataset.langDefault || 'en';
  for (const g of groups.values()) {
    for (const list of g.values()) {
      const pick = list.find((el) => fit(ownLang(el), [lang])) || list.find((el) => fit(ownLang(el), [home])) || list[0];
      for (const el of list) el.hidden = el !== pick;
    }
  }
}
function markSectionHeadings() {
  for (const s of document.querySelectorAll('#content > section[id]')) {
    const h2 = s.querySelector(':scope > h2'), key = 'section.' + s.id;
    if (h2 && en[key] && h2.textContent.trim() === en[key]) h2.dataset.i18n = key;
  }
}

const listeners = new Set();
export function onLang(fn) { listeners.add(fn); return () => listeners.delete(fn); }

export function setLang(code) {
  const next = fit(code, offered.map((l) => l.code));
  if (!next || next === lang) return;
  lang = next;
  html.lang = next;
  try { localStorage.setItem(KEY, next); } catch { /* 隐私模式：这次换了，下次不记得 */ }
  pickVersions();
  const url = new URL(location.href);
  if (url.searchParams.has('lang')) { url.searchParams.set('lang', next); history.replaceState(history.state, '', url); }
  translate();
  for (const fn of listeners) {
    try { fn(next); } catch (err) { console.error('i18n: listener failed', err); }
  }
}

// 内容层还是网站主人写的语言（读屏软件按它念、断词按它断）；界面上的字挂在 <html lang> 上
const content = document.getElementById('content');
if (content && !content.hasAttribute('lang')) content.lang = html.dataset.langDefault || 'en';
markSectionHeadings();
pickVersions();
translate();
html.classList.remove('i18n-wait');
