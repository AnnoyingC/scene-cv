// 从 HTML 内容层读出网站数据，交给 3D 房间。内容和画面分开：改内容只改 HTML，不碰 3D 代码。
import { t } from './i18n.js';
const text = (el) => (el?.textContent || '').replace(/\s+/g, ' ').trim();

// The personal list can replace the sample after the initial document has loaded.
// Observe only direct replacements in the list, not changes inside an individual book.
const shelfList = globalThis.document?.querySelector('#shelf .books');
if (shelfList) {
  const narrow = window.matchMedia('(max-width: 600px)');
  const arrangeHighlights = () => {
    for (const book of shelfList.children) {
      const details = book.querySelector(':scope > details.highlights');
      if (details && !narrow.matches) {
        details.replaceWith(...details.querySelectorAll('blockquote'));
      } else if (narrow.matches && !details) {
        const quotes = book.querySelectorAll(':scope > blockquote:not(.key)');
        if (!quotes.length) continue;
        const group = document.createElement('details');
        group.className = 'highlights';
        const summary = document.createElement('summary');
        summary.dataset.i18n = 'plain.highlights'; // 换界面语言时 js/i18n.js 照着重写
        summary.dataset.i18nVars = JSON.stringify({ n: quotes.length });
        summary.textContent = t('plain.highlights', { n: quotes.length });
        quotes[0].before(group);
        group.append(summary, ...quotes);
      }
    }
  };
  arrangeHighlights();
  narrow.addEventListener('change', arrangeHighlights);
  new MutationObserver(arrangeHighlights).observe(shelfList, { childList: true });
}

// 书架上一本书的书名：有链接就是链接的字，没有就是 li 开头的文字（去掉作者和简介）。js/main.js 按书名补真实封面也用它
export function bookTitle(li) {
  const own = [...li.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(' ');
  return text(li.querySelector('a')) || own.replace(/\s+/g, ' ').trim();
}

export function readContent(doc = document) {
  return {
    name: text(doc.querySelector('[data-name]')),
    tagline: text(doc.querySelector('.tagline')),
    about: [...doc.querySelectorAll('#about > p')].map(text).filter(Boolean),
    // 书桌房间旧电脑上的菜单（js/pc.js）：一种语言一份；每项要么是一页文字（paras），要么是一个列表（entries）
    pcMenus: [...doc.querySelectorAll('#about .pc-menu')].map((m) => ({
      lang: m.getAttribute('lang') || '',
      label: m.dataset.label || m.getAttribute('lang') || '',
      items: [...m.querySelectorAll(':scope > article')].map((a) => ({
        cmd: (a.dataset.cmd || '').toUpperCase(),
        title: text(a.querySelector('h3')),
        updated: a.dataset.updated || '',
        paras: [...a.querySelectorAll(':scope > p')].map(text).filter(Boolean),
        entries: [...a.querySelectorAll(':scope > ol > li')].map((li) => ({
          title: text(li.querySelector('b')), when: li.dataset.when || '', tape: li.dataset.tape || '',
          paras: [...li.querySelectorAll('p')].map(text).filter(Boolean),
        })),
      })).filter((it) => it.cmd && (it.paras.length || it.entries.length)),
    })).filter((m) => m.items.length),
    tapes: [...doc.querySelectorAll('#work li')].map((li) => {
      const a = li.querySelector('a');
      return {
        kind: li.dataset.tape || 'bars',
        color: li.dataset.color || '#88aaff',
        title: text(a),
        url: a?.href || '',
        years: text(li.querySelector('.years')),
        desc: text(li.querySelector('p')),
        show: li.dataset.show ? new URL(li.dataset.show, doc.baseURI).href : '', // 节目带的节目单（data-tape="show" 时用）
      };
    }),
    books: [...doc.querySelectorAll('#shelf li')].map((li) => {
      const a = li.querySelector('a');
      const by = li.querySelector('.by');
      const d = li.dataset;
      return {
        title: bookTitle(li), url: a?.href || '', author: text(by), note: text(li.querySelector('p')),
        spine: by?.dataset.spine || '', // 书脊上印的作者（可以不写）：默认英文取姓（最后一个词），中文名的英文写法姓在前（比如 Zhang San），就写全名
        // key：左页单独印的那一句（blockquote.key）；quotes：右页的划线
        key: text(li.querySelector('blockquote.key')),
        quotes: [...li.querySelectorAll('blockquote:not(.key)')].map(text).filter(Boolean),
        // 3D 书架用：宽 × 高 × 厚（米）、精装 / 平装、颜色、自动封面的样式、真实封面的文件名、读完的时间
        size: (d.size || '').split(/[x×*]/).map((v) => Number(v) / 1000).filter((v) => v > 0),
        kind: d.kind || 'soft', color: d.color || '', ink: d.ink || '', style: d.style || 'literary', cover: d.cover || '', read: d.read || '',
        progress: d.progress != null && d.progress !== '' ? Number(d.progress) : null, // 还没读完：读到百分之几
        publisher: d.publisher || '', marks: d.marks ? Number(d.marks) : null, // 阅读卡用：出版社、一共划了多少条
      };
    }),
    photos: [...doc.querySelectorAll('#photos li')].map((li) => {
      const img = li.querySelector('img');
      const src = img?.getAttribute('src') || '';
      // 板上用小一号的：名字.webp → 名字.board.webp（做旧脚本两份都会出）
      return { src, board: src.replace(/\.webp$/, '.board.webp'), alt: img?.alt || '', caption: text(li.querySelector('p')) };
    }),
    // 答录机里的留言（js/answering.js）：时间、说的话、谁说的（名字 + 身份）、可选的录音
    // 留言、联系方式可以有几种语言版本（js/i18n.js pickVersions）：只读现在显示的那份
    messages: [...doc.querySelectorAll('#messages ol:not([hidden]) > li')].map((li) => {
      const from = li.querySelector('.from');
      const name = text(from?.querySelector('b'));
      const rest = text(from).slice(name.length), lead = rest.match(/^[\s,，、·—-]*/)[0];
      return {
        when: li.dataset.when || '', text: text(li.querySelector('blockquote')), name,
        role: rest.slice(lead.length),
        sep: lead.trim() || ',', // 名字和身份之间原来用的标点（英文逗号、中文逗号、日文顿号），答录机字幕照着接
        audio: li.dataset.audio ? new URL(li.dataset.audio, doc.baseURI).href : '',
      };
    }).filter((m) => m.text),
    links: [...doc.querySelectorAll('#online ul:not([hidden]) > li')].map((li) => {
      const a = li.querySelector('a');
      return { label: text(a), url: a?.href || '', handle: text(li.querySelector('span')) };
    }),
  };
}
