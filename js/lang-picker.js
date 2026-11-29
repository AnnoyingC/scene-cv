// 换界面语言的按钮（js/i18n.js）。两种样子：
//   menu：3D 房间底部那行字的最后一项，写着现在的语言，点开往上弹出一个小菜单（和"声音""文字版"这些设置放在一起）
//   line：纯文字版标题下面一行，四种语言的名字并排，现在的那种加粗（和 README 顶上的切换一样）
// 只开放一种语言时什么都不放（返回 null）
import { offered, lang, setLang, onLang, t } from './i18n.js';

export function createLangPicker({ kind = 'menu' } = {}) {
  if (offered.length < 2) return null;
  return kind === 'line' ? line() : menu();
}

function line() {
  const p = document.createElement('p');
  p.className = 'lang-line';
  const draw = () => {
    p.replaceChildren();
    p.setAttribute('aria-label', t('lang.label'));
    offered.forEach((l, i) => {
      if (i) p.append(' · ');
      const b = document.createElement('button');
      b.type = 'button';
      b.lang = l.code;
      b.textContent = l.name;
      if (l.code === lang) b.setAttribute('aria-current', 'true');
      b.addEventListener('click', () => setLang(l.code));
      p.append(b);
    });
  };
  draw();
  onLang(draw);
  return p;
}

function menu() {
  const wrap = document.createElement('span');
  wrap.className = 'lang-pick';
  const btn = document.createElement('a'); // 和同一行的"文字版""声音"一样是链接的样子
  btn.href = '#';
  btn.className = 'lang-btn';
  btn.setAttribute('role', 'button');
  btn.setAttribute('aria-haspopup', 'true');
  btn.setAttribute('aria-expanded', 'false');
  const list = document.createElement('span');
  list.className = 'lang-list';
  list.setAttribute('role', 'group');
  list.hidden = true;
  const opts = offered.map((l) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.lang = l.code;
    b.textContent = l.name;
    b.addEventListener('click', () => { close(); setLang(l.code); btn.focus({ preventScroll: true }); });
    list.append(b);
    return b;
  });
  wrap.append(btn, list);
  const draw = () => {
    const cur = offered.find((l) => l.code === lang) || offered[0];
    btn.lang = cur.code;
    btn.textContent = cur.name;
    btn.setAttribute('aria-label', `${t('lang.label')}: ${cur.name}`);
    list.setAttribute('aria-label', t('lang.label'));
    opts.forEach((b, i) => b.setAttribute('aria-current', String(offered[i].code === lang)));
  };
  const open = () => {
    list.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    (opts.find((b) => b.getAttribute('aria-current') === 'true') || opts[0]).focus({ preventScroll: true });
  };
  const close = () => { list.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
  btn.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); if (list.hidden) open(); else close(); });
  // 菜单里上下键换一项，Esc 收起；点别处也收起
  list.addEventListener('keydown', (e) => {
    e.stopPropagation(); // 房间的方向键、Esc 别跟着响应
    const i = opts.indexOf(document.activeElement);
    if (e.key === 'Escape') { e.preventDefault(); close(); btn.focus({ preventScroll: true }); }
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      opts[(i + (e.key === 'ArrowDown' ? 1 : opts.length - 1)) % opts.length].focus({ preventScroll: true });
    }
  });
  document.addEventListener('pointerdown', (e) => { if (!list.hidden && !wrap.contains(e.target)) close(); });
  draw();
  onLang(draw);
  return wrap;
}
