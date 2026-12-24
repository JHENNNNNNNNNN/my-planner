{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const hex = (c, d = '#8aa6c0') => /^#[0-9a-f]{6}$/i.test(c) ? c : d;
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const { iso, toDate, add, plus, pad } = Detect;
const today = () => iso(new Date()), WD = '日一二三四五六';
const nowT = () => { const d = new Date(); return pad(d.getHours()) + ':' + pad(d.getMinutes()); };
const md = s => { const d = toDate(s); return `${d.getMonth() + 1}/${d.getDate()}`; }, wd = s => WD[toDate(s).getDay()];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const el = h => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstChild; };
const clean = h => window.DOMPurify ? DOMPurify.sanitize(h || '', { ALLOWED_TAGS: ['div', 'p', 'br', 'span', 'b', 'strong', 'i', 'em', 'u', 's', 'strike', 'font'], ALLOWED_ATTR: ['class', 'style', 'color', 'face', 'size', 'contenteditable'] }) : esc((h || '').replace(/<[^>]+>/g, ' '));
const cache = { get(k, d) { try { return JSON.parse(localStorage.getItem('mp-' + k)) ?? d; } catch (_) { return d; } }, set(k, v) { try { localStorage.setItem('mp-' + k, JSON.stringify(v)); } catch (_) { } } };
const I = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const IC = {
  back: I('M15 5l-7 7 7 7'), next: I('M9 5l7 7-7 7'), plus: I('M12 5v14M5 12h14'), gear: I('M4 7h9M17 7h3M4 17h3M11 17h9M13 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0M7 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0'),
  undo: I('M8 5 4 9l4 4M4 9h10a6 6 0 0 1 0 12h-3'), redo: I('m16 5 4 4-4 4M20 9H10a6 6 0 0 0 0 12h3'), trash: I('M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5'), cal: I('M5 6h14v14H5zM5 10h14M9 3v4M15 3v4'),
  paper: I('M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5'), x: I('M6 6l12 12M18 6 6 18'), edit: I('m4 20 1-5L16 4l4 4L9 19z'), copy: I('M8 8h12v12H8zM16 8V4H4v12h4'), turn: I('M5 19 19 5M19 5h-6M19 5v6M5 19h6M5 19v-6'), book: I('M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14'),
  mic: I('M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4M9 21h6'), play: I('M8 5v14l11-7z'), pause: I('M8 5v14M16 5v14'), down: I('M12 4v11M7 11l5 5 5-5M5 20h14'),
  box: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="5" fill="none" stroke="currentColor" stroke-width="2"/></svg>', boxed: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="5" fill="currentColor" stroke="currentColor" stroke-width="2"/><path d="m8 12 3 3 5-6" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};
$('#gear').innerHTML = IC.gear;

/* ---------- 設定 ---------- */
/* 每組：底色、主色、強調色、輔色（輔色一律是中性色，畫面只有一個主角色） */
const THEMES = { 霧藍: ['#f6f4ee', '#c5d0d6', '#4b6a7d', '#e7e1d5'], 燕麥: ['#f8f5ee', '#e3d8c6', '#7a674d', '#dfe2df'], 鼠尾草: ['#f4f5ef', '#c3ccba', '#566a4f', '#e8e2d5'], 乾燥玫瑰: ['#f8f4f1', '#dcbfb9', '#8d5a55', '#e8e2da'], 灰紫: ['#f5f3f4', '#cbc5d0', '#6b6179', '#e7e1da'], 陶土: ['#f8f4ee', '#dcc0a8', '#87593d', '#e4e2d9'], 石墨: ['#f3f2ef', '#c6c6c2', '#4e5257', '#e4dfd6'],
  /* 淺色系：第五個是「選取中」的顏色，比主色深一點才看得出來 */
  奶油白: ['#fffefc', '#faf8f4', '#7a6a55', '#eee9df', '#e6ddcf'], 晴空藍: ['#fbfaf7', '#d8e8f5', '#446f94', '#efeae0', '#bdd6ea'], 櫻花粉: ['#fdfbf9', '#fdeaea', '#96595f', '#f0ebe3', '#f3cfd0'], 雲朵灰: ['#f7f7f5', '#cccccc', '#555a60', '#e9e6df', '#bdbdbd'], 香草黃: ['#fcfaf4', '#f1ead2', '#77673a', '#e9ebe6', '#e0d3a6'], 丁香紫: ['#fbfafb', '#e6e0f0', '#6d5f8c', '#eeeae2', '#d0c5e2'], 冰川藍: ['#fbfbfa', '#e4eef7', '#4b708f', '#efebe2', '#c6daeb'] };
const OLDT = { 玫瑰奶油: '霧藍', 霧灰藍: '霧藍', 奶粉色: '乾燥玫瑰', 薰衣草: '灰紫', 薄荷霧: '鼠尾草', 杏桃奶: '陶土', 奶茶: '燕麥' };
const FONTS = [['Cubic 11', '像素體', '復古電玩'], ['Huninn', '粉圓體', '圓圓可愛'], ['Iansui', '芫荽', '鉛筆手寫'], ['LXGW WenKai TC', '霞鶩文楷', '溫柔手寫'], ['Chiron GoRound TC', '昭源環方', '柔軟圓體'], ['WDXL Lubrifont TC', '滑油字', '復古招牌'], ['Chocolate Classical Sans', '朱古力黑', '古典黑體'], ['Cactus Classical Serif', '仙人掌明體', '文青明體'], ['Bpmf Huninn', '注音粉圓', '自動加注音'], ['Bpmf Iansui', '注音芫荽', '手寫加注音'], ['Hachi Maru Pop', '日系少女圓', '日文字體'], ['Yomogi', '日系艾草', '日文手寫'], ['Yusei Magic', '日系麥克筆', '日文字體'], ['Zen Maru Gothic', '日系禪丸', '日文圓體'], ['Klee One', '日系鉛筆楷', '日文手寫']];
const PENS = ['#1f2a37', '#2d6a9e', '#7695af', '#b5cfe6', '#72243e', '#cc8f89', '#eacbc8', '#cbaa62', '#a795cc', '#7fb5a0', '#e7a977', '#9a7b66'];
const TONES = [['#ffffff', '白'], ['#faf8f4', '奶油'], ['#eef4fa', '淺霧藍'], ['#d6e6f7', '霧藍'], ['#f8ebe9', '淡玫瑰'], ['#eacbc8', '玫瑰粉'], ['#eee8f7', '淡紫'], ['#e4f1eb', '薄荷'], ['#fdeddf', '杏桃'], ['#eadfce', '牛皮']];
const PATS = [['blank', '空白'], ['line', '橫線'], ['grid', '方格'], ['dot', '點點'], ['cornell', '康乃爾'], ['gingham', '格紋布'], ['stripe', '直條紋'], ['heart', '小愛心'], ['cloud', '小雲朵'], ['flower', '小花']];
const GRAINS = [['none', '平滑'], ['fine', '細紙紋'], ['water', '水彩紙'], ['linen', '亞麻布紋'], ['washi', '和紙纖維']];
const EVC = ['#d6e6f7', '#eacbc8', '#e0d8ec', '#d3e8dc', '#f6dcc6', '#f0e2bd', '#faf8f4', '#d8e8f5', '#fdeaea', '#cccccc', '#f1ead2', '#e6e0f0', '#e4eef7'], EVN = ['霧藍', '玫瑰粉', '淡紫', '薄荷', '杏桃', '奶黃', '奶油白', '晴空藍', '櫻花粉', '雲朵灰', '香草黃', '丁香紫', '冰川藍'];
let set = { id: 'settings', t: 's', theme: '霧藍', custom: [], tv: 2, u: 0 };
const dev = cache.get('dev', { finger: true });
const appName = () => (set.name || '').trim() || '我的手帳';
const ICO = [['bunny', '#efb9b4'], ['cat', '#d9a48f'], ['heart', '#cf7f80'], ['star', '#e5c06a'], ['flower', '#dfa5a0'], ['berry', '#d98088'], ['coffee', '#c9a58c'], ['cake', '#e0aaa5'], ['moon', '#e5c06a'], ['class', '#8fb58f'], ['paw', '#c9a58c'], ['gift', '#cf7f80'], ['home', '#cbaa62'], ['coin', '#cbaa62']];
const icoOf = () => ICO.find(x => x[0] === set.icon) || ICO[0];
/* 白兔：問候區（hi）與空白頁（empty），像素、手繪各一張 */
const HARE = k => `<img src="${k}-${look() === 'sketch' ? 'sketch.webp' : 'pixel.png'}" alt="">`;
/* 翻書封面的主圖：像素、手繪各一張 */
const CVP = () => look() === 'sketch' ? 'cover-sketch.webp' : 'cover-pixel.png';
/* 名稱：標題列只放文字；瀏覽器分頁與主畫面圖示用固定的 icon-flower 圖檔 */
function brand() {
  const v = appName(), L = $('.logo'); if (!L) return; L.innerHTML = '<span class="lgt"></span>'; $('.lgt', L).textContent = v;
  if (window.claude) return; document.title = v; const mt = $('meta[name="apple-mobile-web-app-title"]'); if (mt) mt.content = v;
}
const look = () => set.look === 'sketch' ? 'sketch' : 'pixel';
function theme() {
  if (!set.tv) set.tv = 2; if (OLDT[set.theme]) set.theme = OLDT[set.theme];
  brand();
  for (const k of ['pixel', 'sketch']) { document.getElementById('lk-' + k).media = look() === k ? 'all' : 'not all'; document.querySelector(`[data-act=look][data-k=${k}]`).setAttribute('aria-pressed', look() === k); } if (look() === 'sketch') font('Iansui');
  let t = THEMES[set.theme]; const r = document.documentElement.style;
  if (!t) { const c = hex(set.theme, '#c6d4e1'); t = [`color-mix(in srgb,${c} 8%,#faf8f3)`, `color-mix(in srgb,${c} 62%,white)`, `color-mix(in srgb,${c} 48%,#34383f)`, '#e7e1d5']; }
  r.setProperty('--bg', t[0]); r.setProperty('--pair', t[1]); r.setProperty('--acc', t[2]); r.setProperty('--btn', t[3]); r.setProperty('--sel', t[4] || t[1]); const tc = $('meta[name="theme-color"]'); if (tc) tc.content = THEMES[set.theme] ? t[1] : hex(set.theme, '#c5d0d6');
}
const loaded = new Set(['Huninn', 'Cubic 11']);
function font(f) { if (!FONTS.some(x => x[0] === f)) return "Huninn"; if (!loaded.has(f)) { loaded.add(f); const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=' + f.replace(/ /g, '+') + '&display=swap'; document.head.append(l); } return f; }
const fam = f => `'${font(f)}',Huninn,'PingFang TC','Noto Sans TC',sans-serif`;
(function grains() {
  const mk = (id, n, f) => { const c = document.createElement('canvas'); c.width = c.height = n; f(c.getContext('2d'), n); document.documentElement.style.setProperty('--g-' + id, `url(${c.toDataURL()})`); };
  const R = Math.random, spk = (g, n, k, a) => { for (let i = 0; i < k; i++) { g.fillStyle = `rgba(${R() < .5 ? '90,80,70' : '120,130,145'},${R() * a})`; g.fillRect(R() * n, R() * n, 1 + R(), 1 + R()); } };
  mk('fine', 160, (g, n) => spk(g, n, 5200, .11));
  mk('water', 220, (g, n) => { spk(g, n, 3500, .08); for (let i = 0; i < 1000; i++) { const x = R() * n, y = R() * n, r = 2 + R() * 3; g.strokeStyle = `rgba(100,105,120,${.03 + R() * .08})`; g.beginPath(); g.arc(x, y, r, .3, 2.300); g.stroke(); } });
  mk('linen', 120, (g, n) => { for (let i = 0; i < n; i += 3) { g.fillStyle = `rgba(100,100,115,${.03 + R() * .08})`; g.fillRect(0, i, n, 1); g.fillStyle = `rgba(100,100,115,${.03 + R() * .08})`; g.fillRect(i, 0, 1, n); } });
  mk('washi', 260, (g, n) => { spk(g, n, 2600, .07); for (let i = 0; i < 70; i++) { const x = R() * n, y = R() * n; g.strokeStyle = `rgba(125,105,85,${.07 + R() * .13})`; g.lineWidth = .6 + R(); g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + R() * 30 - 15, y + R() * 30 - 15, x + R() * 40 - 20, y + R() * 40 - 20, x + R() * 56 - 28, y + R() * 56 - 28); g.stroke(); } });
})();

/* ---------- 小工具 ---------- */
let tt; const toast = (m, act, fn) => { const t = $('#toast'); t.textContent = m; if (act) { const b = document.createElement('button'); b.textContent = act; b.onclick = () => { t.className = ''; fn(); }; t.append(b); } t.className = 'on'; clearTimeout(tt); tt = setTimeout(() => t.className = '', act ? 6500 : 3000); };
const SY = window.claude ? { wait: '連線中…', saving: '儲存中…', ok: '已同步', offline: '離線，先存在此裝置', local: '只存在此裝置', full: '雲端空間已滿' } : { wait: '', local: '存在這台裝置', offline: '存在這台裝置', saving: '', ok: '', full: '' };
Store.onState = s => { $('#sync').textContent = SY[s] || ''; const e = $('#edsync'); if (e) e.textContent = SY[s] || ''; };
let DL = null, AI = null;
if (window.claude && claude.use) {
  claude.use('downloads').then(d => DL = d).catch(() => { });
  claude.use('sample').then(async s => { if (s && (await s.limits()).images) { AI = s; if (V.v === 'ed' && ed.mode === 'draw') tools(); } }).catch(() => { });
}
async function save(name, data) { if (!window.claude) { const a = document.createElement('a'), u = URL.createObjectURL(data instanceof Blob ? data : new Blob([data], { type: /ics$/.test(name) ? 'text/calendar' : 'application/json' })); a.href = u; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); return; } if (!DL) return toast('目前的檢視方式不能下載檔案'); try { await DL.save({ filename: name, data }); } catch (e) { if (e.code !== 'declined') toast('下載沒有成功，請再試一次'); } }

/* ---------- 行程 ---------- */
const evs = () => Store.list('e'), tds = () => Store.list('d'), nts = () => Store.list('n');
function hits(e, d) {
  if (d < e.date) return false; if (!e.rep) return d === e.date; const a = toDate(e.date), b = toDate(d), n = Math.round((b - a) / 864e5);
  return e.rep === 'w' ? n % 7 === 0 : e.rep === '2w' ? n % 14 === 0 : e.rep === 'm' ? a.getDate() === b.getDate() : e.rep === 'y' ? a.getDate() === b.getDate() && a.getMonth() === b.getMonth() : false;
}
const byTime = (a, b) => (a.start || '').localeCompare(b.start || '');
const dayEv = d => evs().filter(e => hits(e, d)).sort(byTime);
function upcoming(n, days = 60) { const o = [], t = nowT(); for (let i = 0; i < days && o.length < n; i++) { const d = iso(add(new Date(), i)); for (const e of dayEv(d)) if ((i || !e.end || e.end > t) && o.length < n) o.push([d, e]); } return o; }
const clash = (d, s, e, skip) => s ? dayEv(d).find(x => x.id !== skip && x.start && x.start < e && x.end > s) : null;
/* 行程小圖：沒有指定時依名稱自動判斷 */
const EIC = [['meet', '部門會議', '#7ba3cc', /會議|開會|部門|週會|例會|晨會|月會|討論|面試|簽約|拜訪|客戶|簡報/], ['meal', '聚餐', '#cf7f80', /聚餐|吃飯|早餐|午餐|晚餐|宵夜|火鍋|燒肉|餐廳|下午茶|聚會|尾牙|春酒|喝酒|咖啡/], ['class', '上課', '#8fb58f', /上課|課程|[^日]課|教育訓練|講座|補習|考試|讀書|研習/], ['cake', '生日', '#e0aaa5', /生日|慶生|週年|紀念日/], ['doc', '看診', '#cf7f80', /看診|回診|牙醫|醫院|診所|健檢|掛號|打針|複診/], ['trip', '旅行出差', '#cbaa62', /旅行|旅遊|出差|飛機|高鐵|機場|出國|露營|住宿/], ['sport', '運動', '#a795cc', /運動|健身|瑜珈|跑步|游泳|球|登山|爬山/], ['due', '截止', '#cc8f89', /截止|繳交|繳費|到期|交件|期限/]];
/* 自訂的行程種類與記帳分類，存在設定裡；刪除後舊資料仍認得 */
const ov = (k, id) => (set.cats || []).find(c => c.bi && c.k === k && c.id === id), icArt = i => Art.sticker(look() === 'sketch' ? 'dd-' + ({ clover: 'leaf' }[i] || i) : 'px-' + ({ clover: 'gem' }[i] || i));
const own = (k, all) => (set.cats || []).filter(c => !c.bi && c.k === k && (all || !c.del)).map(c => [c.id, c.name, hex(c.c), c.ic]);
const eAll = all => [...EIC.map(x => { const o = ov('e', x[0]); return o ? (o.del && !all ? null : [x[0], o.name, hex(o.c), x[3], o.ic]) : x; }).filter(Boolean), ...own('e', all).map(c => [c[0], c[1], c[2], null, c[3]])];
const eKey = (t, ic) => { if (ic) return ic === 'none' ? '' : eAll(1).some(x => x[0] === ic) ? ic : ''; const mine = own('e').find(c => (t || '').includes(c[1])); if (mine) return mine[0]; const f = ['cake', 'meal', 'class', 'doc', 'trip', 'sport', 'due', 'meet'].find(k => { const o = ov('e', k); return !(o && o.del) && (EIC.find(x => x[0] === k)[3].test(t || '') || (o && (t || '').includes(o.name))); }); return f || ''; };
const eArt = k => { const x = k && eAll(1).find(x => x[0] === k); return x ? `<span class="eic" style="color:${x[2]}">${Art.sticker((look() === 'sketch' ? 'dd-' : 'px-') + (x[4] || k))}</span>` : ''; };
const eIcon = e => eArt(eKey(e.title, e.ic));
const when = e => e.start ? `${esc(e.start)}–${esc(e.end)}` : '整天';
const isMt = e => { if (eKey(e.title, e.ic) === 'meet') return true; const n = e.nid && Store.get(e.nid); return !!(n && n.kind === 'm' && /會|議|討論|拜訪|面試/.test(e.title)); };
const evNote = (e, d) => nts().find(n => n.eid === e.id && n.date === d);
const evRow = (d, e) => { const mt = isMt(e), n = evNote(e, d), rec = mt || n; return `<div class="ev"><button class="evm" data-act="${rec ? 'evnote' : 'ev'}" data-id="${esc(e.id)}" data-d="${esc(d)}"><span class="d" style="--ec:${hex(e.color)}"><b>${toDate(d).getDate()}</b>${toDate(d).getMonth() + 1}月 ${wd(d)}</span><span class="et">${eIcon(e)}<span><strong>${esc(e.title)}</strong><small>${when(e)}${e.place ? '・' + esc(e.place) : ''}</small>${rec ? `<em class="${n ? 'has' : ''}">${n ? '看紀錄' : '點這裡記錄'}</em>` : ''}</span></span></button>${rec ? `<button class="ic" data-act="ev" data-id="${esc(e.id)}" data-d="${esc(d)}" aria-label="修改行程：${esc(e.title)}">${IC.edit}</button>` : ''}</div>`; };
function openEvNote(e, d) {
  let n = evNote(e, d); if (!$('#dlg').hidden) close(); if (V.v !== 'ed') V.from = V.v;
  if (!n) { n = newNote('m', d); Object.assign(n, { title: e.title, time: e.start || '', end: e.end || '', place: e.place || '', eid: e.id, fresh: 1 }); Store.put(n); } open(n.id);
}
/* 從行程開了記錄卻什麼都沒寫，離開時自動收掉 */
function dropEmpty(n) { const e = n.fresh && Store.get(n.eid); if (!n.fresh || n.del) return; if (textRaw(n).trim() || n.people || n.pages.length > 1 || n.pages.some(p => p.has || (p.st || []).length) || recsOf(n.id).length || (e && (n.title !== e.title || n.place !== (e.place || '')))) { delete n.fresh; Store.put(n); } else Store.del(n); }
const tdRow = t => `<div class="td ${t.done ? 'done' : ''}"><button class="ck" data-act="tick" data-id="${esc(t.id)}" aria-label="${t.done ? '標為未完成' : '完成'}：${esc(t.text)}">${t.done ? IC.boxed : IC.box}</button><span>${esc(t.text)}${t.due ? `<small>${t.due < today() && !t.done ? '已過期 ' : ''}${md(t.due)}（${wd(t.due)}）</small>` : ''}</span><button class="ic" data-act="deltd" data-id="${esc(t.id)}" aria-label="刪除：${esc(t.text)}">${IC.x}</button></div>`;
const tdForm = (nid = '', due = '') => `<form class="addtd" data-form="todo" data-nid="${esc(nid)}" data-due="${esc(due)}"><input id="newtodo" aria-label="新增待辦" placeholder="新增待辦" autocomplete="off"><button class="btn p3" aria-label="加入待辦">${IC.plus}</button></form>`;
const sortTd = l => l.sort((a, b) => (a.done ? 1 : 0) - (b.done ? 1 : 0) || (a.due || '9').localeCompare(b.due || '9') || a.u - b.u);
function bookIt(e, n) { const x = { id: uid('e'), t: 'e', title: e.title, date: e.date, start: e.start, end: e.end, place: e.place || '', memo: e.memo || '', color: e.color || EVC[1], rep: '', nid: n ? n.id : '' }; Store.put(x); return x; }
let form = null;
function evDlg(e0, isNew, over, day) {
  const e = { ...e0, ...over }; form = { e: e0, isNew, day: day || e0.date };
  dlg(`<form class="box" data-form="ev"><h2>${isNew ? '新增行程' : '編輯行程'}</h2>
  <label>名稱<input id="f-title" value="${esc(e.title)}" placeholder="例如：產品週會" required></label>
  <div class="eics" role="group" aria-label="小圖"></div>
  <div class="two"><label>日期<input id="f-date" type="date" value="${esc(e.date)}" required></label><label>重複<select id="f-rep">${[['', '不重複'], ['w', '每週'], ['2w', '每兩週'], ['m', '每月'], ['y', '每年']].map(([k, t]) => `<option value="${k}" ${k === e.rep ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
  <label>開始（空白為整天）<input id="f-start" type="time" value="${esc(e.start)}"></label><label>結束<input id="f-end" type="time" value="${esc(e.end)}"></label></div>
  <label>地點<input id="f-place" value="${esc(e.place)}"></label><label>備註<textarea id="f-memo" rows="2">${esc(e.memo)}</textarea></label>
  <div class="row evr" role="group" aria-label="顏色">${EVC.map((c, i) => `<button type="button" class="sw" data-act="evc" data-c="${c}" aria-pressed="${c === (e.color || EVC[0])}" aria-label="${EVN[i]}" title="${EVN[i]}" style="--c:${c}"><i></i></button>`).join('')}</div>
  <p id="f-hit" class="hit" role="status"></p>
  <div class="acts"><button class="btn">${isNew ? '排入行事曆' : '儲存'}</button><button type="button" class="btn p3" data-act="close">取消</button>${isNew ? '' : `<button type="button" class="btn warn" data-act="delev">刪除</button>`}</div>
  ${isNew ? '' : `<div class="acts"><button type="button" class="btn p2" data-act="evn2">${evNote(e0, form.day) ? '看' : '寫'} ${md(form.day)} 的記錄</button>${e.nid && Store.get(e.nid) ? `<button type="button" class="btn p3" data-act="open" data-id="${esc(e.nid)}">看來源筆記</button>` : ''}<button type="button" class="btn p3" data-act="ics1">匯出到 Apple 行事曆</button></div>`}</form>`);
  form.color = e.color || EVC[0]; form.ic = e.ic || ''; eics(); hitChk();
}
function eics() { const b = $('.eics'); if (!b) return; const a = eKey($('#f-title').value, ''), c = form.ic; b.innerHTML = eAll().map(([k, l]) => `<button type="button" data-act="eic" data-k="${k}" aria-pressed="${c === k || (!c && a === k)}">${eArt(k)}${l}</button>`).join('') + `<button type="button" data-act="eic" data-k="none" aria-pressed="${c === 'none' || (!c && !a)}"><span class="eic"></span>不放圖</button><button type="button" class="addc" data-act="catnew" data-k="e"><span class="eic">${IC.plus}</span>自訂</button>`; }
function readEv() { const v = i => $('#f-' + i).value.trim(); let s = v('start'), n = s ? v('end') : ''; if (s && (!n || n <= s)) n = plus(s, 60); return { title: v('title'), date: v('date'), rep: v('rep'), start: s, end: n, place: v('place'), memo: v('memo'), color: form.color, ic: form.ic }; }
function hitChk() { const h = $('#f-hit'); if (!h) return; const f = readEv(), c = f.date && clash(f.date, f.start, f.end, form.e.id); h.textContent = c ? `這個時段已經有「${c.title}」（${c.start}–${c.end}）` : ''; }
function ics(list) {
  const q = s => String(s || '').replace(/([\\;,])/g, '\\$1').replace(/\r?\n/g, '\\n'), D = s => s.replace(/-/g, ''), st = new Date().toISOString().replace(/[-:]|\.\d+/g, '');
  const F = { w: 'FREQ=WEEKLY', '2w': 'FREQ=WEEKLY;INTERVAL=2', m: 'FREQ=MONTHLY', y: 'FREQ=YEARLY' };
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Planner//ZH', ...list.flatMap(e => ['BEGIN:VEVENT', 'UID:' + e.id + '@misty-planner', 'DTSTAMP:' + st, ...(e.start ? [`DTSTART:${D(e.date)}T${e.start.replace(':', '')}00`, `DTEND:${D(e.date)}T${e.end.replace(':', '')}00`] : [`DTSTART;VALUE=DATE:${D(e.date)}`, `DTEND;VALUE=DATE:${D(iso(add(toDate(e.date), 1)))}`]), ...(F[e.rep] ? ['RRULE:' + F[e.rep]] : []), 'SUMMARY:' + q(e.title), ...(e.place ? ['LOCATION:' + q(e.place)] : []), ...(e.memo ? ['DESCRIPTION:' + q(e.memo)] : []), 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + q(e.title), 'TRIGGER:-PT15M', 'END:VALARM', 'END:VEVENT']), 'END:VCALENDAR', ''].join('\r\n');
}

/* ---------- 照片：縮小後先存在裝置，再上傳成這個手帳的檔案 ---------- */
let AS = null; const phU = new Map(), pid = v => String(v || '').replace(/[^\w-]/g, '');
if (window.claude && claude.use) claude.use('assets').then(a => { AS = a; if (a) setTimeout(phSync, 6000); }).catch(() => { });
async function phUrl(id, as) {
  id = pid(id); if (phU.has(id)) return phU.get(id); const k = await Store.kv.get('ph-' + id); let u = '';
  if (k && k.a) u = URL.createObjectURL(new Blob([k.a], { type: 'image/jpeg' })); else if (as && window.claude) u = '/_blob/' + pid(as); if (u) { phU.set(id, u); if (phU.size > 40) for (const [k, v] of phU) { if (phU.size <= 30) break; if (document.querySelector(`img[data-ph="${k}"]`)) continue; phU.delete(k); if (v.startsWith('blob:')) URL.revokeObjectURL(v); } } return u;
}
const hydrate = root => $$('img[data-ph]', root).forEach(async i => { const u = await phUrl(i.dataset.ph, i.dataset.as); if (u) { if (i.getAttribute('src') !== u) i.src = u; } else i.alt = '照片還沒同步到這台裝置'; });
const phImg = s => `<img data-ph="${pid(s.id)}" data-as="${pid(s.as)}" alt="${esc(s.txt || '照片')}" draggable="false">`;
async function phShrink(f) {
  const u = URL.createObjectURL(f); try {
    const i = new Image(); i.src = u; await i.decode(); const k = Math.min(1, 1400 / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement('canvas'); c.width = Math.round(i.naturalWidth * k); c.height = Math.round(i.naturalHeight * k); const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(i, 0, 0, c.width, c.height);
    const b = await new Promise(r => c.toBlob(r, 'image/jpeg', .82)); return { a: await b.arrayBuffer(), ar: c.width / c.height };
  } finally { URL.revokeObjectURL(u); }
}
async function phUp(id, a) { if (!AS) return ''; try { const x = await AS.upload(new Blob([a], { type: 'image/jpeg' })); await Store.kv.set('ph-' + id, { a, as: x.id }); return x.id; } catch (e) { if (e && e.code === 'quota_or_state') toast('照片空間滿了，這張只存在這台裝置'); return ''; } }
const phAll = () => nts().flatMap(n => n.pages.flatMap(p => (p.st || []).filter(s => s.k === 'p').map(s => [n, s])));
async function phSync() { for (const [n, s] of phAll()) if (!s.as) { const k = await Store.kv.get('ph-' + pid(s.id)); if (!k || !k.a) continue; const as = k.as || await phUp(pid(s.id), k.a); if (!as) return; const m = Store.get(n.id); if (!m) continue; m.pages.forEach(p => (p.st || []).forEach(x => { if (x.k === 'p' && x.id === s.id) x.as = as; })); Store.put(m); } }
async function phAdd(files) {
  const n = ed.n, p = P(); let i = 0; toast('正在放入照片…');
  for (const f of [...files].slice(0, 8)) {
    let o; try { o = await phShrink(f); } catch (_) { toast('有一張照片打不開，請換成 JPG 或 PNG'); continue; }
    const id = uid('g'); await Store.kv.set('ph-' + id, { a: o.a }); if (V.v !== 'ed' || ed.n !== n || P() !== p) { ; } else mark();
    const s = { k: 'p', id, as: '', ar: +o.ar.toFixed(3), f: 'pola', txt: '', x: 230 + (i % 3) * 130, y: 560 + (i % 2) * 130 + Math.floor(i / 3) * 60, w: o.ar > 1.2 ? 300 : 230, r: [-4, 3, -2, 5][i % 4], c: '#eacbc8' }; (p.st = p.st || []).push(s); i++; Store.put(n);
    phUp(id, o.a).then(as => { if (!as) return; const m = Store.get(n.id); if (!m) return; m.pages.forEach(q => (q.st || []).forEach(x => { if (x.k === 'p' && x.id === id) x.as = as; })); Store.put(m); });
  }
  if (!i || V.v !== 'ed' || ed.n !== n) return; A.mode({ k: 'stamp' }); ed.tray = ''; ed.sel = P().st.length - 1; lay($('.lay', ed.sh), P(), ed.sel); tools(); const e = $('.sk.sel', ed.sh); if (e) e.scrollIntoView({ block: 'center' }); toast('拖曳可以移動，拉右下角可以縮放和旋轉');
}
const phBtn = `<label class="tb phb">${I('M4 7h4l2-3h4l2 3h4v13H4zM8.500 13a3.500 3.500 0 1 0 7 0 3.500 3.500 0 1 0-7 0')}照片<input type="file" id="phin" accept="image/*" multiple aria-label="貼照片"></label>`;

/* ---------- 記帳 ---------- */
const CAT = { out: [['meal', '餐飲', '#cf7f80'], ['bus', '交通', '#7ba3cc'], ['bag', '購物', '#e0aaa5'], ['home', '居家', '#cbaa62'], ['play', '娛樂', '#a795cc'], ['bill', '帳單', '#7695af'], ['doc', '醫療', '#d98a7a'], ['class', '學習', '#8fb58f'], ['trip', '旅行', '#d0a565'], ['star', '其他', '#c9b27a']], in: [['coin', '薪水', '#cbaa62'], ['heart', '紅包禮金', '#cf7f80'], ['clover', '其他收入', '#8fb58f']] };
const PAY = ['現金', '信用卡', '行動支付', '轉帳'], GUESS = [['meal', /早餐|午餐|晚餐|點心|宵夜|餐|飯|麵|茶|咖啡|飲料|水果|蛋糕|吃|火鍋/], ['bus', /捷運|公車|高鐵|火車|計程車|加油|停車|車票|機票|悠遊卡/], ['bill', /房租|訂閱|會員|月費|水費|電費|瓦斯|電話費|網路費|保險|繳/], ['doc', /看診|掛號|藥|診所|醫/], ['play', /電影|遊戲|門票|唱歌|展/], ['class', /書|課|學費|文具/], ['home', /衛生紙|洗|家具|日用品/], ['bag', /衣|鞋|包|買/]];
const cats = (k, all) => { const K = CAT[k] ? k : 'out', b = CAT[K].map(x => { const o = ov(K, x[0]); return o ? (o.del && !all ? null : [x[0], o.name, hex(o.c)]) : x; }).filter(Boolean); return [...b.slice(0, -1), ...own(K, all), b[b.length - 1]]; };
const mns = () => Store.list('m'), cOf = m => { const l = cats(m.k, 1); return l.find(c => c[0] === m.cat) || l[l.length - 1]; };
const cArt = c => { const o = (set.cats || []).find(x => x.id === c && x.k !== 'e'); return icArt(o ? o.ic : c); }, $$$ = n => (n < 0 ? '-' : '') + '$' + Math.abs(Math.round(n * 100) / 100).toLocaleString('en-US');
const sumOf = (l, k) => l.reduce((a, m) => a + (m.k === k ? +m.amt : 0), 0);
const mRow = m => { const c = cOf(m); return `<button class="mr" data-act="medit" data-id="${esc(m.id)}"><span class="mi" style="color:${c[2]}">${cArt(c[0])}</span><span class="mt2"><strong>${esc(m.note || c[1])}</strong><small>${esc(c[1])}${m.fid ? '・固定' : ''}${m.pay ? '・' + esc(m.pay) : ''}</small></span><b class="${m.k === 'in' ? 'in' : ''}">${m.k === 'in' ? '+' : ''}${$$$(+m.amt)}</b></button>`; };
let mf = null;
function money() {
  V.mm = V.mm || today().slice(0, 7); const [y, mo] = V.mm.split('-').map(Number), l = mns().filter(m => m.d.startsWith(V.mm)), o = sumOf(l, 'out'), i = sumOf(l, 'in'), bg = +set.budget || 0, left = bg - o, N = 20, on = bg ? Math.max(0, Math.min(N, Math.ceil(left / bg * N))) : 0;
  const by = cats('out', 1).map(c => [c, l.filter(m => m.k === 'out' && cOf(m)[0] === c[0]).reduce((a, m) => a + +m.amt, 0)]).filter(x => x[1]).sort((a, b) => b[1] - a[1]), days = [...new Set(l.map(m => m.d))].sort().reverse();
  const T = new Date(), dim = new Date(y, mo, 0).getDate(), rest = V.mm === today().slice(0, 7) ? dim - T.getDate() + 1 : 0;
  $('#main').innerHTML = `<div class="mny"><section class="card mh"><div class="calbar"><h1>${y}年${mo}月</h1><button class="ic" data-act="mshift" data-k="-1" aria-label="上個月">${IC.back}</button><button class="ic" data-act="mshift" data-k="1" aria-label="下個月">${IC.next}</button><button class="btn" data-act="madd">${IC.plus}記一筆</button></div>
  <div class="tot"><div><small>支出</small><strong>${$$$(o)}</strong></div><div><small>收入</small><b>${$$$(i)}</b></div><div><small>結餘</small><b>${$$$(i - o)}</b></div></div>
  <button class="bgt" data-act="mbud">${bg ? `<span>本月預算 ${$$$(bg)}</span><span class="${left < 0 ? 'hit' : ''}">${left < 0 ? '超出 ' + $$$(-left) : `還剩 ${$$$(left)}${rest ? `，每天約 ${$$$(Math.floor(left / rest))}` : ''}`}</span><span class="gau ${on <= 5 ? 'low' : ''}">${Array.from({ length: N }, (_, j) => `<i class="${j < on ? 'on' : ''}"></i>`).join('')}</span>` : '<span>設定每月預算</span><span>可以看到還剩多少</span>'}</button></section>
  <section class="card"><h2>固定收支<button class="btn p3" data-act="fadd">${IC.plus}新增</button></h2>${fixCard()}</section>
  <section class="card"><h2>花在哪裡</h2>${by.map(([c, n]) => `<div class="cb"><span class="mi" style="color:${c[2]}">${cArt(c[0])}</span><div><p><span>${esc(c[1])}</span><span>${$$$(n)}・${Math.round(n / o * 100)}%</span></p><i style="width:${Math.max(2, n / by[0][1] * 100)}%;background:${c[2]}"></i></div></div>`).join('') || '<p class="none">這個月還沒有支出。</p>'}</section>
  <section class="card"><h2>明細${l.length ? '<button class="btn p3" data-act="mcsv">匯出</button>' : ''}</h2>${days.map(d => { const x = l.filter(m => m.d === d).sort((a, b) => b.at - a.at); return `<div class="md"><span>${md(d)}（${wd(d)}）</span><span>${$$$(sumOf(x, 'out'))}</span></div>${x.map(mRow).join('')}`; }).join('') || '<p class="none">按「記一筆」開始。在日常筆記寫「午餐 牛肉麵 150元」，也會幫你抓出來。</p>'}</section></div>`;
}
function fixCard() {
  const l = fxs().sort((a, b) => nextDue(a).localeCompare(nextDue(b))); if (!l.length) return '<p class="none">房租、訂閱、薪水這類每月固定的，設定一次就會自動記。</p>';
  const T = today(), end = T.slice(0, 8) + '31', left = l.filter(f => f.k === 'out' && nextDue(f) && nextDue(f) <= end).reduce((a, f) => a + +f.amt, 0);
  return (left ? `<p class="none" style="padding:0 0 4px">這個月還會扣 ${$$$(left)}</p>` : '') + l.map(f => { const c = cOf(f), n = nextDue(f); return `<button class="mr" data-act="fedit" data-id="${esc(f.id)}"><span class="mi" style="color:${c[2]}">${cArt(c[0])}</span><span class="mt2"><strong>${esc(f.note || c[1])}</strong><small>${f.rep === 'y' ? `每年 ${md(f.d)}` : `每月 ${toDate(f.d).getDate()} 日`}${n ? `・下次 ${md(n)}` : ''}</small></span><b class="${f.k === 'in' ? 'in' : ''}">${f.k === 'in' ? '+' : ''}${$$$(+f.amt)}</b></button>`; }).join('');
}
function mDlg(m0, isNew, over) {
  const m = { ...m0, ...over }; mf = { m: m0, isNew, fx: m0.t === 'f', rep: m.rep || '', k: m.k || 'out', cat: m.cat || 'meal', pay: m.pay ?? cache.get('pay', '現金') };
  dlg(`<form class="box mbx" data-form="money"><h2>${mf.fx ? (isNew ? '新增固定收支' : '修改固定收支') : isNew ? '記一筆' : '修改記帳'}</h2><div class="mg"><div><div class="seg" id="mk"></div><input id="m-amt" inputmode="none" autocomplete="off" aria-label="金額" placeholder="0" value="${m.amt ? esc(m.amt) : ''}"><div class="pad">${['7', '8', '9', '4', '5', '6', '1', '2', '3', '00', '0', '⌫'].map(k => `<button type="button" data-act="mpad" data-k="${k}" ${k === '⌫' ? 'aria-label="刪除一位"' : ''}>${k}</button>`).join('')}</div></div>
  <div><div class="cg" id="mc" role="group" aria-label="分類"></div><label>說明<input id="m-note" value="${esc(m.note)}" placeholder="例如：牛肉麵" autocomplete="off"></label><div class="two"><label>${mf.fx ? '從哪天開始' : '日期'}<input id="m-date" type="date" value="${esc(m.d)}" required></label>${mf.fx || isNew ? `<label>重複<select id="m-rep">${[...(mf.fx ? [] : [['', '只記這次']]), ['m', '每月固定'], ['y', '每年固定']].map(([k, l]) => `<option value="${k}" ${mf.rep === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label>` : ''}</div><div class="seg" id="mp" role="group" aria-label="付款方式"></div></div></div>
  ${mf.fx && !isNew ? '<p class="none">修改後從下一次開始套用，已經記下的不會變。</p>' : ''}<p class="hit" id="m-err" role="status"></p><div class="acts"><button class="btn">${mf.fx ? '儲存' : isNew ? '記下來' : '儲存'}</button>${isNew && mf.fx ? '' : isNew ? '<button type="submit" class="btn p2" name="more" value="1">再記一筆</button>' : `<button type="button" class="btn warn" data-act="mdel">${mf.fx ? '停止固定' : '刪除'}</button>`}<button type="button" class="btn p3" data-act="close">取消</button></div></form>`); mUi();
}
function mUi() {
  $('#mk').innerHTML = [['out', '支出'], ['in', '收入']].map(([k, l]) => `<button type="button" data-act="mkind" data-k="${k}" aria-pressed="${mf.k === k}">${l}</button>`).join('');
  $('#mc').innerHTML = cats(mf.k).map(c => `<button type="button" data-act="mcat" data-k="${c[0]}" aria-pressed="${mf.cat === c[0]}"><span style="color:${c[2]}">${cArt(c[0])}</span>${esc(c[1])}</button>`).join('') + `<button type="button" class="addc" data-act="catnew" data-k="${mf.k}"><span>${IC.plus}</span>自訂</button>`;
  $('#mp').innerHTML = mf.k === 'out' ? PAY.map(p => `<button type="button" data-act="mpay" data-k="${p}" aria-pressed="${mf.pay === p}">${p}</button>`).join('') : '';
}
const mNew = o => ({ id: uid('m'), t: 'm', d: today(), k: 'out', cat: 'meal', note: '', amt: 0, at: Date.now(), ...o });
const ICONS = ['meal', 'coffee', 'cake', 'cookie', 'pudding', 'apple', 'melon', 'berry', 'bus', 'moto', 'trip', 'bag', 'shirt', 'lip', 'cut', 'gift', 'home', 'phone', 'bill', 'coin', 'play', 'film', 'sport', 'class', 'meet', 'due', 'doc', 'paw', 'water', 'moon', 'bunny', 'cat', 'flower', 'leaf', 'heart', 'star'], CCOL = ['#cf7f80', '#e0aaa5', '#d0a565', '#cbaa62', '#8fb58f', '#7fb5a0', '#7ba3cc', '#7695af', '#a795cc', '#9a7b66'];
let cf = null;
/* 自訂分類：k 是 out 支出、in 收入、e 行程；back 是存好後要回去的畫面 */
function catDlg(k, cur, back) {
  cf = { k, cur, back, ic: cur ? cur.ic : 'star', c: cur ? hex(cur.c) : CCOL[0] }; const mine = (set.cats || []).filter(c => !c.bi && c.k === k && !c.del && c !== cur), b = cf, S = icArt, BI = (k === 'e' ? EIC : CAT[k]).map(x => { const o = ov(k, x[0]); return o || { id: x[0], k, bi: 1, name: x[1], c: x[2], ic: x[0] }; }), last = k === 'out' ? 'star' : k === 'in' ? 'clover' : '', cel = c => `<button type="button" data-act="catedit" data-id="${esc(c.id)}"><span style="color:${hex(c.c)}">${S(c.ic)}</span>${esc(c.name)}</button>`; cf.BI = BI;
  dlg(`<form class="box" data-form="cat"><h2>${cur ? '修改' : '新增'}${k === 'e' ? '行程種類' : k === 'in' ? '收入分類' : '支出分類'}</h2><div class="cprev"><span id="c-pv"></span><label>名稱<input id="c-name" maxlength="6" value="${esc(cur ? cur.name : '')}" placeholder="${k === 'e' ? '例如：剪頭髮' : k === 'in' ? '例如：兼職' : '例如：寵物'}" autocomplete="off" required></label></div>
  <div class="row" id="c-col" role="group" aria-label="顏色"></div><div class="cg" id="c-ic" role="group" aria-label="小圖"></div><p class="hit" id="c-err" role="status"></p>
  <div class="acts"><button class="btn">儲存</button>${cur && cur.id !== last ? `<button type="button" class="btn warn" data-act="catdel">${cur.bi ? '收起來' : '刪除'}</button>` : ''}<button type="button" class="btn p3" data-act="catback">返回</button></div>
  ${cur ? '' : [['我新增的', mine], ['內建的（點一下可以改名或收起來）', BI.filter(c => !c.del)], ['已收起（點一下放回來）', BI.filter(c => c.del)]].map(([t, l]) => l.length ? `<h3 style="font-size:18px;margin:16px 0 6px">${t}</h3><div class="cg">${l.map(cel).join('')}</div>` : '').join('')}</form>`); cf = b; cUi();
}
function cUi() {
  const S = icArt; $('#c-pv').innerHTML = S(cf.ic); $('#c-pv').style.color = cf.c;
  $('#c-col').innerHTML = [...new Set([...CCOL, cf.c])].map(c => `<button type="button" class="sw" data-act="catc" data-c="${c}" aria-pressed="${cf.c === c}" aria-label="顏色 ${c}" style="--c:${c}"><i></i></button>`).join('') + `<label class="pick"><i>+</i><input type="color" id="c-pick" value="${cf.c}" aria-label="自訂顏色"></label>`;
  $('#c-ic').innerHTML = (ICONS.includes(cf.ic) ? ICONS : [cf.ic, ...ICONS]).map(i => `<button type="button" data-act="cati" data-k="${i}" aria-pressed="${cf.ic === i}" aria-label="${esc((Art.STAMPS['px-' + i] || [i])[0])}"><span style="color:${cf.c}">${S(i)}</span></button>`).join('');
}
/* 先記住填到一半的內容，選好分類再回來 */
function catFrom(k) {
  if (k === 'e') { const { e, isNew, day } = form, o = readEv(); return id => evDlg(e, isNew, { ...o, ...(id ? { ic: id, title: o.title || own('e').find(c => c[0] === id)[1] } : {}) }, day); }
  const { m, isNew, cat, pay } = mf, o = { k, cat, pay, amt: $('#m-amt').value, note: $('#m-note').value, d: $('#m-date').value, rep: $('#m-rep') ? $('#m-rep').value : '' }; return id => { mDlg(m, isNew, { ...o, cat: id || o.cat }); if (id) mf.pick = 1; };
}
const guess = t => { const l = cats('out'), g = (l.find(c => c[0] !== 'star' && t.includes(c[1])) || GUESS.find(g => g[1].test(t)) || ['star'])[0]; return l.some(c => c[0] === g) ? g : 'star'; };
/* 固定收支：到日子自動記一筆。編號固定，兩台裝置同時開也不會重複 */
const fxs = () => Store.list('f');
function dueList(f, to) { const a = toDate(f.d), o = [], st = f.rep === 'y' ? 12 : 1; for (let i = 0; i < 1200; i += st) { const y = a.getFullYear(), m = a.getMonth() + i, x = new Date(y, m, Math.min(a.getDate(), new Date(y, m + 1, 0).getDate())), k = iso(x); if (k > to) break; o.push(k); } return o; }
function nextDue(f) { const T = today(), l = dueList(f, iso(add(new Date(), 400))); return l.find(d => d > T) || ''; }
function runFixed() {
  let n = 0; const T = today();
  for (const f of fxs()) for (const d of dueList(f, T).slice(-24)) { const id = 'm-' + f.id + '-' + d.slice(0, 7).replace('-', ''); if (Store.raw.has(id) || d < (f.from || f.d)) continue; Store.put({ id, t: 'm', d, k: f.k, cat: f.cat, note: f.note, amt: f.amt, pay: f.pay, at: +toDate(d), fid: f.id }, +toDate(d) + 1); n++; }
  return n;
}
let fxDay = ''; function tickFixed() { if (Store.state === 'wait') return; const n = runFixed(); if (n) { if (V.v === 'money' || V.v === 'cal') again(); toast(`已自動記下 ${n} 筆固定收支`); } fxDay = today(); }
setInterval(() => { if (fxDay !== today()) tickFixed(); }, 60000);

/* ---------- 打卡 ---------- */
const hbs = () => Store.list('h').sort((a, b) => a.at - b.at), hOn = (h, d) => !h.days || !h.days.length || h.days.includes(toDate(d).getDay());
const PRE = [['每日記錄', 'heart', '#cf7f80', 'd'], ['喝水', 'water', '#7ba3cc'], ['每天記帳', 'coin', '#cbaa62', 'm'], ['早睡', 'moon', '#d0a565'], ['看書', 'class', '#8fb58f'], ['吃蔬菜', 'leaf', '#7fb5a0']], BONUS = { 3: 10, 7: 30, 14: 50, 30: 100, 60: 150, 100: 300 };
function streak(h, to = today()) { let n = 0, d = toDate(to); if (!h.log[iso(d)]) d = add(d, -1); for (let g = 0; g < 1500; g++, d = add(d, -1)) { const k = iso(d); if (!hOn(h, k)) continue; if (h.log[k]) n++; else break; } return n; }
const hNext = n => { const k = Object.keys(BONUS).map(Number).find(x => x > n); return k ? `再 ${k - n} 天得 ${BONUS[k]} 金幣` : '超級厲害！'; };
function habit() {
  const l = hbs(), T = today(), due = l.filter(h => hOn(h, T)), dn = due.filter(h => h.log[T]).length, mon = add(new Date(), -((new Date().getDay() + 6) % 7)), wk = Array.from({ length: 7 }, (_, i) => iso(add(mon, i)));
  V.hm = V.hm || T.slice(0, 7); const cur = l.find(h => h.id === V.hi) || l[0], [y, m] = V.hm.split('-').map(Number), f = new Date(y, m - 1, 1).getDay(), dim = new Date(y, m, 0).getDate();
  $('#main').innerHTML = `<div class="mny"><section class="card mh"><h2>今天的打卡<button class="btn" data-act="hadd">${IC.plus}新增習慣</button></h2>${l.length ? `<p class="none" style="padding:0 0 8px">${!due.length ? '今天沒有排習慣，好好休息。' : dn === due.length ? '今天全部完成，太棒了！' : `完成 ${dn} / ${due.length}，全部完成再加 10 金幣`}</p><div class="hbs">${due.map(h => { const n = streak(h); return `<button class="hbt" data-act="hck" data-id="${esc(h.id)}" data-d="${T}" aria-pressed="${!!h.log[T]}"><span style="color:${hex(h.c)}">${icArt(h.ic)}</span><b>${esc(h.name)}</b><small>${n ? `連續 ${n} 天` : '今天開始吧'}</small><em>${n || h.log[T] ? hNext(n) : ''}</em></button>`; }).join('')}</div>` : `<p class="none">先挑一兩個最想養成的，每天蓋一個章。連續 3 天、7 天、30 天都有金幣獎勵。</p><div class="cg">${PRE.map((p, i) => `<button data-act="hpre" data-k="${i}"><span style="color:${p[2]}">${icArt(p[1])}</span>${p[0]}</button>`).join('')}</div>`}</section>
  ${l.length ? `<section class="card"><h2>這一週</h2><div class="hw"><span></span>${wk.map(d => `<small class="${d === T ? 'on' : ''}">${wd(d)}</small>`).join('')}${l.map(h => `<button class="hn" data-act="hedit" data-id="${esc(h.id)}" aria-label="編輯 ${esc(h.name)}">${esc(h.name)}</button>${wk.map(d => hOn(h, d) ? `<button class="hc" data-act="hck" data-id="${esc(h.id)}" data-d="${d}" ${d > T ? 'disabled' : ''} aria-pressed="${!!h.log[d]}" aria-label="${esc(h.name)} ${md(d)}" style="color:${hex(h.c)}">${h.log[d] ? icArt(h.ic) : ''}</button>` : '<i class="hx"></i>').join('')}`).join('')}</div><p class="none">忘了蓋的可以補蓋，補蓋不會有金幣。點名稱可以修改。</p></section>
  <section class="card"><h2>集章卡</h2><div class="seg" style="flex-wrap:wrap;margin-bottom:12px">${l.map(h => `<button data-act="hsel" data-id="${esc(h.id)}" aria-pressed="${h === cur}">${esc(h.name)}</button>`).join('')}</div><div class="calbar"><span style="margin-right:auto">${y}年${m}月・蓋了 ${Object.keys(cur.log).filter(d => d.startsWith(V.hm) && cur.log[d]).length} 個章</span><button class="ic" data-act="hmon" data-k="-1" aria-label="上個月">${IC.back}</button><button class="ic" data-act="hmon" data-k="1" aria-label="下個月">${IC.next}</button></div><div class="hm">${[...WD].map(x => `<small>${x}</small>`).join('')}${'<i></i>'.repeat(f)}${Array.from({ length: dim }, (_, i) => { const d = V.hm + '-' + pad(i + 1); return `<span class="${d === T ? 'on' : ''}" style="color:${hex(cur.c)}">${cur.log[d] ? icArt(cur.ic) : `<b>${i + 1}</b>`}</span>`; }).join('')}</div></section>` : ''}</div>`;
}
function hck(id, d) {
  const h = Store.get(id), T = today(); if (!h || d > T) return; if (h.log[d]) h.log[d] = 0; else h.log[d] = 1; Store.put(h); if (V.v === 'habit') habit(); if (!h.log[d] || d !== T) return;
  const b = $(`.hbt[data-id="${CSS.escape(id)}"]`); if (b) b.classList.add('pop'); Pet.earn(5, 'h:' + id); const n = streak(h), due = hbs().filter(x => hOn(x, T)), all = due.every(x => x.log[T]);
  if (BONUS[n]) { Pet.earn(BONUS[n], 's:' + id + n); Pet.party(`${h.name}連續 ${n} 天！獎勵 ${BONUS[n]} 金幣`); toast(`${h.name}連續 ${n} 天，得到 ${BONUS[n]} 金幣`); } else if (all && due.length > 1) Pet.party('今天全部完成！最喜歡你了'); else Pet.say(['蓋好章了！', '又進步一點點', '做得很好！'][n % 3]); if (all && due.length > 1) setTimeout(() => Pet.earn(10, 'a:all'), 700);
}
/* ---------- 加班：一天一筆，id 是 o-日期；m 是分鐘，0 代表準時下班 ---------- */
const ots = () => Store.list('o'), otOf = d => { const x = Store.get('o-' + d); return x && !x.del ? x : null; }, OWAY = [['pay', '加班費'], ['rest', '補休'], ['', '不算']];
const otH = m => { const h = Math.floor(m / 60), n = m % 60; return (h ? h + ' 小時' : '') + (n ? `${h ? ' ' : ''}${n} 分` : '') || '0 小時'; }, otS = m => String(Math.round(m / 6) / 10), otDay = () => iso(add(new Date(), new Date().getHours() < 5 ? -1 : 0));
const otSpan = (s, e) => { if (!s || !e) return 0; const q = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; }, n = q(e) - q(s); return n > 0 ? n : n < 0 ? n + 1440 : 0; };
const otSum = l => l.reduce((a, x) => a + (+x.m || 0), 0);
const otRow = x => `<button class="mr" data-act="oedit" data-d="${esc(x.d)}"><span class="od">${toDate(x.d).getDate()}<small>${wd(x.d)}</small></span><span class="mt2"><strong>${x.m ? esc(x.note || '加班') : '準時下班'}</strong><small>${x.m ? `${esc(x.s)}–${esc(x.e)}${x.way ? '・' + OWAY.find(w => w[0] === x.way)[1] : ''}` : esc(x.note || '')}</small></span><b>${x.m ? otH(x.m) : ''}</b></button>`;
let of = null;
function ot() {
  const T = otDay(); V.om = V.om || T.slice(0, 7); const [y, mo] = V.om.split('-').map(Number), l = ots().filter(x => x.d.startsWith(V.om)).sort((a, b) => b.d.localeCompare(a.d)), w = l.filter(x => x.m), sum = otSum(w), t = otOf(T), f = new Date(y, mo - 1, 1).getDay(), dim = new Date(y, mo, 0).getDate(), lim = (+set.otl || 0) * 60, left = lim - sum, N = 20, on = lim ? Math.min(N, Math.ceil(sum / lim * N)) : 0, by = k => otSum(w.filter(x => (x.way || '') === k));
  $('#main').innerHTML = `<div class="mny"><section class="card mh"><h2>${T === today() ? '今天' : '昨天'}有加班嗎？<small class="odt">${md(T)}（${wd(T)}）</small></h2><div class="ob"><button data-act="onone" data-d="${T}" aria-pressed="${!!t && !t.m}"><span style="color:#8fb58f">${icArt('home')}</span><b>準時下班</b></button><button data-act="oedit" data-d="${T}" data-k="1" aria-pressed="${!!t && !!t.m}"><span style="color:#e5c06a">${icArt('moon')}</span><b>${t && t.m ? '加班 ' + otH(t.m) : '有加班'}</b></button></div><p class="none">${t ? '記好了，要改的話再點一次。' : '點一下就記好，忘了記的可以在下面的月曆補。'}</p></section>
  <section class="card otc"><div class="calbar"><h1>${y}年${mo}月</h1><button class="ic" data-act="oshift" data-k="-1" aria-label="上個月">${IC.back}</button><button class="ic" data-act="oshift" data-k="1" aria-label="下個月">${IC.next}</button></div>
  <div class="tot"><div><small>加班總時數</small><strong>${otH(sum)}</strong></div><div><small>加班</small><b>${w.length} 天</b></div><div><small>準時下班</small><b>${l.length - w.length} 天</b></div></div>
  ${by('pay') || by('rest') ? `<p class="oby">${by('pay') ? `<span>加班費 ${otH(by('pay'))}</span>` : ''}${by('rest') ? `<span>補休 ${otH(by('rest'))}</span>` : ''}</p>` : ''}
  <button class="bgt" data-act="olim">${lim ? `<span>每月上限 ${+set.otl} 小時</span><span class="${left < 0 ? 'hit' : ''}">${left < 0 ? '超過 ' + otH(-left) : '還有 ' + otH(left)}</span><span class="gau ${left < lim * .2 ? 'low' : ''}">${Array.from({ length: N }, (_, i) => `<i class="${i < on ? 'on' : ''}"></i>`).join('')}</span>` : '<span>設定每月上限</span><span>快超過時會提醒你</span>'}</button>
  <div class="om">${[...WD].map(x => `<small>${x}</small>`).join('')}${'<i></i>'.repeat(f)}${Array.from({ length: dim }, (_, i) => { const d = V.om + '-' + pad(i + 1), x = otOf(d); return `<button data-act="oedit" data-d="${d}" ${d > today() ? 'disabled' : ''} class="${x ? x.m ? 'ov' : 'ok' : ''} ${d === T ? 'on' : ''}" aria-label="${md(d)}${x ? x.m ? '，加班 ' + otH(x.m) : '，準時下班' : ''}"><span>${i + 1}</span><b>${x ? x.m ? otS(x.m) : '✓' : ''}</b></button>`; }).join('')}</div><p class="none">數字是加班小時，✓ 是準時下班。點日期可以補記或修改。</p></section>
  <section class="card"><h2>明細${l.length ? '<button class="btn p3" data-act="ocsv">匯出</button>' : ''}</h2>${l.map(otRow).join('') || '<p class="none">這個月還沒有記錄。</p>'}</section></div>`;
}
function otDlg(d, over) {
  const x = otOf(d), s = x && x.s || cache.get('ots', '18:00'), n = nowT(), late = d === otDay() && otSpan(s, n) && otSpan(s, n) < 720; of = { x, over: over ?? (!x || !!x.m), way: x ? x.way || '' : cache.get('otw', 'pay') };
  dlg(`<form class="box" data-form="ot"><h2>${x ? '修改加班記錄' : '記錄加班'}</h2><label>日期<input id="o-date" type="date" value="${esc(d)}" max="${today()}" required></label><div class="seg" id="o-k"></div><div id="o-more"><div class="two"><label>從<input id="o-s" type="time" value="${esc(s)}"></label><label>到<input id="o-e" type="time" value="${esc(x && x.e || (late ? n : plus(s, 60)))}"></label></div><div class="seg oq" role="group" aria-label="快速選擇時數">${[1, 1.5, 2, 3, 4].map(h => `<button type="button" data-act="oq" data-k="${h * 60}">${h} 小時</button>`).join('')}</div><p class="osum" id="o-sum" role="status"></p><p class="olb">怎麼算</p><div class="seg" id="o-w" role="group" aria-label="怎麼算"></div></div><label>備註<input id="o-note" maxlength="40" value="${esc(x ? x.note : '')}" placeholder="例如：趕月底報表" autocomplete="off"></label><p class="hit" id="o-err" role="status"></p><div class="acts"><button class="btn">${x ? '儲存' : '記下來'}</button>${x ? '<button type="button" class="btn warn" data-act="odel">刪除</button>' : ''}<button type="button" class="btn p3" data-act="close">取消</button></div></form>`); otUi();
}
function otUi() {
  $('#o-k').innerHTML = [[1, '有加班'], [0, '準時下班']].map(([k, t]) => `<button type="button" data-act="okind" data-k="${k}" aria-pressed="${+of.over === k}">${t}</button>`).join(''); $('#o-more').hidden = !of.over;
  $('#o-w').innerHTML = OWAY.map(([k, t]) => `<button type="button" data-act="oway" data-k="${k}" aria-pressed="${of.way === k}">${t}</button>`).join('');
  const s = $('#o-s').value, e = $('#o-e').value, m = otSpan(s, e); $('#o-sum').textContent = m ? `共 ${otH(m)}${e < s ? '（到隔天）' : ''}` : ''; $('#o-err').textContent = '';
}
function otSave(d, o) {
  const was = otOf(d), x = was || { id: 'o-' + d, t: 'o', d, at: Date.now() }, b = +set.otl * 60 || 0, sum = () => otSum(ots().filter(z => z.d.startsWith(d.slice(0, 7)))), s0 = sum(); delete x.del; Object.assign(x, { m: 0, s: '', e: '', way: '', note: '' }, o); Store.put(x);
  if (V.v === 'ot') V.om = d.slice(0, 7); again(); const s1 = sum(), tight = b && x.m && s1 > s0 && s1 >= b * .8; toast(tight ? s1 > b ? `這個月加班超過上限 ${otH(s1 - b)} 了` : `這個月加班只剩 ${otH(b - s1)} 就到上限` : x.m ? `已記下加班 ${otH(x.m)}` : '已記下準時下班');
  if (!was && d === otDay()) { Pet.earn(2, 'o:' + d, 1); Pet.say(x.m ? '辛苦了，早點休息喔' : '準時下班，太棒了！'); }
}
/* ---------- 倒數日 ---------- */
const cds = () => Store.list('c'), cIc = c => c.ic || (/薪|發錢/.test(c.name) ? 'coin' : eKey(c.name, '') || 'star');
function cNext(c) { const T = toDate(today()), a = toDate(c.d); if (!c.rep || a >= T) return c.d; for (let i = 0; i < 1500; i += c.rep === 'y' ? 12 : 1) { const y = a.getFullYear(), m = a.getMonth() + i, x = new Date(y, m, Math.min(a.getDate(), new Date(y, m + 1, 0).getDate())); if (x >= T) return iso(x); } return c.d; }
const dleft = d => Math.round((toDate(d) - toDate(today())) / 864e5);
function cdStrip() { const l = cds().map(c => [c, cNext(c)]).map(x => [...x, dleft(x[1])]).sort((a, b) => (a[2] < 0) - (b[2] < 0) || Math.abs(a[2]) - Math.abs(b[2])); return `<section class="cds" aria-label="倒數日">${l.map(([c, d, n]) => { const k = cIc(c), e = eAll(1).find(x => x[0] === k); return `<button class="cd ${n === 0 ? 'now' : ''}" data-act="cedit" data-id="${esc(c.id)}"><span class="mi" style="color:${c.c ? hex(c.c) : e ? e[2] : '#cbaa62'}">${icArt(e && e[4] || k)}</span><span><small>${esc(c.name)}</small><b>${n === 0 ? '就是今天' : n > 0 ? `還有 ${n} 天` : `已經 ${-n} 天`}</b></span></button>`; }).join('')}<button class="cd addc" data-act="cadd">${IC.plus}${l.length ? '' : '<span>倒數日：生日、旅行、發薪日</span>'}</button></section>`; }
const cdOn = k => cds().filter(c => cNext(c) === k || c.d === k);
/* 打卡與倒數共用的編輯視窗 */
let kf = null;
function kDlg(x, isNew) {
  const h = x.t === 'h'; kf = { x, isNew, ic: h ? x.ic : x.ic || '', c: x.c ? hex(x.c) : '#cbaa62', days: h ? (x.days && x.days.length ? [...x.days] : [0, 1, 2, 3, 4, 5, 6]) : null };
  dlg(`<form class="box" data-form="keep"><h2>${isNew ? '新增' : '修改'}${h ? '習慣' : '倒數日'}</h2><div class="cprev"><span id="k-pv"></span><label>名稱<input id="k-name" maxlength="${h ? 8 : 14}" value="${esc(x.name)}" placeholder="${h ? '例如：喝水八杯' : '例如：小美生日'}" autocomplete="off" required></label></div>
  ${h && isNew ? `<div class="cg">${PRE.map((p, i) => hbs().some(x => x.name === p[0]) ? '' : `<button type="button" data-act="hpre" data-k="${i}"><span style="color:${p[2]}">${icArt(p[1])}</span>${p[0]}</button>`).join('')}</div><p class="none" style="padding:0 0 6px">點上面的直接加入，或自己取一個：</p>` : ''}${h ? '<label style="margin-bottom:4px">哪幾天要做</label><div class="seg" id="k-days" role="group" aria-label="星期"></div>' : `<div class="two"><label>日期<input id="k-date" type="date" value="${esc(x.d)}" required></label><label>重複<select id="k-rep">${[['', '只有這次'], ['m', '每個月'], ['y', '每年']].map(([k, l]) => `<option value="${k}" ${x.rep === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label></div><p class="none" style="padding:0 0 8px">選過去的日期會變成「已經幾天」，適合紀念日。</p>`}
  <div class="row" id="k-col" role="group" aria-label="顏色"></div><div class="cg" id="k-ic" role="group" aria-label="小圖"></div><div class="acts"><button class="btn">儲存</button>${isNew ? '' : '<button type="button" class="btn warn" data-act="kdel">刪除</button>'}<button type="button" class="btn p3" data-act="close">取消</button></div></form>`); kUi();
}
function kUi() {
  const ic = kf.ic || cIc({ name: $('#k-name').value }), e = kf.x.t === 'c' && eAll(1).find(x => x[0] === ic); $('#k-pv').innerHTML = icArt(e && e[4] || ic); $('#k-pv').style.color = kf.c;
  $('#k-col').innerHTML = [...new Set([...CCOL, kf.c])].map(c => `<button type="button" class="sw" data-act="kc" data-c="${c}" aria-pressed="${kf.c === c}" aria-label="顏色 ${c}" style="--c:${c}"><i></i></button>`).join('');
  $('#k-ic').innerHTML = ICONS.map(i => `<button type="button" data-act="ki" data-k="${i}" aria-pressed="${ic === i}" aria-label="${esc((Art.STAMPS['px-' + i] || [i])[0])}"><span style="color:${kf.c}">${icArt(i)}</span></button>`).join('');
  if (kf.days) $('#k-days').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(d => `<button type="button" data-act="kd" data-k="${d}" aria-pressed="${kf.days.includes(d)}">${WD[d]}</button>`).join('');
}
/* 寫了日常或記了帳，對應的習慣自動蓋章 */
function autoHab(k) { const T = today(); hbs().filter(h => h.au === k && hOn(h, T) && !h.log[T]).forEach(h => hck(h.id, T)); }
/* 寫完一篇筆記的金幣 */
function payNote(n) { if (n.del || !(textOf(n).trim().length > 9 || n.pages.some(p => p.has) || (n.day && (n.day.mood || n.day.b || n.day.l || n.day.d)) || n.pages.some(p => (p.st || []).some(s => s.k === 'p')))) return; if (n.kind === 'd' && n.date === today()) setTimeout(() => autoHab('d'), 500); if (n.pd) return; n.pd = 1; Store.put(n); setTimeout(() => Pet.earn(5, 'n:' + n.id, 4), 900); }

/* ---------- 對話框 ---------- */
let back = null;
function dlg(h) { $('#toast').className = ''; const d = $('#dlg'); if (d.hidden) back = document.activeElement; d.innerHTML = h; d.hidden = false; d.firstElementChild.setAttribute('role', 'dialog'); d.firstElementChild.setAttribute('aria-modal', 'true'); }
function close() { if (AU && $('[data-recs]')) AU.a.pause(); $('#dlg').hidden = true; $('#dlg').innerHTML = ''; form = null; mf = null; cf = null; kf = null; try { back && back.focus({ preventScroll: true }); } catch (_) { } }
const b64 = a => { const v = new Uint8Array(a); let t = ''; for (let j = 0; j < v.length; j += 8192) t += String.fromCharCode.apply(null, v.subarray(j, j + 8192)); return btoa(t); };
async function mkBackup(withPh, withAu) { const o = { app: 'misty', docs: [], ink: {}, ph: {} };  for (const d of Store.raw.values()) if (!d.del && d.t !== 'r') { o.docs.push(d); if (d.t === 'n') for (const p of d.pages) if (p.has) o.ink[p.id] = (await Store.getInk(d, p)).map(Ink.enc); } if (withPh) for (const [, x] of phAll()) { const id = pid(x.id); if (o.ph[id]) continue; try { let k = await Store.kv.get('ph-' + id), a = k && k.a; if (!a && x.as && window.claude) a = await (await fetch('/_blob/' + pid(x.as))).arrayBuffer(); if (a) { const v = new Uint8Array(a); let t = ''; for (let j = 0; j < v.length; j += 8192) t += String.fromCharCode.apply(null, v.subarray(j, j + 8192)); o.ph[id] = btoa(t); } } catch (_) { } } if (withAu) { o.au = {}; let z = 0; for (const x of Store.list('r').sort((a, b) => b.at - a.at)) { const a = await Store.getAudio(x).catch(() => null); if (!a || (z += a.byteLength) > 9e7) { o.cut = 1; continue; } o.docs.push(x); o.au[x.id] = b64(a); } } return JSON.stringify(o); }
/* ---------- 備份到 Google 雲端硬碟 ---------- */
const GD = 'Google Drive'; let MC = null, gdBusy = false;
if (window.claude && claude.use) claude.use('mcp').then(m => { MC = m; if (m) setTimeout(gdWeekly, 15000); }).catch(() => { });
const gdErr = e => ({ server_not_connected: '還沒連接 Google 雲端硬碟。請到 claude.ai 的設定裡找「連接器」，連接 Google Drive 後再試。', needs_reauth: 'Google 登入過期了，請到 claude.ai 的連接器設定重新連接。', selection_required: '你有不只一個 Google Drive 連接，請先選擇要用哪一個。', not_in_manifest: '沒有取得同意，備份沒有送出。', approval_required: '這次沒有取得同意，備份沒有送出。', blocked_by_policy: '這個帳號目前不能從手帳寫入 Google 雲端硬碟，請改用「下載備份」。', server_unavailable: '沒有收到 Google 的回覆，檔案可能已經存好。請先到雲端硬碟看看，再決定要不要重試。', upstream_error: '沒有收到 Google 的回覆，檔案可能已經存好。請先到雲端硬碟看看，再決定要不要重試。', shape: '目前無法直接存到 Google 雲端硬碟，請改用「下載備份」。', big: '備份檔太大，沒辦法直接傳。請改用「下載備份」，再放進雲端硬碟。' }[e && e.code] || '備份沒有成功，請改用「下載備份」。');
async function gdSchema(ask) { try { return (await MC.describeTool(GD, 'create_file')).inputSchema; } catch (e) { if (!ask) throw e; } try { await MC.callTool(GD, 'list_recent_files', {}); } catch (e) { if (!e || e.code !== 'tool_error') throw e; } return (await MC.describeTool(GD, 'create_file')).inputSchema; }
async function gdSave(ask) {
  if (!MC) return ask && toast('目前的檢視方式不能連接 Google 雲端硬碟'); if (gdBusy) return; gdBusy = true; if (ask) toast('正在備份到 Google 雲端硬碟…');
  try {
    const q = ((await gdSchema(ask)) || {}), p = q.properties || {}, pick = (...k) => k.find(x => p[x]), T = pick('title', 'name', 'fileName', 'filename', 'file_name'), B = pick('base64Content', 'contentBase64', 'base64_content', 'content_base64'), X = pick('textContent', 'text_content', 'content', 'text'), Y = pick('contentMimeType', 'mimeType', 'content_mime_type', 'mime_type');
    if (!T || !(B || X)) throw { code: 'shape' }; const fa = !!(B && (await MC.listTools()).fileArgs), name = `手帳備份-${today()}.json`;
    let j = await mkBackup(true), noPh = false; const lim = fa ? 15e6 : 9e5, size = t => new Blob([t]).size; if (size(j) > lim) { j = await mkBackup(false); noPh = phAll().length > 0; if (size(j) > lim) throw { code: 'big' }; }
    const a = { [T]: name }; if (Y) a[Y] = 'application/json'; for (const k of ['disableConversionToGoogleType', 'disable_conversion_to_google_type']) if (p[k]) a[k] = true;
    if (fa) a[B] = { $file: { data: new Blob([j], { type: 'application/json' }), name: `backup-${today()}.json`, type: 'application/json' } }; else if (X) a[X] = j; else { const v = new TextEncoder().encode(j); let t = ''; for (let i = 0; i < v.length; i += 8192) t += String.fromCharCode.apply(null, v.subarray(i, i + 8192)); a[B] = btoa(t); }
    if ((q.required || []).some(k => !(k in a))) throw { code: 'shape' };
    await MC.callTool(GD, 'create_file', a, { cache: false }); set.gdt = today(); setSave(); toast(noPh ? '已備份到 Google 雲端硬碟（照片太多，這份不含照片）' : '已備份到 Google 雲端硬碟'); if (!$('#dlg').hidden && $('#gdl')) setDlg();
  } catch (e) { const m = gdErr(e); if (ask) dlg(`<div class="box"><h2>沒有備份到 Google</h2><p>${esc(m)}</p><div class="acts"><button class="btn" data-act="settings">返回設定</button></div></div>`); else { set.gdf = today(); setSave(); toast('每週自動備份沒有成功，請到設定裡手動備份一次'); } } finally { gdBusy = false; }
}
/* 每週一次；失敗的話隔天才再試，避免重複存檔 */
function gdWeekly() { if (!set.gdw || Store.state !== 'ok' || set.gdf === today()) return; if (set.gdt && (toDate(today()) - toDate(set.gdt)) / 864e5 < 7) return; gdSave(false); }
async function stor() {
  const all = phAll().length; let m = `${nts().length} 篇筆記，${all} 張照片`; try { const e = await navigator.storage.estimate(); if (e.usage) m += `，這台裝置用了 ${(e.usage / 1048576).toFixed(1)} MB`; } catch (_) { } try { if (AS) { const l = await AS.list(), u = l.usage; m += `。雲端照片 ${(u.bytes / 1048576).toFixed(1)} / ${Math.round(u.maxBytes / 1048576)} MB`; } } catch (_) { }
  const s = $('#stor'); if (s) s.textContent = m;
}
function setDlg() {
  dlg(`<div class="box"><h2>外觀與備份</h2><label>手帳名稱<input id="appname" maxlength="14" value="${esc(set.name || '')}" placeholder="我的手帳" autocomplete="off"></label><p style="font-size:15px;color:var(--soft)">翻書封面小圖</p><div class="icr" role="group" aria-label="翻書封面小圖">${ICO.map(([k, c]) => `<button data-act="ico" data-k="${k}" aria-pressed="${icoOf()[0] === k}" aria-label="${k === 'bunny' ? '花框兔兔' : esc((Art.STAMPS['px-' + k] || [k])[0])}" style="color:${c}">${k === 'bunny' ? `<img src="${CVP()}" alt="">` : Art.sticker((look() === 'sketch' ? 'dd-' : 'px-') + k)}</button>`).join('')}</div><label>寵物的名字（帶頭的那隻）<input id="petname" maxlength="8" value="${esc(Pet.who() === Pet.kind() ? '' : Pet.who())}" placeholder="${esc(Pet.kind())}" autocomplete="off"></label><p style="font-size:15px;color:var(--soft)">配色</p><div class="themes" role="group" aria-label="配色">${Object.entries(THEMES).map(([n, c]) => `<button data-act="theme" data-k="${n}" aria-pressed="${set.theme === n}" style="--x:${c[1]}">${n}</button>`).join('')}<label aria-pressed="${!THEMES[set.theme]}" style="--x:${THEMES[set.theme] ? '#fffdf8' : `color-mix(in srgb,${hex(set.theme)} 62%,white)`}">自訂<input type="color" id="thc" value="${THEMES[set.theme] ? '#b8c9da' : hex(set.theme)}" aria-label="自訂主題色"></label></div>
  <div class="lkb" role="group" aria-label="畫面風格" style="margin-bottom:14px">${[['pixel', '復古電玩'], ['sketch', '手繪塗鴉']].map(([k, l]) => `<button data-act="look" data-k="${k}" aria-pressed="${look() === k}">${l}</button>`).join('')}</div>
  <button class="td" data-act="petsw" aria-pressed="${!set.nopet}" style="width:100%;text-align:start"><b class="ck">${set.nopet ? IC.box : IC.boxed}</b><span>顯示寵物<small>寫筆記和翻書時會自動躲起來</small></span></button>
  <button class="td" data-act="finger" aria-pressed="${dev.finger}" style="width:100%;text-align:start"><b class="ck">${dev.finger ? IC.boxed : IC.box}</b><span>手指也能畫畫<small>關閉後只有 Apple Pencil 會畫，手指用來捲動，手掌不會誤觸</small></span></button>
  <div class="acts"><button class="btn p3" data-act="icsall">匯出全部行程</button><button class="btn p3" data-act="backup">下載備份</button><label class="btn p3" style="position:relative;margin:0;font-size:16px;color:inherit">還原備份<input id="restore" type="file" accept=".json,application/json" style="position:absolute;inset:0;opacity:0;height:100%;margin:0"></label></div>
  ${window.claude ? `<div class="gdb"><button class="btn p2" data-act="gdrive">備份到 Google 雲端硬碟</button><button class="td" data-act="gdauto" aria-pressed="${!!set.gdw}"><b class="ck">${set.gdw ? IC.boxed : IC.box}</b><span>每週自動備份<small id="gdl">${set.gdt ? `上次備份 ${md(set.gdt)}（${wd(set.gdt)}）` : '打開手帳時自動存一份，還沒有備份過'}</small></span></button></div>` : ''}
  <p class="none" id="stor"></p><p class="none">${{ ok: '筆記已同步到你的個人空間，換裝置登入同一個帳號也看得到。', local: `資料只存在這台裝置，換手機、移除主畫面圖示前一定要先備份。${set.bk ? `上次備份 ${md(set.bk)}。` : '還沒有備份過。'}` }[Store.state] || SY[Store.state]}</p><div class="acts"><button class="btn" data-act="close">完成</button></div></div>`); stor();
}

/* ---------- 筆記 ---------- */
const page = base => ({ id: uid('p'), html: '', st: [], paper: base ? { ...base } : { pat: 'line', tone: '#ffffff', grain: 'fine' } });
function newNote(kind, date = today()) {
  const last = cache.get('paper-' + kind), n = { id: uid('n'), t: 'n', kind, title: kind === 'm' ? '' : `${md(date)} 的日常`, date, time: kind === 'm' ? nowT() : '', end: '', place: '', people: '', font: cache.get('font', look() === 'sketch' ? 'Iansui' : 'Cubic 11'), pages: [page(last || (kind === 'm' ? null : { pat: 'dot', tone: '#f8ebe9', grain: 'fine' }))], ig: [] };
  if (kind === 'd') n.day = { mood: '', sky: '', cup: 0, b: '', l: '', d: '', s: '' };
  return n;
}
const lines = h => { const t = document.createElement('div'); t.innerHTML = clean(h); return [...t.childNodes].map(x => x.textContent.replace(/\u200b/g, '')).join('\n'); };
const txC = new Map(), textRaw = n => n.pages.map(p => lines(p.html) + '\n' + (p.ht || '')).join('\n');
/* 沒改過的筆記不重算文字，資料多時搜尋才快 */
const textOf = n => { if (V.v === 'ed' && ed && ed.n === n) return textRaw(n); const c = txC.get(n.id); if (c && c.u === n.u && c.p === n.pages.length) return c.t; const t = textRaw(n); txC.set(n.id, { u: n.u, p: n.pages.length, t }); return t; };
const nTitle = n => n.title || (n.kind === 'm' ? '未命名會議' : '日常');
const sortN = l => l.sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time) || b.u - a.u);
const SKY = [['sun', '晴天'], ['cloud', '陰天'], ['rain', '下雨'], ['snow', '寒冷']];
const col = { m1: '#efbf6d', m2: '#9fc3b0', m3: '#a9b8cf', m4: '#8fb0d4', m5: '#e59a92', sun: '#efbf6d', cloud: '#9fb7cc', rain: '#eaa3b2', snow: '#9fb7cc' };

function makeSheet(n, i, edit) {
  const p = n.pages[i], pp = p.paper || {}, sh = el(`<div class="sheet"><div class="paper" data-pat="${esc(pp.pat)}" style="--tone:${hex(pp.tone, '#ffffff')};--gr:${GRAINS.some(g => g[0] === pp.grain && g[0] !== 'none') ? `var(--g-${pp.grain})` : 'none'};--pf:${fam(n.font)}"></div><div class="lay"></div><canvas class="ink"></canvas>${edit ? '<canvas class="live"></canvas>' : ''}</div>`), pa = sh.firstChild;
  if (!i) {
    const f = (k, l, ty = 'text', c = '') => `<span class="${c}"><em>${l}</em>${edit ? `<input id="h-${k}" data-f="${k}" type="${ty}" value="${esc(k in n ? n[k] : n.day[k])}" aria-label="${l}" autocomplete="off">` : ty === 'date' ? `${esc(n.date.replace(/-/g, '/'))}（${wd(n.date)}）` : esc(k in n ? n[k] : n.day[k])}</span>`;
    const pick = (list, k) => list.map(([v, l]) => edit ? `<button data-act="day" data-k="${k}" data-v="${v}" aria-pressed="${n.day[k] === v}" aria-label="${l}" style="color:${col[v]}">${Art.sticker(v)}</button>` : n.day[k] === v ? `<span class="o1" style="color:${col[v]}">${Art.sticker(v)}</span>` : '').join('');
    const cup = j => `<svg viewBox="0 0 20 26"><path d="M2 3h16l-2 20H4Z" fill="${j < n.day.cup ? '#9fc4e0' : '#fff'}" stroke="#7f9db8" stroke-width="1.800" stroke-linejoin="round"/></svg>`;
    pa.append(el(`<div class="hd">${edit ? `<input class="tt" id="h-title" data-f="title" value="${esc(n.title)}" placeholder="${n.kind === 'm' ? '會議名稱' : '今天的標題'}" aria-label="標題" autocomplete="off">` : `<div class="tt">${esc(nTitle(n))}</div>`}${n.kind === 'm'
      ? `<div class="mt">${f('date', '日期', 'date', 'dd')}<span class="tm"><em>時間</em>${edit ? `<input id="h-time" data-f="time" type="time" value="${esc(n.time)}" aria-label="開始時間"><input id="h-end" data-f="end" type="time" value="${esc(n.end)}" aria-label="結束時間">` : esc(n.time) + (n.end ? '–' + esc(n.end) : '')}</span></div><div class="mt">${f('place', '地點')}${f('people', '與會')}</div>`
      : `<div class="mt">${f('date', '日期', 'date', 'dd')}</div><div class="fx"><em>心情</em>${pick(Object.entries(Art.MOOD).map(([k, v]) => [k, v[0]]), 'mood')}<span class="gap"></span><em>天氣</em>${pick(SKY, 'sky')}</div><div class="fx" style="height:calc(var(--u)*34)"><em>喝水</em>${Array.from({ length: 8 }, (_, j) => edit ? `<button class="cup" style="opacity:1;height:calc(var(--u)*34)" data-act="cup" data-v="${j + 1}" aria-label="喝了 ${j + 1} 杯">${cup(j)}</button>` : `<span class="cup" style="height:calc(var(--u)*30)">${cup(j)}</span>`).join('')}</div><div class="ml">${[['b', '早餐'], ['l', '午餐'], ['d', '晚餐'], ['s', '點心']].map(([k, l]) => `<div class="mt">${f(k, l)}</div>`).join('')}</div>`}</div>`));
  }
  const b = el(`<div class="body"${edit ? ' contenteditable="true" role="textbox" aria-multiline="true" aria-label="筆記內容" spellcheck="false"' : ''}></div>`);
  b.innerHTML = clean(p.html) || '<div><br></div>'; $$('font[face]', b).forEach(x => font(x.getAttribute('face').split(',')[0].replace(/['"]/g, '').trim())); pa.append(b);
  pa.append(el(`<div class="ft"><span>${esc(n.date.replace(/-/g, '.'))}</span><span class="pn">${i + 1} / ${n.pages.length}</span></div>`));
  lay($('.lay', sh), p, -1); return sh;
}
function lay(L, p, sel) {
  L.innerHTML = (p.st || []).map((s, j) => { const c = `left:${+s.x / 7.2}%;top:${+s.y / 10.2}%;--w:${+s.w};--ro:${+s.r || 0}deg;--c:${hex(s.c)}`, k = String(s.k), on = j === sel; if (k === 'p') return `<div class="sk ph ${esc(['pola', 'tape', 'round', 'circle'].includes(s.f) ? s.f : 'pola')} ${on ? 'sel' : ''}" data-j="${j}" style="${c};--ar:${s.f === 'circle' ? 1 : Math.max(.3, Math.min(3, +s.ar || 1))}">${phImg(s)}${s.txt ? `<span class="cap">${esc(s.txt)}</span>` : s.f === 'pola' || !s.f ? '<span class="cap"></span>' : ''}${on ? `<span class="hdl">${IC.turn}</span>` : ''}</div>`; return `<div class="sk ${k === 'n' ? 'nt' : k.startsWith('t:') ? 'tp' : ''} ${on ? 'sel' : ''}" data-j="${j}" style="${c}">${k === 'n' ? esc(s.txt || '') : Art.sticker(k)}${on ? `<span class="hdl">${IC.turn}</span>` : ''}</div>`; }).join(''); hydrate(L);
}
const inkTo = (sh, n, i, max) => Store.getInk(n, n.pages[i]).then(s => { const c = $('.ink', sh); if (c && c.isConnected) Ink.paint(c, s, max); });

/* ---------- 檢視切換 ---------- */
const V = { v: 'cards', q: '', kind: '', cm: 'mo', d: today(), bk: '', bf: '' };
function go(v, o = {}) {
  if (V.v === 'ed' && ed) { flush(); if (ed.sh && ed.sh.classList.contains('big')) settle(ed.n, ed.i); clearTimeout(ed.ht); if (v !== 'ed') { dropEmpty(ed.n); payNote(ed.n); } ed.ro && ed.ro.disconnect(); }
  Object.assign(V, o, { v }); $('#top').hidden = $('#tabs').hidden = v === 'ed';
  $$('#tabs button').forEach(b => b.dataset.go === v && (v !== 'cards' || b.dataset.k === V.kind) ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  $('#main').scrollTop = 0; petUi(); render(); cache.set('view', { v, id: v === 'ed' ? ed.n.id : '', i: v === 'ed' ? ed.i : 0 });
}
const petUi = () => Pet.show(!set.nopet && ['cards', 'cal', 'todo', 'money', 'ot', 'habit'].includes(V.v));
Pet.init({ today, dlg: h => dlg(h), close: () => close(), px: () => look() === 'pixel', name: () => (set.pet || '').trim() || '兔兔', soon: () => { const n = new Date(), m = n.getHours() * 60 + n.getMinutes(), e = dayEv(today()).find(e => { if (!e.start) return 0; const [h, k] = e.start.split(':').map(Number), d = h * 60 + k - m; return d > 0 && d <= 30; }); if (!e) return null; const [h, k] = e.start.split(':').map(Number); return { key: e.id + today() + e.start, min: h * 60 + k - m, title: e.title }; } });
const render = () => ({ cards, cal, todo, money, ot, habit, book, ed: editor }[V.v])();
Store.onChange = id => {
  const s = Store.raw.get('settings'); if (s && s !== set) { set = s; theme(); petUi(); }
  if (V.v === 'ed') { const n = Store.get(ed.n.id); if (!n) return go('cards'); if (n !== ed.n && !(document.activeElement && document.activeElement.closest('.sheet'))) { ed.n = n; ed.i = Math.min(ed.i, n.pages.length - 1); editor(); } return; }
  if (!$('#dlg').hidden || (document.activeElement && document.activeElement.matches('main input'))) return; if (V.v !== 'book') { const y = $('#main').scrollTop; render(); $('#main').scrollTop = y; } else book();
};

/* ---------- 卡片 ---------- */
const PF = () => look() === 'sketch' ? 'dd-' : 'px-', spr = k => Art.sticker(PF() + k);
function cards() {
  const h = new Date().getHours(), px = look() === 'pixel', hi = h < 5 ? (px ? '夜深了，該存檔睡覺囉' : '夜深了，早點休息喔') : h < 11 ? '早安！新的一天開始了' : h < 14 ? (px ? '午安！記得補充體力' : '午安！記得吃飯喔') : h < 18 ? '下午好！繼續加油' : '晚安！來記錄今天吧';
  const T = tds(), done = T.filter(t => t.done).length, nx = upcoming(1)[0], full = T.length ? Math.round(done / T.length * 8) : 0;
  $('#main').innerHTML = `<section class="say"><div class="who">${HARE('hi')}</div><div class="bub"><p>${hi}</p><p class="nx">${nx ? `<button data-act="${isMt(nx[1]) ? 'evnote' : 'ev'}" data-id="${esc(nx[1].id)}" data-d="${nx[0]}">下一個行程：${nx[0] === today() ? '今天' : md(nx[0]) + '（' + wd(nx[0]) + '）'} ${esc(nx[1].start || '整天')} ${esc(nx[1].title)}</button>` : '目前沒有排定的行程'}</p><div class="hp" role="img" aria-label="待辦完成 ${done} / ${T.length}"><span>待辦</span>${Array.from({ length: 8 }, (_, i) => `<i class="${i < full ? '' : 'off'}">${spr('heart')}</i>`).join('')}<span>${done}/${T.length}</span></div></div></section>
  ${cdStrip()}
  <div class="find"><button class="btn" data-act="new" data-k="m">寫會議記錄</button><button class="btn p2" data-act="new" data-k="d">寫今天的日常</button><div class="qb"><input id="q" type="search" placeholder="搜尋文字或日期，例如 12/22" aria-label="搜尋文字或日期" value="${esc(V.q)}" autocomplete="off"><button class="ic" id="qx" data-act="qx" aria-label="清除搜尋" hidden>${IC.x}</button><label class="ic" aria-label="用日期找">${IC.cal}<input type="date" id="qd" aria-label="選日期搜尋"></label></div></div>
  <section class="notes" aria-label="筆記"></section><div class="oth"></div>`; noteGrid();
}
function todo() {
  $('#main').innerHTML = `<div class="cols"><section class="card"><h2>會議與行程<button class="btn" data-act="newev">${IC.plus}新增</button></h2>${upcoming(20).map(x => evRow(...x)).join('') || '<p class="none">接下來沒有行程。筆記裡提到日期時，會出現預約按鈕。</p>'}</section><section class="card"><h2>待辦事項</h2>${sortTd(tds()).map(tdRow).join('') || '<p class="none">目前沒有待辦。</p>'}${tdForm()}</section></div>`;
}
/* 搜尋：空格分開的每個詞都要符合；看起來像日期的詞用日期比對 */
function dateTok(w) {
  const T = new Date(), D = n => iso(add(T, n)), mon = add(T, -((T.getDay() + 6) % 7)), ym = n => iso(new Date(T.getFullYear(), T.getMonth() + n, 1)).slice(0, 7); let m;
  const one = d => x => x === d, day = { 今天: 0, 昨天: -1, 前天: -2, 明天: 1, 後天: 2 }; if (w in day) return one(D(day[w]));
  if (m = w.match(/^(上|這|本|下)個?月$/)) { const k = ym({ 上: -1, 下: 1 }[m[1]] || 0); return x => x.startsWith(k); }
  if (m = w.match(/^(上|這|本|下)個?(?:週|周|星期|禮拜)([一二三四五六日天])?$/)) { const b = add(mon, 7 * ({ 上: -1, 下: 1 }[m[1]] || 0)); if (m[2]) return one(iso(add(b, '一二三四五六日'.indexOf(m[2] === '天' ? '日' : m[2])))); const a = iso(b), z = iso(add(b, 6)); return x => x >= a && x <= z; }
  if (m = w.match(/^(\d{4})[-\/.年](\d{1,2})(?:[-\/.月](\d{1,2})[日號]?|月)?$/)) { const k = m[1] + '-' + pad(m[2]) + (m[3] ? '-' + pad(m[3]) : ''); return x => x.startsWith(k); }
  if (m = w.match(/^(\d{1,2})[\/月](\d{1,2})[日號]?$/)) { const k = pad(m[1]) + '-' + pad(m[2]); return x => x.slice(5) === k; }
  if (m = w.match(/^(\d{1,2})月$/)) { const k = pad(m[1]); return x => x.slice(5, 7) === k; }
  if (m = w.match(/^(\d{4})年?$/)) return x => x.startsWith(m[1]);
  if (m = w.match(/^(?:週|周|星期|禮拜)([一二三四五六日天])$/)) return x => wd(x) === (m[1] === '天' ? '日' : m[1]);
  return null;
}
function finder(q) { const W = q.trim().toLowerCase().split(/[\s\u3000]+/).filter(Boolean).map(w => [w, dateTok(w)]); return (d, text) => { const t = text.toLowerCase(); return W.every(([w, f]) => (f && d && f(d)) || t.includes(w)); }; }
const nHay = n => [nTitle(n), n.people, n.place, ...Object.values(n.day || {}), textOf(n), ...n.pages.flatMap(p => (p.st || []).map(s => s.txt || ''))].join(' ');
function others(q) {
  if (!q || V.kind) return ''; const F = finder(q), dt = q.split(/[\s\u3000]+/).map(dateTok).filter(Boolean);
  const E = evs().filter(e => F(e.date, [e.title, e.place, e.memo].join(' ')) || (e.rep && dt.length === 0 && F('', [e.title, e.place, e.memo].join(' ')))).sort((a, b) => b.date.localeCompare(a.date)), D = tds().filter(t => F(t.due || '', t.text)), M = mns().filter(m => F(m.d, [m.note, cOf(m)[1], m.amt, m.pay].join(' '))).sort((a, b) => b.d.localeCompare(a.d));
  const sec = (t, l, f) => l.length ? `<section class="card"><h2>${t}<small>${l.length} 筆</small></h2>${l.slice(0, 12).map(f).join('')}${l.length > 12 ? '<p class="none">只列出最近 12 筆，多打幾個字可以縮小範圍。</p>' : ''}</section>` : '';
  return sec('行程', E, e => evRow(e.date, e)) + sec('待辦', D, tdRow) + sec('記帳', M, m => `<div class="md"><span>${esc(m.d.replace(/-/g, '/'))}（${wd(m.d)}）</span></div>` + mRow(m));
}
function noteGrid() {
  const q = V.q.trim().toLowerCase(), F = finder(q), all = nts(), l = sortN(all.filter(n => (!V.kind || n.kind === V.kind) && (!q || F(n.date, nHay(n))))), E = evs(), D = tds(), RR = Store.list('r');
  const ot = $('.oth'); if (ot) ot.innerHTML = others(q); const say = $('#main .say'); if (say) say.hidden = !!q; const cs = $('#main .cds'); if (cs) cs.hidden = !!q; $('#qx').hidden = !q;
  const kq = V.kind + '|' + q; if (noteGrid.k !== kq) { noteGrid.k = kq; noteGrid.n = 24; }
  $('.notes').innerHTML = l.slice(0, noteGrid.n).map(n => {
    const p = n.pages[0], meal = n.day ? [['b', '早餐'], ['l', '午餐'], ['d', '晚餐'], ['s', '點心']].filter(([k]) => n.day[k]).map(([k, t]) => t + ' ' + n.day[k]).join('　') : '', ph = n.pages.flatMap(p => p.st || []).find(s => s.k === 'p'), s = (p.st || []).find(s => !/^([tnp]$|t:|w:)/.test(s.k)), dk = n.day && n.day.mood ? [n.day.mood, col[n.day.mood]] : s ? [s.k, s.c] : null, tx = [meal, textOf(n).replace(/\n+/g, '　').trim()].filter(Boolean).join('　').slice(0, 170);
    const e = E.filter(e => e.nid === n.id && e.date >= today()).sort((a, b) => a.date.localeCompare(b.date))[0], t = D.filter(t => t.nid === n.id && !t.done).length, rc = RR.filter(r => r.nid === n.id).length;
    return `<button class="nc" data-act="open" data-id="${esc(n.id)}" style="--tone:${hex(p.paper && p.paper.tone, '#ffffff')}"><span class="tx"><small>${esc(n.date.replace(/-/g, '.'))}（${wd(n.date)}）${esc(n.time || '')}${n.place ? '　' + esc(n.place) : ''}</small><h3>${esc(nTitle(n))}</h3><p>${esc(tx) || (n.pages.some(p => p.has) ? '手寫筆記' : ph ? '照片日記' : '還沒有內容')}</p><span class="tags"><b>${n.kind === 'm' ? '會議' : '日常'}　${n.pages.length} 頁</b>${e ? `<b class="e">行程 ${md(e.date)} ${esc(e.start)}</b>` : ''}${t ? `<b class="d">待辦 ${t}</b>` : ''}${rc ? `<b>錄音 ${rc}</b>` : ''}</span></span>${ph ? `<span class="deco pic">${phImg(ph)}</span>` : dk ? `<span class="deco" style="color:${hex(dk[1])}">${Art.sticker(String(dk[0]))}</span>` : ''}</button>`;
  }).join('') || `<div class="empty">${all.length ? `<div class="art">${spr('cat')}</div>` : `<div class="hare">${HARE('empty')}</div>`}${all.length ? `<p>${q ? `沒有符合「${esc(V.q.trim())}」的筆記。可以少打幾個字，或用 12/22、12月、上週三 找日期。` : '這個分類還沒有筆記。'}</p>` : '<h2>開始新的手帳</h2><p>用上面的按鈕開始寫，或先放兩篇範例進來，看看印章、手寫和行程偵測怎麼用。</p><button class="btn" data-act="demo">放入範例</button>'}</div>`; if (l.length > noteGrid.n) $('.notes').insertAdjacentHTML('beforeend', `<button class="btn p3 more" data-act="more">再看 ${Math.min(24, l.length - noteGrid.n)} 篇（共 ${l.length} 篇）</button>`); hydrate($('.notes'));
}

/* ---------- 行事曆 ---------- */
function cal() {
  const d = toDate(V.d), T = today(); let g, title;
  if (V.cm === 'mo') {
    title = `${d.getFullYear()}年${d.getMonth() + 1}月`; const MM = mns(), CD = cds(), f = new Date(d.getFullYear(), d.getMonth(), 1), s = add(f, -f.getDay()), n = Math.ceil((f.getDay() + new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()) / 7) * 7;
    g = `<div class="wk">${[...WD].map(x => `<span>${x}</span>`).join('')}</div><div class="mo">${Array.from({ length: n }, (_, i) => { const x = add(s, i), k = iso(x), e = dayEv(k), ns = nts().filter(n => n.date === k), m = tds().filter(t => t.due === k && !t.done).length, sp = sumOf(MM.filter(m => m.d === k), 'out'), ov = otOf(k); return `<button data-act="day1" data-d="${k}" class="${x.getMonth() !== d.getMonth() ? 'out' : ''} ${k === T ? 'today' : ''} ${x.getDay() ? '' : 'sun'}" aria-pressed="${k === V.d}" aria-label="${x.getMonth() + 1}月${x.getDate()}日，${e.length} 個行程"><span class="n">${x.getDate()}</span>${CD.filter(c => cNext(c) === k).slice(0, 1).map(c => `<i style="--ec:#f0e2bd">${esc(c.name)}</i>`).join('')}${e.slice(0, 2).map(e => `<i style="--ec:${hex(e.color)}">${eIcon(e)}${esc(e.title)}</i>`).join('')}${e.length > 2 ? `<i style="--ec:transparent">還有 ${e.length - 2} 個</i>` : ''}${ov && ov.m ? `<i style="--ec:#d8d2dc">加班 ${otS(ov.m)}h</i>` : ''}${ns.length || m || sp ? `<span class="mk">${ns.slice(0, 3).map(n => n.day && n.day.mood ? `<b style="color:${col[n.day.mood]}">${Art.sticker(n.day.mood)}</b>` : Art.sticker(n.kind === 'm' ? 'clip' : 'heart')).join('')}${sp ? `<em>${$$$(sp)}</em>` : ''}</span>` : ''}</button>`; }).join('')}</div>`;
  } else {
    const s = add(d, -d.getDay()), ds = Array.from({ length: 7 }, (_, i) => iso(add(s, i))); title = `${md(ds[0])} – ${md(ds[6])}`;
    const mins = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
    g = `<div class="wh"><span></span>${ds.map(k => `<button data-act="day1" data-d="${k}" aria-pressed="${k === V.d}">${wd(k)}<b>${toDate(k).getDate()}</b></button>`).join('')}</div><div class="wh"><span style="font-size:13px">整天</span>${ds.map(k => `<div>${dayEv(k).filter(e => !e.start).map(e => `<div class="ad" style="--ec:${hex(e.color)}">${eIcon(e)}${esc(e.title)}</div>`).join('')}</div>`).join('')}</div>
    <div class="week" id="week"><div class="wg"><div>${Array.from({ length: 23 }, (_, h) => `<span class="h" style="top:${(h + 1) * 48}px">${h + 1}:00</span>`).join('')}</div>${ds.map(k => { const l = dayEv(k).filter(e => e.start); return `<div class="wd ${k === T ? 'today' : ''}" data-slot="${k}">${l.map((e, i) => { const o = l.slice(0, i).filter(x => x.end > e.start).length; return `<button data-act="ev" data-id="${esc(e.id)}" data-d="${k}" style="--ec:${hex(e.color)};top:${mins(e.start) * .8}px;height:${Math.max(24, (mins(e.end) - mins(e.start)) * .8 - 2)}px;${o ? `left:${Math.min(o, 3) * 24}%;box-shadow:-2px 0 0 #fff` : ''}">${eIcon(e)}${esc(e.title)}</button>`; }).join('')}</div>`; }).join('')}</div></div>`;
  }
  const e = dayEv(V.d), ns = nts().filter(n => n.date === V.d), t = tds().filter(t => t.due === V.d);
  $('#main').innerHTML = `<div class="calwrap"><section><div class="card cal"><div class="calbar"><h1>${title}</h1><div class="seg"><button data-act="cm" data-k="mo" aria-pressed="${V.cm === 'mo'}">月</button><button data-act="cm" data-k="wk" aria-pressed="${V.cm === 'wk'}">週</button></div><button class="ic" data-act="shift" data-k="-1" aria-label="往前">${IC.back}</button><button class="btn p3" data-act="tod">今天</button><button class="ic" data-act="shift" data-k="1" aria-label="往後">${IC.next}</button></div>${g}</div></section>
  <aside><section class="card"><h2>${md(V.d)} 星期${wd(V.d)}<button class="btn" data-act="newev">${IC.plus}新增</button></h2>${cdOn(V.d).map(c => `<button class="cd" style="margin-bottom:6px" data-act="cedit" data-id="${esc(c.id)}"><span class="mi" style="color:#cbaa62">${icArt(ICONS.includes(cIc(c)) ? cIc(c) : 'star')}</span><b>${esc(c.name)}</b></button>`).join('')}${e.map(x => evRow(V.d, x)).join('') || '<p class="none">這天沒有行程。</p>'}</section>
  <section class="card"><h2>這天的待辦</h2>${sortTd(t).map(tdRow).join('')}${tdForm('', V.d)}</section>
  <section class="card"><h2>這天的花費<button class="btn p3" data-act="madd" data-d="${V.d}">${IC.plus}記一筆</button></h2>${mns().filter(m => m.d === V.d).map(mRow).join('') || '<p class="none">這天沒有記帳。</p>'}</section>
  ${V.d <= today() ? `<section class="card"><h2>這天的加班${otOf(V.d) ? '' : `<button class="btn p3" data-act="oedit" data-d="${V.d}">${IC.plus}記錄</button>`}</h2>${otOf(V.d) ? otRow(otOf(V.d)) : '<p class="none">這天沒有加班記錄。</p>'}</section>` : ''}
  <section class="card"><h2>這天的筆記</h2>${ns.map(n => `<button class="ev" data-act="open" data-id="${esc(n.id)}"><span class="d" style="--ec:${hex(n.pages[0].paper.tone)}">${n.kind === 'm' ? '會議' : '日常'}</span><strong>${esc(nTitle(n))}</strong></button>`).join('')}<div class="acts"><button class="btn p3" data-act="new" data-k="m" data-d="${V.d}">會議記錄</button><button class="btn p3" data-act="new" data-k="d" data-d="${V.d}">日常</button></div></section></aside></div>`;
  const w = $('#week'); if (w) w.scrollTop = 48 * 7.7;
}

/* ---------- 編輯器 ---------- */
let ed = null, range = null, timer = 0;
const tool = cache.get('tool', { b: 'pen', c: '#1f2a37', w: 3 }), stamp = cache.get('stamp', { k: 'bunny', c: '#cc8f89' }); if (stamp.k === 'bear') stamp.k = 'bunny'; let tcol = '#1f2a37', bcol = '#7695af';
function open(id, i = 0, mode) { const n = Store.get(id); if (!n) return; if (V.v === 'ed' && ed) flush(); ed = { n, i: Math.min(i, n.pages.length - 1), mode: mode || 'text', tray: '', sel: -1, h: new Map() }; go('ed'); }
const P = () => ed.n.pages[ed.i];
function editor() {
  $('#main').innerHTML = `<div class="ed"><div class="bar"><button class="ic" data-act="home" aria-label="回到手帳">${IC.back}</button><div class="seg" role="group" aria-label="工具">${[['text', '打字'], ['draw', '手寫'], ['stamp', '裝飾']].map(([k, l]) => `<button data-act="mode" data-k="${k}" aria-pressed="${ed.mode === k}">${l}</button>`).join('')}</div><button class="ic" data-act="undo" aria-label="復原">${IC.undo}</button><button class="ic" data-act="redo" aria-label="重做">${IC.redo}</button><span class="sp"></span><small id="edsync" class="lb">${SY[Store.state]}</small><button class="btn p3 micb" data-act="recs" aria-label="錄音與語音轉文字">${IC.mic}<span class="lb">錄音</span></button><button class="btn p3" data-act="tray" data-k="paper" aria-label="紙張">${IC.paper}<span class="lb">紙張</span></button><button class="btn p2" data-act="plan" aria-label="行程與待辦">${IC.cal}<span class="lb">行程</span><span class="badge" id="cnt"></span></button><button class="ic" data-act="delnote" aria-label="刪除這篇筆記">${IC.trash}</button></div>
  <div class="tools"></div><div class="sug" aria-label="偵測到的行程"></div><div class="desk"></div><div class="pgs"><button class="ic" data-act="pg" data-k="-1" aria-label="上一頁">${IC.back}</button><span id="pgn"></span><button class="ic" data-act="pg" data-k="1" aria-label="下一頁">${IC.next}</button><button class="btn p3" data-act="addpg">${IC.plus}加頁</button><button class="btn p3" data-act="delpg">刪除此頁</button><button class="btn p3" data-act="tobook">${IC.book}翻書</button></div></div>`;
  tools(); mount();
}
function mount() {
  if (ed.ro) ed.ro.disconnect(); range = null; ed.sel = -1; const D = $('.desk'), n = ed.n, i = ed.i, p = P(), sh = makeSheet(n, i, true); D.replaceChildren(sh); D.scrollTop = 0;
  ed.sh = sh; ed.body = $('.body', sh); modeSet(); ed.ink = []; let ready = false;
  const base = $('.ink', sh), live = $('.live', sh);
  Store.getInk(n, p).then(s => { if (ed.sh !== sh) return; ed.ink = s; ready = true; if (!sh.classList.contains('big')) Ink.paint(base, s); });
  ed.repaint = () => Ink.paint(base, ed.ink);
  Ink.attach({ base, live, scroller: D, tool: () => tool, get: () => ed.ink, set: s => { if (ready) { ed.ink = s; Store.setInk(n, p, s); } }, mark, done: () => { if (ready) Store.saveInk(n, p); }, finger: () => dev.finger, pen: () => { if (dev.finger) { dev.finger = false; cache.set('dev', dev); toast('已切換成只用 Apple Pencil 畫，手指可以捲動'); if (ed.mode === 'draw') tools(); } } });
  let w = sh.offsetWidth; ed.ro = new ResizeObserver(() => { if (sh.offsetWidth !== w) { w = sh.offsetWidth; ed.repaint(); } }); ed.ro.observe(sh);
  $('#pgn').textContent = `${i + 1} / ${n.pages.length}`; $('.pgs [data-k="-1"]').style.opacity = i ? 1 : .3; $('.pgs [data-k="1"]').style.opacity = i < n.pages.length - 1 ? 1 : .3; $('[data-act=delpg]').hidden = n.pages.length < 2;
  if ('fonts' in document) document.fonts.ready.then(() => { if (ed.sh === sh) fitPage(); }); suggest(); cache.set('view', { v: 'ed', id: n.id, i });
}
/* 手機打字時把內容放大成一般文字，離開再排回紙張 */
const small = () => innerWidth < 600;
function settle(n, i) {
  const t = makeSheet(n, i, false); t.style.cssText = 'position:fixed;left:-2000px;width:720px'; document.body.append(t); const b = $('.body', t); norm(b); let mv = over(b); if (!mv.length) { t.remove(); return false; } n.pages[i].html = clean(b.innerHTML); t.remove();
  while (mv.length) { i++; if (!n.pages[i]) n.pages.push(page(n.pages[i - 1].paper)); const h = document.createElement('div'); mv.forEach(x => h.append(x.cloneNode(true))); n.pages[i].html = h.innerHTML + (lines(n.pages[i].html).trim() ? n.pages[i].html : ''); const t = makeSheet(n, i, false); t.style.cssText = 'position:fixed;left:-2000px;width:720px'; document.body.append(t); const tb = $('.body', t); norm(tb); mv = over(tb); if (mv.length) n.pages[i].html = clean(tb.innerHTML); t.remove(); }
  Store.put(n); return true;
}
function modeSet() { const big = ed.mode === 'text' && small(), was = ed.sh.classList.contains('big'); ed.sh.classList.toggle('big', big); if (was && !big) { flush(); if (settle(ed.n, ed.i)) { toast('內容較長，已排到下一頁'); return mount(); } setTimeout(() => ed.repaint && ed.repaint()); } ed.sh.dataset.mode = ed.mode; ed.body.contentEditable = ed.mode === 'text'; $$('.hd input', ed.sh).forEach(x => x.disabled = ed.mode !== 'text'); if (ed.mode !== 'stamp') ed.sel = -1; lay($('.lay', ed.sh), P(), ed.sel); }
function flush() { clearTimeout(timer); timer = 0; if (!ed || !ed.body || !ed.dirty) return; ed.dirty = false; P().html = clean(ed.body.innerHTML); Store.put(ed.n); }
function touch() { ed.dirty = true; clearTimeout(timer); timer = setTimeout(() => { fitPage(); flush(); suggest(); }, 350); }
const caretEnd = x => { ed.body.focus({ preventScroll: true }); const r = document.createRange(); r.selectNodeContents(x); r.collapse(false); const s = getSelection(); s.removeAllRanges(); s.addRange(r); range = r; };
function norm(b) { let w = null; for (const c of [...b.childNodes]) { if (c.nodeType === 1 && /^(DIV|P)$/.test(c.tagName)) { w = null; continue; } if (!w) { w = document.createElement('div'); c.before(w); } w.append(c); } if (!b.firstChild) b.innerHTML = '<div><br></div>'; }
/* 超出紙張的段落自動移到下一頁 */
function over(b) {
  const out = []; let g = 0;
  while (b.scrollHeight > b.clientHeight + 3 && g++ < 400) {
    const l = b.lastElementChild; if (!l) break;
    if (b.children.length > 1) { out.unshift(l); l.remove(); continue; }
    const t = l.textContent; if (t.length < 2) break; let lo = 1, hi = t.length; while (lo < hi) { const m = (lo + hi + 1) >> 1; l.textContent = t.slice(0, m); b.scrollHeight > b.clientHeight + 3 ? hi = m - 1 : lo = m; }
    l.textContent = t.slice(0, lo); if (lo < t.length) { const r = l.cloneNode(); r.textContent = t.slice(lo); out.unshift(r); } break;
  }
  return out;
}
function fitPage() {
  if (!ed || !ed.body.clientHeight) return; const b = ed.body; if (b.scrollHeight <= b.clientHeight + 3) return; norm(b);
  const s = getSelection(), at = s.rangeCount && b.contains(s.anchorNode) ? s.anchorNode : null, n = ed.n, out = over(b); if (!out.length) return;
  const sp = Rec.on && Rec.on.kind === 'stt' && ed.i === n.pages.length - 1, follow = (at && !b.contains(at)) || sp; P().html = clean(b.innerHTML);
  let i = ed.i, mv = out;
  while (mv.length) { i++; if (!n.pages[i]) n.pages.push(page(n.pages[i - 1].paper)); const h = document.createElement('div'); mv.forEach(x => h.append(x.cloneNode(true))); n.pages[i].html = h.innerHTML + (lines(n.pages[i].html).trim() ? n.pages[i].html : ''); const t = makeSheet(n, i, false); t.style.cssText = 'position:fixed;left:-2000px;width:720px'; document.body.append(t); const tb = $('.body', t); norm(tb); mv = over(tb); if (mv.length) n.pages[i].html = clean(tb.innerHTML); t.remove(); }
  ed.dirty = false; Store.put(n); if (follow) { ed.i++; mount(); if (at) caretEnd(ed.body.children[out.length - 1] || ed.body.lastElementChild); } else mount(); toast('內容滿一頁，已接到下一頁');
}
/* 復原：手寫與貼紙 */
const snap = () => ({ s: ed.ink, st: JSON.stringify(P().st || []) }), H = () => { const k = P().id; if (!ed.h.has(k)) ed.h.set(k, { u: [], r: [] }); return ed.h.get(k); };
function mark() { const h = H(); h.u.push(snap()); if (h.u.length > 60) h.u.shift(); h.r = []; }
function hist(a, b) { const h = H(), x = h[a].pop(); if (!x) return toast(a === 'u' ? '沒有可以復原的筆畫' : '沒有可以重做的筆畫'); h[b].push(snap()); ed.ink = x.s; P().st = JSON.parse(x.st); ed.sel = -1; Store.setInk(ed.n, P(), x.s); Store.saveInk(ed.n, P()); ed.repaint(); lay($('.lay', ed.sh), P(), -1); if (ed.mode === 'stamp') tools(); }

const colors = (cur, act, extra = []) => [...new Set([...extra, ...PENS, ...set.custom])].map(c => `<button class="sw" data-act="${act}" data-c="${hex(c)}" aria-pressed="${c === cur}" aria-label="顏色 ${hex(c)}" style="--c:${hex(c)}"><i></i></button>`).join('') + `<label class="pick" title="自訂顏色"><i>+</i><input type="color" data-pick="${act}" value="${hex(cur)}" aria-label="自訂顏色"></label>`;
const tb = (act, k, l, on, x = '') => `<button class="tb" data-act="${act}" data-k="${k}" aria-pressed="${!!on}" ${x}>${l}</button>`;
const tray = (k, l) => `<button class="tb" data-act="tray" data-k="${k}" aria-expanded="${ed.tray === k}">${l}</button>`;
function tools() {
  const T = $('.tools'); if (!T) return; const x = $('.row', T), sl = x && T.dataset.m === ed.mode ? x.scrollLeft : 0; T.dataset.m = ed.mode; let r = '', t = '';
  if (ed.mode === 'text') r = tray('font', '字體') + tray('size', '大小') + tb('fmt', 'bold', '<b style="font-weight:700">粗</b>') + tb('fmt', 'underline', '<u>底線</u>') + tb('fmt', 'strikeThrough', '<s>刪除</s>') + '<span class="vr"></span>' + tray('color', `<i class="bi" style="--m:none;border-radius:50%;background:${tcol};-webkit-mask:none;mask:none"></i>文字色`) + tray('mark', '螢光') + '<span class="vr"></span>' + tray('bul', '項目符號') + tray('div', '分隔線') + phBtn;
  if (ed.mode === 'draw') r = tray('brush', (Ink.BRUSH.find(b => b[0] === tool.b) || ['', '筆刷'])[1] + ' ▾') + tb('br', 'er', '橡皮擦', tool.b === 'er') + tb('br', 'del', '整筆擦', tool.b === 'del') + `<input class="rng" id="bw" type="range" min="1" max="14" step=".5" value="${tool.w}" aria-label="筆刷粗細">` + '<span class="vr"></span>' + colors(tool.c, 'ink') + '<span class="vr"></span>' + (AI ? tb('recog', '', '手寫轉文字') : '') + tb('finger', '', dev.finger ? '手指可畫' : '只用觸控筆', dev.finger) + tb('wipe', '', '清空手寫');
  if (ed.mode === 'stamp') { const s = P().st && P().st[ed.sel]; r = s ? tb('skdel', '', IC.trash + '刪除') + tb('skcopy', '', IC.copy + '複製') + tb('sktop', '', '移到最上') + (s.k === 'p' ? [['pola', '拍立得'], ['tape', '膠帶貼'], ['round', '圓角'], ['circle', '圓形']].map(([k, l]) => tb('phf', k, l, (s.f || 'pola') === k)).join('') : '') + (s.k === 'n' || s.k === 'p' ? `<input id="ntxt" class="tb" style="border:1.5px solid var(--line);width:200px;justify-content:start;font-size:16px" value="${esc(s.txt || '')}" placeholder="${s.k === 'p' ? '寫一句話' : '便利貼文字'}" aria-label="${s.k === 'p' ? '照片文字' : '便利貼文字'}">` : '') + '<span class="vr"></span>' + colors(s.c, 'skc') : phBtn + tray('st', '印章') + tray('px', '像素章') + tray('dd', '塗鴉章') + tray('wd', '文字章') + tray('mood', '表情') + tray('tape', '紙膠帶') + tb('pickst', 'n', '便利貼', stamp.k === 'n') + '<span class="vr"></span>' + colors(stamp.c, 'stc'); }
  const k = ed.tray, g = (l, w = '') => `<div class="grid ${w}">${l}</div>`, sb = (v, l, c) => `<button data-act="pickst" data-k="${v}" aria-pressed="${stamp.k === v}" aria-label="${l}" style="color:${c || hex(stamp.c)}">${Art.sticker(v)}</button>`;
  if (k === 'font') t = `<p class="none" style="padding:0 6px 6px">選了文字就只改那段，沒選就換整篇字體。日系字體遇到缺少的中文字，會用粉圓體補上。</p><div class="fl">${FONTS.map(f => `<button data-act="font" data-k="${f[0]}" aria-pressed="${ed.n.font === f[0]}" style="font-family:${fam(f[0])}">${f[1]}<small>${f[2]}</small></button>`).join('')}</div>`;
  if (k === 'size') t = `<div class="row">${[['2', '小'], ['3', '一般'], ['5', '大'], ['6', '特大']].map(([v, l]) => tb('size', v, l)).join('')}</div>`;
  if (k === 'color') t = `<div class="row">${colors(tcol, 'tcol')}</div>`;
  if (k === 'mark') t = `<div class="row">${tb('hl', 'transparent', '清除')}${['#d6e6f7', '#eacbc8', '#e6def4', '#d6ece2', '#fde4cc', '#fbf0b8'].map(c => `<button class="sw" data-act="hl" data-k="${c}" aria-label="螢光 ${c}" style="--c:${c}"><i></i></button>`).join('')}<label class="pick"><i>+</i><input type="color" data-pick="hl" value="#fbdce2" aria-label="自訂螢光色"></label></div>`;
  if (k === 'bul') t = `<div class="row">${colors(bcol, 'bcol')}</div>` + g(`<button data-act="bul" data-k="">取消</button>` + Art.BUL.map(([b, l]) => `<button data-act="bul" data-k="${b}" style="color:${bcol}">${b === 'num' ? '<b style="font-weight:400;font-size:19px">1 2 3</b>' : `<i class="bi" data-b="${b}"></i>`}<span style="color:var(--ink)">${l}</span></button>`).join(''));
  if (k === 'div') t = `<div class="row">${colors(bcol, 'bcol')}</div><div class="fl">${Object.entries(Art.DIV).map(([d, v]) => `<button data-act="dv" data-k="${d}" aria-label="${v[0]}" style="--u:1px"><span class="dv" data-d="${d}" style="--bc:${bcol};display:block"></span></button>`).join('')}</div>`;
  if (k === 'brush') t = g(Ink.BRUSH.map(([b, l]) => `<button data-act="br" data-k="${b}" aria-pressed="${tool.b === b}" style="height:74px;padding:3px"><canvas data-br="${b}" width="140" height="70" style="width:70px;height:35px"></canvas>${l}</button>`).join(''));
  if (k === 'st') t = g(Object.entries(Art.STAMPS).filter(([v]) => v !== 'bear' && !/^(px|dd)-/.test(v)).map(([v, a]) => sb(v, a[0])).join(''));
  if (k === 'px' || k === 'dd') t = g(Object.entries(Art.STAMPS).filter(([v]) => v.startsWith(k + '-')).map(([v, a]) => sb(v, a[0])).join(''));
  if (k === 'wd') t = g(Object.keys(Art.words).map(w => sb('w:' + w, w)).join(''));
  if (k === 'mood') t = g(Object.entries(Art.MOOD).map(([v, a]) => sb(v, a[0])).join(''));
  if (k === 'tape') t = g(Art.TAPES.map((n, i) => sb('t:' + i, n)).join(''), 'wide');
  if (k === 'paper') { const q = P().paper; t = `<div class="row">${PATS.map(([v, l]) => tb('pp', 'pat:' + v, l, q.pat === v)).join('')}</div><div class="row">${GRAINS.map(([v, l]) => tb('pp', 'grain:' + v, l, q.grain === v)).join('')}</div><div class="row">${TONES.map(([c, l]) => `<button class="sw" data-act="pp" data-k="tone:${c}" aria-pressed="${q.tone === c}" aria-label="${l}" style="--c:${c}"><i></i></button>`).join('')}<label class="pick"><i>+</i><input type="color" data-pick="tone" value="${hex(q.tone)}" aria-label="自訂紙張顏色"></label><button class="tb" data-act="ppall">套用到整篇</button></div>`; }
  T.innerHTML = `<div class="row">${r}</div>${t ? `<div class="tray">${t}</div>` : ''}`; $('.row', T).scrollLeft = sl;
  $$('canvas[data-br]', T).forEach(c => { const x = c.getContext('2d'), p = []; for (let i = 0; i <= 30; i++) p.push(8 + i * 1.8, 17 - Math.sin(i / 4.5) * 9, .25 + .6 * Math.sin(i / 30 * 3.14)); x.scale(2, 2); Ink.draw(x, { b: c.dataset.br, c: hex(tool.c), w: /hi|water|marker|crayon/.test(c.dataset.br) ? 2.2 : 2.8, p }); });
}
function sel() { if (!ed.body.contains(document.activeElement)) ed.body.focus({ preventScroll: true }); if (range && ed.body.contains(range.startContainer)) { const s = getSelection(); s.removeAllRanges(); s.addRange(range); } else caretEnd(ed.body.lastElementChild || ed.body); }
function cmd(c, v, css) { sel(); document.execCommand('styleWithCSS', false, !!css); document.execCommand(c, false, v); touch(); }
function blocks() { sel(); norm(ed.body); const r = getSelection().getRangeAt(0); return [...ed.body.children].filter(b => r.intersectsNode(b) && !b.classList.contains('dv')); }
function suggest() {
  const S = $('.sug'); if (!S) return; const n = ed.n, tx = textOf(n), mine = evs().filter(e => e.nid === n.id), t0 = tds().filter(t => t.nid === n.id), ig = n.ig || [];
  const E = Detect.events(tx, n.date).filter(e => !ig.includes('e' + e.date + e.start) && !mine.some(m => m.date === e.date && m.start === e.start)), D = Detect.todos(tx).filter(t => !ig.includes('d' + t) && !t0.some(x => x.text === t)); const DF = n.day ? [['b', '早餐'], ['l', '午餐'], ['d', '晚餐'], ['s', '點心']].map(([k, l]) => n.day[k] ? l + ' ' + n.day[k] : '').join('\n') + '\n' : '', M0 = mns().filter(m => m.nid === n.id), M = n.kind === 'd' ? Detect.money(DF + tx).filter(m => !ig.includes('m' + m.note + m.amt) && !M0.some(x => x.src === m.note + m.amt)) : []; ed.sug = { E, D, M };
  S.innerHTML = E.map((e, i) => { const c = clash(e.date, e.start, e.end); return `<div class="sg"><div><strong>${esc(e.title)}</strong><small class="${c ? 'hit' : ''}">${md(e.date)}（${wd(e.date)}）${when(e)}${c ? '，和「' + esc(c.title.slice(0, 8)) + '」撞期' : ''}</small></div><button class="btn" data-act="book1" data-i="${i}">預約</button><button class="ic" data-act="bookx" data-i="${i}" aria-label="修改後再預約">${IC.edit}</button><button class="ic" data-act="ign" data-k="e${esc(e.date + e.start)}" aria-label="忽略">${IC.x}</button></div>`; }).join('') + D.map((t, i) => `<div class="sg" style="background:var(--card)"><div><small>待辦</small><strong>${esc(t)}</strong></div><button class="btn p3" data-act="todo1" data-i="${i}">加入</button><button class="ic" data-act="ign" data-k="d${esc(t)}" aria-label="忽略">${IC.x}</button></div>`).join('') + M.map((m, i) => `<div class="sg" style="background:var(--card)"><span class="mi" style="color:#cf7f80">${cArt(guess(m.note))}</span><div><small>記帳 ${$$$(m.amt)}</small><strong>${esc(m.note)}</strong></div><button class="btn p2" data-act="mon1" data-i="${i}">記帳</button><button class="ic" data-act="ign" data-k="m${esc(m.note + m.amt)}" aria-label="忽略">${IC.x}</button></div>`).join('');
  const c = $('#cnt'), k = mine.length + t0.filter(t => !t.done).length; c.textContent = k; c.hidden = !k;
}
function planDlg() { const n = ed.n, e = evs().filter(e => e.nid === n.id).sort((a, b) => a.date.localeCompare(b.date)), t = sortTd(tds().filter(t => t.nid === n.id)); dlg(`<div class="box" data-plan><h2>這篇的行程與待辦</h2>${e.map(x => evRow(x.date, x)).join('') || '<p class="none">還沒有行程。寫下「下次會議下週三下午兩點」這類句子，就會出現預約按鈕。</p>'}<div class="acts" style="margin-bottom:14px"><button class="btn" data-act="newev" data-nid="${esc(n.id)}">${IC.plus}新增行程</button></div>${t.map(tdRow).join('')}${tdForm(n.id)}<div class="acts"><button class="btn p3" data-act="close">關閉</button></div></div>`); }
async function recog() {
  if (!ed.ink.length) return toast('這一頁還沒有手寫內容'); const n = ed.n, p = P(), c = document.createElement('canvas'); c.width = 1080; c.height = 1530; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 1080, 1530); x.scale(1.5, 1.5); ed.ink.forEach(s => Ink.draw(x, s));
  dlg('<div class="box"><h2>正在辨識手寫…</h2><p>第一次使用會先詢問你是否同意，會用到你自己的 Claude 用量。</p></div>');
  try {
    const b = await new Promise(r => c.toBlob(r, 'image/png')), j = await AI.json('圖片是一頁手寫筆記，主要是繁體中文。請逐行轉成文字，保留換行，不要補充或猜測沒寫的內容，忽略塗鴉與圖案。只回覆 JSON：{"text":"第一行\\n第二行"}', { images: [b] });
    p.ht = String(j.text || '').slice(0, 6000); Store.put(n); if (V.v !== 'ed' || ed.n !== n) return close(); suggest();
    dlg(`<div class="box"><h2>辨識結果</h2><textarea id="ht" rows="8" aria-label="辨識結果">${esc(p.ht)}</textarea><p class="none">找到 ${ed.sug.E.length} 個可預約的時間、${ed.sug.D.length} 個待辦，會顯示在紙張上方。</p><div class="acts"><button class="btn" data-act="hins">插入成打字內容</button><button class="btn p3" data-act="hkeep">只用來找行程</button></div></div>`);
  } catch (e) { close(); toast(e.code === 'rate_limited' ? '目前用量已達上限，請晚點再試' : e.code === 'not_granted' ? '沒有取得同意，手寫內容沒有送出' : '這次沒有辨識成功，請再試一次'); }
}

/* 錄音 */
const recsOf = id => Store.list('r').filter(r => r.nid === id).sort((a, b) => b.at - a.at); let AU = null;
function recDlg() {
  const n = ed.n, on = Rec.on, l = recsOf(n.id);
  dlg(`<div class="box" data-recs><h2>錄音</h2><div class="acts" style="margin-top:0"><button class="btn" data-act="recgo" ${on ? 'disabled' : ''}>${IC.mic}開始錄音</button><button class="btn p2" data-act="sttgo" ${on ? 'disabled' : ''}>${IC.edit}邊說邊打字</button></div>
  <p class="none">「開始錄音」會存下聲音，可以邊聽邊補筆記。「邊說邊打字」會把說的話直接寫進這篇筆記，不留聲音。兩個一次用一個。錄音時請讓畫面保持開著。</p>
  ${l.map(r => { const d = new Date(r.at); return `<div class="rc" data-id="${esc(r.id)}"><button class="ic" data-act="rplay" data-id="${esc(r.id)}" aria-label="播放">${IC.play}</button><div><div class="rh"><span>${d.getMonth() + 1}/${d.getDate()} ${pad(d.getHours())}:${pad(d.getMinutes())}</span><span class="rt">0:00 / ${Rec.fmt(r.dur)}</span></div><input class="rs" type="range" min="0" max="${+r.dur}" step="1" value="0" aria-label="播放位置" data-id="${esc(r.id)}">${(r.marks || []).length ? `<div class="rm">${r.marks.map((m, i) => `<button data-act="rjump" data-id="${esc(r.id)}" data-k="${+m}">標記${i + 1} ${Rec.fmt(m)}</button>`).join('')}</div>` : ''}</div><button class="ic" data-act="rdown" data-id="${esc(r.id)}" aria-label="下載錄音">${IC.down}</button><button class="ic" data-act="rdel" data-id="${esc(r.id)}" aria-label="刪除錄音">${IC.trash}</button></div>`; }).join('') || '<p class="none">這篇還沒有錄音。</p>'}
  <div class="acts"><button class="btn p3" data-act="close">關閉</button></div></div>`); auUi();
}
function auUi() { $$('.rc').forEach(x => { const me = AU && AU.id === x.dataset.id, r = Store.get(x.dataset.id); $('.ic', x).innerHTML = me && !AU.a.paused ? IC.pause : IC.play; if (me && r) { $('.rt', x).textContent = Rec.fmt(AU.a.currentTime) + ' / ' + Rec.fmt(r.dur); if (!AU.drag) $('.rs', x).value = AU.a.currentTime; } }); }
async function auLoad(id) {
  if (AU && AU.id === id) return AU; if (AU) { AU.a.pause(); URL.revokeObjectURL(AU.u); AU = null; }
  const r = Store.get(id), a = new Audio(), buf = await Store.getAudio(r).catch(() => null); if (!buf) { toast('這段錄音還沒同步到這台裝置，請稍後再試'); return null; }
  const u = URL.createObjectURL(new Blob([buf], { type: r.mime })); a.src = u; AU = { id, a, u }; for (const e of ['play', 'pause', 'ended', 'timeupdate']) a.addEventListener(e, auUi); a.addEventListener('error', () => toast('這台裝置無法播放這段錄音')); return AU;
}
async function auPlay(id, at) { const x = await auLoad(id); if (!x) return; if (at == null && !x.a.paused) return x.a.pause(); try { if (at != null) x.a.currentTime = at; await x.a.play(); } catch (_) { toast('請再按一次播放'); } }
Rec.hooks = {
  ui: s => { const b = $('#rec'); b.hidden = !s; if (!s) return; if (b.dataset.k !== s.kind) { b.dataset.k = s.kind; b.innerHTML = `<i></i><b></b><span></span>${s.kind === 'rec' ? '<button data-act="rmark">標記重點</button>' : ''}<button data-act="rstop">停止</button>`; } $('b', b).textContent = s.t; $('span', b).textContent = s.kind === 'rec' ? (s.marks ? `已標記 ${s.marks} 處` : '錄音中') : s.part || '請開始說話'; },
  saved: d => { $('#rec').dataset.k = ''; if (V.v === 'ed' && ed.n.id === d.nid) recDlg(); toast(`已存下 ${Rec.fmt(d.dur)} 的錄音`); }, end: () => { $('#rec').dataset.k = ''; toast('已停止語音輸入'); },
  text: (nid, t) => {
    const n = Store.get(nid); if (!n) return; const v = document.createElement('div'); v.textContent = t; const last = n.pages.length - 1;
    if (V.v === 'ed' && ed.n === n && ed.i === last) { norm(ed.body); const e = ed.body.lastElementChild; if (e && !e.textContent.trim() && !e.classList.contains('dv')) e.replaceWith(v); else ed.body.append(v); touch(); $('.desk').scrollTop = v.offsetTop - 100; }
    else { const p = n.pages[last]; p.html = clean(p.html + v.outerHTML); Store.put(n); if (V.v === 'ed' && ed.n === n) suggest(); }
  },
  fail: k => { if (!window.claude) k = k === 'app' ? 'sr' : k === 'denied' ? 'off' : k; const kb = '也可以在「打字」模式點一下紙張，再按 iPad 鍵盤上的麥克風，直接用說的輸入。'; dlg(`<div class="box"><h2>${k === 'ask' ? '需要麥克風權限' : '目前不能使用麥克風'}</h2><p>${{ app: '在 Claude App 裡無法使用麥克風。請用 Safari 打開 claude.ai，再從那裡開啟這個手帳。', ask: '如果剛剛按了允許，畫面會重新整理，請再按一次錄音。如果沒有看到詢問，請到 iPad「設定」的 Safari 裡確認麥克風已允許 claude.ai。', denied: '麥克風目前是關閉的。請在這個手帳的權限選單，以及瀏覽器的網站設定裡允許麥克風。', none: '找不到麥克風，請確認裝置或藍牙耳機的連線。', sr: '這個開啟方式不支援語音辨識，錄音功能不受影響。', off: '麥克風沒有開啟。請在詢問時按「允許」，或到 iPad「設定」裡的 Safari，把麥克風改為允許。', net: '語音辨識需要網路，請確認連線後再試。' }[k]}</p><p style="margin-top:10px">${kb}</p><div class="acts"><button class="btn" data-act="close">知道了</button></div></div>`); }
};

/* 貼紙操作 */
let dg = null, bkF = null;
document.addEventListener('pointerdown', e => {
  const L = e.target.closest('.lay'); if (!L || V.v !== 'ed' || ed.mode !== 'stamp' || !ed.sh.contains(L)) return;
  const r = L.getBoundingClientRect(), k = 720 / r.width, x = (e.clientX - r.left) * k, y = (e.clientY - r.top) * k, s = e.target.closest('.sk');
  if (!s) { dg = { t: 'new', x, y, cx: e.clientX, cy: e.clientY }; return; }
  e.preventDefault(); const j = +s.dataset.j, o = P().st[j], h = e.target.closest('.hdl'); mark();
  dg = { t: h ? 'z' : 'm', j, k, r, ox: o.x - x, oy: o.y - y, w: o.w, ro: o.r || 0, d0: Math.hypot(x - o.x, y - o.y), a0: Math.atan2(y - o.y, x - o.x), mv: false }; if (ed.sel !== j) { ed.sel = j; ed.tray = ''; lay(L, P(), j); tools(); }
  try { L.setPointerCapture(e.pointerId); } catch (_) { }
});
document.addEventListener('pointermove', e => {
  if (!dg || dg.t === 'new' || V.v !== 'ed') return; const o = P().st[dg.j], n = $(`.sk[data-j="${dg.j}"]`, ed.sh), x = (e.clientX - dg.r.left) * dg.k, y = (e.clientY - dg.r.top) * dg.k; if (!o || !n) return; dg.mv = true;
  if (dg.t === 'm') { o.x = Math.max(0, Math.min(720, x + dg.ox)); o.y = Math.max(0, Math.min(1020, y + dg.oy)); n.style.left = o.x / 7.2 + '%'; n.style.top = o.y / 10.2 + '%'; }
  else { o.w = Math.max(36, Math.min(620, dg.w * Math.hypot(x - o.x, y - o.y) / dg.d0)); let a = dg.ro + (Math.atan2(y - o.y, x - o.x) - dg.a0) * 57.296; if (Math.abs(a % 90) < 4) a = Math.round(a / 90) * 90; o.r = a; n.style.setProperty('--w', o.w); n.style.setProperty('--ro', a + 'deg'); }
});
document.addEventListener('pointerup', e => {
  if (!dg) return; const d = dg; dg = null; if (V.v !== 'ed') return;
  if (d.t === 'new') { if (Math.hypot(e.clientX - d.cx, e.clientY - d.cy) > 9) return; mark(); const p = P(); if (ed.sel >= 0) { H().u.pop(); ed.sel = -1; } else { (p.st = p.st || []).push({ k: stamp.k, x: d.x, y: d.y, w: stamp.k[0] === 't' ? 260 : stamp.k === 'n' ? 190 : stamp.k[0] === 'w' ? 118 : 92, r: stamp.k[0] === 'n' ? 0 : Math.round(Math.random() * 16 - 8), c: stamp.c, ...(stamp.k === 'n' ? { txt: '便利貼' } : {}) }); if (stamp.k === 'n') ed.sel = p.st.length - 1; ed.tray = ''; Store.put(ed.n); } lay($('.lay', ed.sh), p, ed.sel); tools(); }
  else if (d.mv) Store.put(ed.n); else H().u.pop();
});
document.addEventListener('pointercancel', () => { if (dg && dg.mv) Store.put(ed.n); dg = null; });

/* ---------- 翻書 ---------- */
let B = null;
function book() {
  const l = nts().filter(n => !V.bf || n.kind === V.bf).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)), F = [{ k: 'cover' }], ix = [], HS = new Set([...evs(), ...tds()].map(x => x.nid).filter(Boolean));
  for (const n of l) { ix.push({ d: n.date, f: F.length, id: n.id }); n.pages.forEach((_, i) => F.push({ k: 'page', n, i })); if (HS.has(n.id)) F.push({ k: 'sum', n }); }
  if (F.length % 2 === 0) F.push({ k: 'end' }); F.forEach((f, i) => f.no = i);
  const at = V.bk ? Math.max(0, F.findIndex(f => f.n && f.n.id === V.bk && (f.i || 0) === (V.bp || 0))) : B ? Math.min(B.f, F.length - 1) : 0; V.bk = ''; B = { F, ix: ix.filter((x, i) => !i || x.d !== ix[i - 1].d), f: at, busy: false, n: l.length };
  $('#main').innerHTML = `<div class="bk"><div class="find"><div class="seg">${[['', '全部'], ['m', '會議'], ['d', '日常']].map(([k, t]) => `<button data-act="bf" data-k="${k}" aria-pressed="${V.bf === k}">${t}</button>`).join('')}</div></div><div class="stage" tabindex="0" aria-label="筆記本，左右滑動或用方向鍵翻頁"><div class="vol"></div></div><div class="bn"><button class="btn p3" data-act="flip" data-k="-1">${IC.back}上一頁</button><span id="bno" aria-live="polite"></span><button class="btn p3" data-act="flip" data-k="1">下一頁${IC.next}</button><button class="btn" id="bed" data-act="bedit">${IC.edit}編輯</button></div></div>`; layout();
}
function layout() {
  const s = $('.stage'); if (!s) return; const w = s.clientWidth, h = s.clientHeight, two = w > 620 && w > h * 1.12, pw = Math.floor(Math.min((h - 30) * 720 / 1020, two ? (w - 140) / 2 : w - 92)); B.two = two; B.pw = pw; B.sz = w + 'x' + h;
  const v = $('.vol'); v.style.width = pw * (two ? 2 : 1) + 'px'; v.style.height = Math.round(pw * 1020 / 720) + 'px'; v.style.marginRight = two ? '52px' : '46px'; if (two && B.f % 2) B.f++; if (B.f >= B.F.length) B.f = B.F.length - 1; spread();
}
/* 雙頁：B.f 永遠是右頁（偶數）；單頁：B.f 就是目前頁 */
function face(f, side) {
  const d = el(`<div class="face ${side}"></div>`); if (!f) return d; const n = f.n;
  if (f.k === 'cover') d.append(el(`<div class="cover">${icoOf()[0] === 'bunny' ? `<img class="cvp" src="${CVP()}" alt="">` : `<div class="art" style="color:${icoOf()[1]}">${spr(icoOf()[0])}</div>`}<h2>${esc(appName())}</h2><p>${B.n ? B.n + ' 篇記錄' : '還沒有筆記'}</p></div>`));
  if (f.k === 'end') d.append(el(`<div class="sum" style="display:grid;place-content:center;justify-items:center;color:#9fb7cc"><div style="width:90px">${Art.sticker('cloud')}</div></div>`));
  if (f.k === 'page') { const sh = makeSheet(n, f.i, false); $('.pn', sh).textContent = f.no; d.append(sh); requestAnimationFrame(() => inkTo(sh, n, f.i, 1100)); }
  if (f.k === 'sum') { const e = evs().filter(e => e.nid === n.id).sort((a, b) => a.date.localeCompare(b.date)), t = sortTd(tds().filter(t => t.nid === n.id)); d.append(el(`<div class="sum"><h2>${esc(nTitle(n))}</h2><p>${esc(n.date.replace(/-/g, '/'))} 的行程與待辦</p>${e.length ? '<h3>行程</h3>' + e.map(x => evRow(x.date, x)).join('') : ''}${t.length ? '<h3>待辦</h3>' + t.map(tdRow).join('') : ''}<div class="ft" style="line-height:28px;height:32px;font-size:13px;padding:0 9%"><span></span><span>${f.no}</span></div></div>`)); }
  return d;
}
function spread() {
  const v = $('.vol'), { F, f, two, pw } = B, L = two && F[f - 1]; v.replaceChildren(el(`<div class="cov" style="${two && !L ? `left:${pw - 4}px` : ''}"></div>`)); $$('.leaf', v).forEach(x => x.remove());
  if (two) { const a = el(`<div class="half lf" style="left:0;width:${pw}px;${L ? '' : 'background:none'}"></div>`); if (L) a.append(face(L, 'L')); v.append(a); }
  const b = el(`<div class="half rt" style="left:${two ? pw : 0}px;width:${pw}px;background:none"></div>`); b.append(face(F[f], 'R')); v.append(b);
  if (f < F.length - 1) v.append(el('<div class="stk" style="right:-6px"></div>')); if (L) v.append(el('<div class="stk" style="left:-6px"></div>'));
  const cur = F[f], cd = cur.n ? cur.n.date : L && L.n ? L.n.date : '';
  v.append(el(`<div class="idx" aria-label="日期索引">${B.ix.map((x, i) => `<button data-act="jump" data-k="${x.f}" style="--tc:${['#d5dfe4', '#e6d0cb', '#d8d2dc', '#d3dccd', '#ead5c3', '#e6dcc0'][i % 6]}" ${x.d === cd ? 'aria-current="true"' : ''}>${md(x.d)}</button>`).join('')}</div>`)); const c = $('.idx [aria-current]', v); if (c) c.parentNode.scrollTop = c.offsetTop - 120;
  $('#bno').textContent = f === 0 ? '封面' : two ? `${f - 1}–${f} / ${F.length - 1}` : `${f} / ${F.length - 1}`; $('#bed').style.visibility = cur.n || (L && L.n) ? 'visible' : 'hidden';
}
function leaf(dir) {
  const { F, f, two, pw } = B, st = two ? 2 : 1, t = f + dir * st; if (t < 0 || t >= F.length || B.busy) return null; B.busy = true; const v = $('.vol'), lf = el(`<div class="leaf" style="left:${two ? pw : 0}px;width:${pw}px"></div>`), nx = dir > 0;
  const fr = face(F[nx ? f : t], 'R'), bk = two ? face(F[nx ? t - 1 : f - 1], 'L') : el('<div class="face L"></div>'); bk.classList.add('bkf'); const s1 = el('<div class="shade"></div>'), s2 = s1.cloneNode(); fr.append(s1); bk.append(s2); lf.append(fr, bk);
  if (nx) $('.rt', v).replaceChildren(face(F[t], 'R')); else if (two) { const h = $('.lf', v); h.replaceChildren(); if (F[t - 1]) h.append(face(F[t - 1], 'L')); else h.style.background = 'none'; }
  if (nx) $('.cov', v).style.left = ''; v.append(lf); let q = 0;
  const put = p => { q = p; const a = -180 * (nx ? p : 1 - p); lf.style.transform = `translateZ(1px) rotateY(${a}deg)`; const k = Math.sin(-a * Math.PI / 180); s1.style.opacity = s2.style.opacity = k * .26; if (!two) lf.style.opacity = a < -100 ? Math.max(0, 1 - (-a - 100) / 50) : 1; }; put(0);
  const end = ok => { const from = q, to = ok ? 1 : 0, t0 = performance.now(), D = calm ? 1 : 620 * Math.max(.35, Math.abs(to - from)); const go = n => { if (!lf.isConnected) return; const k = Math.min(1, (n - t0) / D), z = k < .5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k); put(from + (to - from) * z); if (k < 1) return requestAnimationFrame(go); if (ok) B.f = t; B.busy = false; spread(); }; requestAnimationFrame(go); };
  return { put, end };
}
const flip = d => { const l = leaf(d); if (l) l.end(true); };
let sw = null;
document.addEventListener('pointerdown', e => { if (V.v === 'book' && e.target.closest('.stage') && !e.target.closest('button') && !B.busy) sw = { x: e.clientX, y: e.clientY, t: e.timeStamp, id: e.pointerId }; });
document.addEventListener('pointermove', e => { if (!sw || e.pointerId !== sw.id) return; const dx = e.clientX - sw.x; if (!sw.l) { if (Math.abs(dx) < 9 || Math.abs(dx) < Math.abs(e.clientY - sw.y)) return; sw.d = dx < 0 ? 1 : -1; sw.l = leaf(sw.d); if (!sw.l) { sw = null; return; } } sw.p = Math.max(0, Math.min(1, -dx * sw.d / (B.pw * (B.two ? 1.7 : 1)))); sw.l.put(sw.p); });
const swEnd = e => { if (!sw || e.pointerId !== sw.id) return; const s = sw; sw = null; if (s.l) s.l.end(e.type === 'pointerup' && (s.p > .3 || (s.p > .04 && e.timeStamp - s.t < 320))); };
document.addEventListener('pointerup', swEnd); document.addEventListener('pointercancel', swEnd);
let rt; addEventListener('resize', () => { if (V.v !== 'book') return; clearTimeout(rt); rt = setTimeout(() => { const s = $('.stage'); if (s && B.sz !== s.clientWidth + 'x' + s.clientHeight) { B.busy = false; layout(); } }, 120); });

/* ---------- 範例 ---------- */
function demo() {
  const T = today(), m = newNote('m'), d = newNote('d'), li = (b, t, c) => `<div class="li" data-b="${b}" style="--bc:${c}">${t}</div>`, dv = (k, c) => `<div class="dv" data-d="${k}" contenteditable="false" style="--bc:${c}">\u200b</div>`;
  Object.assign(m, { title: '春季企劃會議（範例）', time: '10:00', end: '11:00', place: '二樓會議室', people: '小美、阿哲', font: look() === 'sketch' ? 'Iansui' : 'Cubic 11' });
  m.pages[0].paper = { pat: 'grid', tone: '#eef4fa', grain: 'fine' }; m.pages[0].html = `<div><font size="5">今天的討論</font></div>${li('heart', '主視覺走淺霧藍，搭配<span style="background-color:#eacbc8">一點點粉色</span>', '#cc8f89')}${li('heart', '印章集點活動先做三款試印', '#cc8f89')}${li('heart', '預算維持不變', '#cc8f89')}${dv('hearts', '#cc8f89')}<div><font size="5">決議</font></div>${li('check', '選定紙材', '#2d6a9e').replace('class="li"', 'class="li" data-done="1"')}${li('check', '更新時程表', '#2d6a9e')}${dv('lace', '#9fc0de')}<div>下次會議時間是下週三下午兩點半，地點在三樓會議室</div><div>請小美準備樣品照片</div><div><br></div>`;
  m.pages[0].st = [{ k: 't:1', x: 590, y: 24, w: 250, r: -4, c: '#e0aaa5' }, { k: 'w:重要', x: 620, y: 510, w: 118, r: -10, c: '#a8505c' }, { k: PF() + 'bunny', x: 598, y: 868, w: 122, r: 6, c: '#e0aaa5' }, { k: 'n', x: 200, y: 850, w: 200, r: -4, c: '#f0e2bd', txt: '記得帶色票！' }];
  const wave = (b, c, w, x, y, len, a, f) => { const p = []; for (let i = 0; i <= 60; i++) p.push(x + i * len / 60, y + Math.sin(i / f) * a, .3 + .5 * Math.sin(i / 60 * 3.14)); return { b, c, w, p }; };
  Store.setInk(m, m.pages[0], [wave('hi', '#eacbc8', 4, 48, 610, 560, 1, 9), wave('star', '#cbaa62', 5, 330, 930, 170, 18, 7), wave('rainbow', '#a9c0d6', 5, 330, 780, 180, 16, 6)]);
  Object.assign(d, { title: '今天的小日子（範例）', font: look() === 'sketch' ? 'Iansui' : 'Cubic 11', day: { mood: 'm1', sky: 'cloud', cup: 5, b: '蛋餅、豆漿', l: '番茄牛肉麵', d: '咖哩飯', s: '草莓蛋糕' } });
  d.pages[0].html = `${li('flower', '早上散步二十分鐘，風很舒服', '#cc8f89')}${li('flower', '下午整理書桌，找到去年的貼紙', '#cc8f89')}${dv('vine', '#7fb5a0')}<div>晚上看完一部老電影，結局很暖。</div>`;
  d.pages[0].st = [{ k: PF() + 'berry', x: 612, y: 690, w: 104, r: 8, c: '#cf7f80' }, { k: PF() + 'coffee', x: 500, y: 770, w: 118, r: -6, c: '#c9a58c' }, { k: 'w:好吃', x: 616, y: 850, w: 104, r: 10, c: '#a8505c' }, { k: 't:2', x: 130, y: 18, w: 240, r: 3, c: '#9fc0de' }];
  Store.put(d); Store.saveInk(m, m.pages[0]); cards(); toast('已放入兩篇範例，打開會議那篇試試「預約」');
}

/* ---------- 事件 ---------- */
const again = () => { if (!$('#dlg').hidden && $('[data-plan]')) planDlg(); if (V.v === 'ed') suggest(); else if (V.v === 'book') { if (!B.busy) spread(); } else { const y = $('#main').scrollTop; render(); $('#main').scrollTop = y; } };
const setSave = () => { set.id = 'settings'; set.t = 's'; Store.put(set); };
function useColor(act, c) {
  if (act === 'ink') { tool.c = c; if (/^(er|del)$/.test(tool.b)) tool.b = 'pen'; cache.set('tool', tool); }
  if (act === 'tcol') { tcol = c; cmd('foreColor', c); }
  if (act === 'hl') cmd('hiliteColor', c, true);
  if (act === 'bcol') { bcol = c; if (range) blocks().forEach(b => b.classList.contains('li') && b.style.setProperty('--bc', c)); touch(); }
  if (act === 'stc') { stamp.c = c; cache.set('stamp', stamp); }
  if (act === 'skc') { mark(); P().st[ed.sel].c = c; Store.put(ed.n); lay($('.lay', ed.sh), P(), ed.sel); }
  if (act === 'tone') { P().paper.tone = c; repaper(); }
}
function repaper() { const p = P(); cache.set('paper-' + ed.n.kind, p.paper); const a = $('.paper', ed.sh); a.dataset.pat = p.paper.pat; a.style.setProperty('--tone', hex(p.paper.tone, '#ffffff')); a.style.setProperty('--gr', p.paper.grain === 'none' ? 'none' : `var(--g-${p.paper.grain})`); Store.put(ed.n); }
const A = {
  onone: d => { const x = otOf(d.d); if (x && x.m) return otDlg(d.d, false); if (!x) otSave(d.d, {}); else { Store.del(x); again(); toast('已取消'); } },
  oedit: d => { if (d.d <= today()) otDlg(d.d, d.k ? true : undefined); }, okind: d => { of.over = !!+d.k; otUi(); }, oway: d => { of.way = d.k; otUi(); }, oq: d => { if (!$('#o-s').value) $('#o-s').value = '18:00'; const [h, m] = $('#o-s').value.split(':').map(Number), n = (h * 60 + m + +d.k) % 1440; $('#o-e').value = pad(Math.floor(n / 60)) + ':' + pad(n % 60); otUi(); },
  odel: () => { const x = of.x; Store.del(x); close(); again(); toast('已刪除', '復原', () => { delete x.del; Store.put(x); again(); }); },
  oshift: d => { const [y, m] = V.om.split('-').map(Number), x = new Date(y, m - 1 + +d.k, 1), t = $('#main').scrollTop; V.om = x.getFullYear() + '-' + pad(x.getMonth() + 1); ot(); $('#main').scrollTop = t; },
  olim: () => dlg(`<form class="box" data-form="otlim"><h2>每月加班上限</h2><label>小時<input id="ol" inputmode="decimal" autocomplete="off" value="${+set.otl || ''}" placeholder="例如：40"></label><p class="none">用到八成時會提醒你。清空就不提醒。</p><div class="acts"><button class="btn">儲存</button><button type="button" class="btn p3" data-act="close">取消</button></div></form>`),
  ocsv: () => { const q = s => `"${String(s ?? '').replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`; save(`加班-${V.om}.csv`, '\ufeff' + [['日期', '星期', '狀態', '開始', '結束', '時數', '計算方式', '備註'], ...ots().filter(x => x.d.startsWith(V.om)).sort((a, b) => a.d.localeCompare(b.d)).map(x => [x.d, wd(x.d), x.m ? '加班' : '準時下班', x.s, x.e, x.m ? Math.round(x.m / 60 * 100) / 100 : 0, x.m ? OWAY.find(w => w[0] === (x.way || ''))[1] : '', x.note])].map(r => r.map(q).join(',')).join('\r\n')); },
  settings: setDlg, close, home: () => go(V.from || 'cards'),
  theme: d => { set.theme = d.k; theme(); setSave(); setDlg(); }, finger: () => { dev.finger = !dev.finger; cache.set('dev', dev); V.v === 'ed' ? tools() : setDlg(); },
  icsall: () => evs().length ? save('手帳行程.ics', ics(evs())) : toast('還沒有行程可以匯出'), ics1: () => save('行程.ics', ics([form.e])),
  backup: async () => {
    toast('正在準備備份…'); if (window.claude) return save(`手帳備份-${today()}.json`, await mkBackup(true));
    const j = await mkBackup(true, true), f = new File([j], `手帳備份-${today()}.json`, { type: 'application/json' }), cs = navigator.canShare && navigator.canShare({ files: [f] }) && navigator.maxTouchPoints > 0; bkF = f;
    dlg(`<div class="box"><h2>備份準備好了</h2><p>大小 ${(f.size / 1048576).toFixed(1)} MB，筆記、照片、錄音、記帳和兔兔都在裡面。${JSON.parse(j.slice(-20).includes('"cut":1') ? 'true' : 'false') ? '錄音太多，較舊的沒有放進來，請另外下載。' : ''}</p>${cs ? '<p style="margin-top:8px">按「存到雲端或檔案」，再選 Google 雲端硬碟（要先裝好雲端硬碟 App）。</p>' : ''}<div class="acts">${cs ? '<button class="btn" data-act="bkshare">存到雲端或檔案</button>' : ''}<button class="btn ${cs ? 'p3' : ''}" data-act="bkdown">下載到這台裝置</button><button class="btn p3" data-act="close">取消</button></div></div>`);
  }, bkshare: async () => { try { await navigator.share({ files: [bkF], title: '手帳備份' }); set.bk = today(); setSave(); close(); toast('備份完成'); } catch (e) { if (e.name !== 'AbortError') toast('這裡不能直接分享，請改按下載'); } }, bkdown: () => { save(bkF.name, bkF); set.bk = today(); setSave(); close(); }, gdrive: () => gdSave(true), gdauto: () => { set.gdw = set.gdw ? 0 : 1; setSave(); setDlg(); if (set.gdw && !set.gdt) gdSave(true); },
  new: d => { const n = newNote(d.k, d.d || today()); Store.put(n); V.from = V.v; open(n.id); }, open: d => { const id = d.id; if (!$('#dlg').hidden) close(); if (V.v !== 'ed') V.from = V.v; open(id); }, demo,
  petsw: () => { set.nopet = set.nopet ? 0 : 1; setSave(); petUi(); setDlg(); }, qx: () => { V.q = ''; $('#q').value = ''; noteGrid(); }, more: () => { noteGrid.n += 24; const y = $('#main').scrollTop; noteGrid(); $('#main').scrollTop = y; }, ico: d => { set.icon = d.k; brand(); setSave(); const y = $('#dlg .box').scrollTop; setDlg(); $('#dlg .box').scrollTop = y; if (V.v === 'book') again(); }, look: d => { set.look = d.k; theme(); setSave(); if (V.v !== 'ed') again(); petUi(); if (!$('#dlg').hidden) setDlg(); }, newev: d => evDlg({ title: '', date: V.v === 'cal' ? V.d : today(), start: d.t || '10:00', end: plus(d.t || '10:00', 60), place: '', memo: '', rep: '', color: EVC[0], nid: d.nid || '' }, true),
  ev: d => { const e = Store.get(d.id); if (e) { evDlg(e, false, null, d.d); } }, evnote: d => { const e = Store.get(d.id); if (e) openEvNote(e, d.d || e.date); }, evn2: () => { const { e, day } = form; openEvNote(e, day); }, evc: (d, b) => { form.color = d.c; $$('.sw', b.parentNode).forEach(x => x.setAttribute('aria-pressed', x === b)); },
  catnew: d => catDlg(d.k, null, catFrom(d.k)), catedit: d => { const { k, back } = cf, c = (set.cats || []).find(c => c.id === d.id && c.k === k) || cf.BI.find(c => c.id === d.id); if (!c) return; if (c.bi && c.del) { delete c.del; setSave(); catDlg(k, null, back); return toast(`已放回「${c.name}」`); } catDlg(k, c, back); }, catback: () => { const b = cf.back; b(); }, catc: d => { cf.c = d.c; cUi(); }, cati: d => { cf.ic = d.k; cUi(); }, catdel: () => { const { cur, back } = cf; cur.del = 1; set.cats = [...(set.cats || []).filter(c => c !== cur), cur]; setSave(); back(); if (mf && !cats(mf.k).some(c => c[0] === mf.cat)) { mf.cat = cats(mf.k)[0][0]; mUi(); } toast(`已${cur.bi ? '收起' : '刪除'}「${cur.name}」，之前的紀錄會保留`, '復原', () => { delete cur.del; setSave(); mf ? mUi() : form && eics(); }); },
  hadd: () => kDlg({ id: uid('h'), t: 'h', name: '', ic: 'star', c: '#cf7f80', log: {}, at: Date.now() }, true), hedit: d => { const h = Store.get(d.id); if (h) kDlg(h, false); }, hpre: d => { if (!$('#dlg').hidden) close(); const p = PRE[+d.k]; Store.put({ id: uid('h'), t: 'h', name: p[0], ic: p[1], c: p[2], log: {}, at: Date.now(), days: [], au: p[3] || '' }); habit(); toast(p[3] === 'd' ? '已新增，寫今天的日常就會自動蓋章' : p[3] === 'm' ? '已新增，記一筆帳就會自動蓋章' : `已新增「${p[0]}」，點一下就能蓋章`); }, hck: d => hck(d.id, d.d), hsel: d => { V.hi = d.id; const y = $('#main').scrollTop; habit(); $('#main').scrollTop = y; }, hmon: d => { const [y, m] = V.hm.split('-').map(Number), x = new Date(y, m - 1 + +d.k, 1); V.hm = x.getFullYear() + '-' + pad(x.getMonth() + 1); const t = $('#main').scrollTop; habit(); $('#main').scrollTop = t; },
  cadd: () => kDlg({ id: uid('c'), t: 'c', name: '', d: iso(add(new Date(), 7)), rep: '', ic: '', c: '' }, true), cedit: d => { const c = Store.get(d.id); if (c) kDlg(c, false); }, kc: d => { kf.c = d.c; kf.cs = 1; kUi(); }, ki: d => { kf.ic = d.k; kUi(); }, kd: d => { const k = +d.k; kf.days = kf.days.includes(k) ? kf.days.filter(x => x !== k) : [...kf.days, k]; if (!kf.days.length) kf.days = [k]; kUi(); },
  kdel: () => { const x = kf.x; close(); Store.del(x); again(); toast(`已刪除「${x.name}」`, '復原', () => { delete x.del; Store.put(x); again(); }); },
  madd: d => mDlg(mNew({ d: d.d || (V.v === 'money' && V.mm !== today().slice(0, 7) ? V.mm + '-01' : today()) }), true), medit: d => { const m = Store.get(d.id); if (m) mDlg(m, false); }, mkind: d => { mf.k = d.k; mf.cat = cats(d.k)[0][0]; mUi(); }, mcat: d => { mf.cat = d.k; mf.pick = 1; mUi(); }, mpay: d => { mf.pay = d.k; cache.set('pay', d.k); mUi(); },
  mpad: d => { const a = $('#m-amt'); a.value = d.k === '⌫' ? a.value.slice(0, -1) : (a.value + d.k).replace(/^0+(?=\d)/, '').slice(0, 9); $('#m-err').textContent = ''; },
  fadd: () => mDlg({ id: uid('f'), t: 'f', d: today(), rep: 'm', k: 'out', cat: 'home', note: '', amt: 0 }, true), fedit: d => { const f = Store.get(d.id); if (f) mDlg(f, false); },
  mdel: () => { const m = mf.m; if (m.t === 'f') { close(); Store.del(m); again(); return toast('已停止，之前記下的會保留', '復原', () => { delete m.del; Store.put(m); again(); }); } close(); Store.del(m); again(); toast('已刪除這筆記帳', '復原', () => { delete m.del; Store.put(m); again(); }); }, mshift: d => { const [y, m] = V.mm.split('-').map(Number), x = new Date(y, m - 1 + +d.k, 1); V.mm = x.getFullYear() + '-' + pad(x.getMonth() + 1); money(); },
  mbud: () => { dlg(`<form class="box" data-form="budget"><h2>每月預算</h2><label>金額（留空表示不設定）<input id="b-amt" inputmode="numeric" value="${+set.budget || ''}" autocomplete="off"></label><div class="acts"><button class="btn">儲存</button><button type="button" class="btn p3" data-act="close">取消</button></div></form>`); $('#b-amt').focus(); },
  mcsv: () => { const q = v => { v = String(v ?? ''); if (/^[=+\-@]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; }; save(`記帳-${V.mm}.csv`, '\ufeff日期,類型,分類,說明,金額,付款方式\r\n' + mns().filter(m => m.d.startsWith(V.mm)).sort((a, b) => a.d.localeCompare(b.d)).map(m => [m.d, m.k === 'in' ? '收入' : '支出', cOf(m)[1], m.note, m.amt, m.pay].map(q).join(',')).join('\r\n')); },
  mon1: d => { const m = ed.sug.M[+d.i], x = mNew({ amt: m.amt, note: m.note, cat: guess(m.note), d: ed.n.date, nid: ed.n.id, src: m.note + m.amt, pay: cache.get('pay', '現金') }); Store.put(x); Pet.earn(2, 'm:' + x.id, 5); autoHab('m'); suggest(); toast(`已記下 ${m.note} ${$$$(m.amt)}`, '復原', () => { Store.del(x); again(); }); }, eic: d => { form.ic = d.k; const t = $('#f-title'); if (!t.value.trim() && d.k !== 'none') t.value = eAll().find(x => x[0] === d.k)[1]; eics(); }, delev: () => { const e = form.e; close(); Store.del(e); again(); toast(e.rep ? '已刪除整組重複行程' : '已刪除行程', '復原', () => { delete e.del; Store.put(e); again(); }); },
  tick: d => { const t = Store.get(d.id); if (t) { t.done = t.done ? 0 : 1; Store.put(t); again(); if (t.done) { Pet.cheer(); if (!t.pd) { t.pd = 1; Store.put(t); Pet.earn(5, 't:' + t.id, 10); } } } }, deltd: d => { const t = Store.get(d.id); if (t) { Store.del(t); again(); toast('已刪除待辦', '復原', () => { delete t.del; Store.put(t); again(); }); } },
  cm: d => { V.cm = d.k; cal(); }, tod: () => { V.d = today(); cal(); }, day1: d => { V.d = d.d; const w = $('#week'), y = w && w.scrollTop; cal(); if (w) $('#week').scrollTop = y; }, shift: d => { const x = toDate(V.d), k = +d.k; V.d = V.cm === 'wk' ? iso(add(x, 7 * k)) : iso(new Date(x.getFullYear(), x.getMonth() + k, Math.min(x.getDate(), new Date(x.getFullYear(), x.getMonth() + k + 1, 0).getDate()))); cal(); },
  mode: d => { flush(); ed.mode = d.k; ed.tray = d.k === 'stamp' ? 'st' : ''; $$('.bar .seg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === d.k)); if (d.k !== 'text') document.activeElement.blur(); modeSet(); tools(); },
  tray: d => { ed.tray = ed.tray === d.k ? '' : d.k; tools(); }, undo: () => ed.mode === 'text' ? cmd('undo') : hist('u', 'r'), redo: () => ed.mode === 'text' ? cmd('redo') : hist('r', 'u'),
  fmt: d => cmd(d.k), size: d => cmd('fontSize', d.k), tcol: d => { useColor('tcol', d.c); tools(); }, hl: d => cmd('hiliteColor', d.k, true),
  font: d => { if (range && !range.collapsed && ed.body.contains(range.startContainer)) cmd('fontName', font(d.k)); else { ed.n.font = d.k; cache.set('font', d.k); $('.paper', ed.sh).style.setProperty('--pf', fam(d.k)); Store.put(ed.n); } tools(); },
  bcol: d => { useColor('bcol', d.c); tools(); }, bul: d => { blocks().forEach(b => { if (d.k && b.dataset.b !== d.k) { b.classList.add('li'); b.dataset.b = d.k; b.style.setProperty('--bc', bcol); } else { b.classList.remove('li'); delete b.dataset.b; delete b.dataset.done; } }); touch(); },
  dv: d => { const b = blocks().pop() || ed.body.lastElementChild, x = el(`<div class="dv" data-d="${d.k}" contenteditable="false" style="--bc:${bcol}">\u200b</div>`); if (b) b.after(x); else ed.body.append(x); if (!x.nextElementSibling) x.after(el('<div><br></div>')); caretEnd(x.nextElementSibling); touch(); },
  br: d => { tool.b = d.k; ed.tray = ''; cache.set('tool', tool); tools(); }, ink: d => { useColor('ink', d.c); tools(); }, wipe: () => { if (!ed.ink.length) return; mark(); ed.ink = []; Store.setInk(ed.n, P(), []); Store.saveInk(ed.n, P()); ed.repaint(); toast('已清空這頁手寫', '復原', () => hist('u', 'r')); }, recog,
  hkeep: close, hins: () => { const t = $('#ht').value; close(); norm(ed.body); if (!ed.body.textContent.trim()) ed.body.innerHTML = ''; t.split('\n').forEach(l => { const v = document.createElement('div'); if (l.trim()) v.textContent = l; else v.innerHTML = '<br>'; ed.body.append(v); }); P().ht = ''; touch(); },
  pickst: d => { stamp.k = d.k; cache.set('stamp', stamp); ed.tray = d.k === 'n' ? '' : ed.tray; tools(); toast('點紙張就能貼上'); }, stc: d => { useColor('stc', d.c); tools(); }, skc: d => { useColor('skc', d.c); tools(); },
  phf: d => { mark(); P().st[ed.sel].f = d.k; skd(); }, skdel: () => { mark(); P().st.splice(ed.sel, 1); ed.sel = -1; skd(); }, skcopy: () => { mark(); const s = P().st; s.push({ ...s[ed.sel], x: Math.min(690, s[ed.sel].x + 36), y: Math.min(990, s[ed.sel].y + 36) }); ed.sel = s.length - 1; skd(); }, sktop: () => { mark(); const s = P().st; s.push(s.splice(ed.sel, 1)[0]); ed.sel = s.length - 1; skd(); },
  pp: d => { const i = d.k.indexOf(':'); P().paper[d.k.slice(0, i)] = d.k.slice(i + 1); repaper(); tools(); }, ppall: () => { ed.n.pages.forEach(p => p.paper = { ...P().paper }); Store.put(ed.n); toast('已套用到整篇'); },
  day: d => { const y = ed.n.day; y[d.k] = y[d.k] === d.v ? '' : d.v; Store.put(ed.n); $$(`.hd [data-k=${d.k}]`, ed.sh).forEach(b => b.setAttribute('aria-pressed', b.dataset.v === y[d.k])); }, cup: d => { const y = ed.n.day; y.cup = y.cup === +d.v ? +d.v - 1 : +d.v; Store.put(ed.n); $$('.hd .cup path', ed.sh).forEach((p, j) => p.setAttribute('fill', j < y.cup ? '#9fc4e0' : '#fff')); },
  pg: d => { const i = ed.i + +d.k; if (i < 0 || i >= ed.n.pages.length) return; flush(); if (ed.sh.classList.contains('big')) settle(ed.n, ed.i); ed.i = i; mount(); if (ed.mode === 'stamp' || ed.tray === 'paper') tools(); }, addpg: () => { flush(); if (ed.sh.classList.contains('big')) settle(ed.n, ed.i); ed.n.pages.splice(ed.i + 1, 0, page(P().paper)); ed.i++; Store.put(ed.n); mount(); if (ed.mode === 'stamp') tools(); },
  delpg: () => { flush(); const n = ed.n, i = ed.i, p = n.pages.splice(i, 1)[0]; ed.i = Math.max(0, i - 1); Store.put(n); mount(); toast('已刪除這一頁', '復原', () => { n.pages.splice(i, 0, p); Store.put(n); if (V.v === 'ed' && ed.n === n) { ed.i = i; mount(); } }); },
  delnote: () => { const n = ed.n; flush(); Store.del(n); go('cards'); toast('已刪除「' + nTitle(n) + '」', '復原', () => { delete n.del; Store.put(n); again(); }); },
  plan: () => { flush(); planDlg(); }, recs: () => { flush(); recDlg(); }, recgo: () => { close(); Rec.record(ed.n.id); }, sttgo: () => { close(); if (ed.mode !== 'text') A.mode({ k: 'text' }); if (ed.i < ed.n.pages.length - 1) { flush(); ed.i = ed.n.pages.length - 1; mount(); } Rec.speak(ed.n.id); }, rstop: () => Rec.stop(), rmark: () => Rec.mark(),
  rplay: d => auPlay(d.id), rjump: d => auPlay(d.id, +d.k), rdel: d => { const r = Store.get(d.id); if (!r) return; dlg(`<div class="box"><h2>刪除這段錄音？</h2><p>長度 ${Rec.fmt(r.dur)}，刪除後無法復原。</p><div class="acts"><button class="btn warn" data-act="rdel2" data-id="${esc(r.id)}">刪除</button><button class="btn p3" data-act="recs">取消</button></div></div>`); }, rdel2: d => { const r = Store.get(d.id); if (AU && AU.id === d.id) { AU.a.pause(); AU = null; } if (r) Store.delAudio(r); recDlg(); },
  rdown: async d => { const r = Store.get(d.id), a = await Store.getAudio(r).catch(() => null), t = new Date(r.at); a ? save(`錄音-${iso(t)}-${pad(t.getHours())}${pad(t.getMinutes())}.${/mp4/.test(r.mime) ? 'm4a' : 'webm'}`, new Blob([a], { type: r.mime })) : toast('這段錄音還沒同步到這台裝置'); }, tobook: () => go('book', { bk: ed.n.id, bp: ed.i, bf: '' }),
  book1: d => { const x = bookIt(ed.sug.E[+d.i], ed.n); suggest(); toast(`已排入 ${md(x.date)}（${wd(x.date)}）${x.start}`, '復原', () => { Store.del(x); again(); }); }, bookx: d => evDlg({ rep: '', memo: '', color: EVC[1], ...ed.sug.E[+d.i], nid: ed.n.id }, true),
  todo1: d => { Store.put({ id: uid('d'), t: 'd', text: ed.sug.D[+d.i], done: 0, due: '', nid: ed.n.id }); suggest(); toast('已加入待辦'); }, ign: d => { (ed.n.ig = ed.n.ig || []).push(d.k); Store.put(ed.n); suggest(); },
  bf: d => { V.bf = d.k; B = null; book(); }, flip: d => flip(+d.k), jump: d => { if (B.busy) return; let f = +d.k; if (B.two && f % 2) f++; if (f === B.f) return; const dir = f > B.f ? 1 : -1; B.f = f - dir * (B.two ? 2 : 1); if (B.f < 0) B.f = f; else { spread(); flip(dir); return; } spread(); },
  bedit: () => { const f = B.F[B.f], x = f.n ? f : B.F[B.f - 1]; if (x && x.n) { V.from = 'book'; open(x.n.id, x.i || 0); } }
};
const skd = () => { Store.put(ed.n); lay($('.lay', ed.sh), P(), ed.sel); tools(); };
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]'); if (g) return go(g.dataset.go, { from: g.dataset.go, ...(g.dataset.go === 'cards' ? { kind: g.dataset.k } : {}) });
  const b = e.target.closest('[data-act]'); if (b) { const f = A[b.dataset.act]; if (f) f(b.dataset, b); return; }
  if (e.target.id === 'dlg') return close();
  const s = e.target.closest('[data-slot]'); if (s) { V.d = s.dataset.slot; const h = Math.floor((e.clientY - s.getBoundingClientRect().top) / 24) / 2, t = pad(Math.floor(h)) + ':' + (h % 1 ? '30' : '00'); return A.newev({ t }); }
  const l = e.target.closest('.li[data-b=check]'); if (l && V.v === 'ed' && ed.mode === 'text' && ed.body.contains(l) && e.clientX - l.getBoundingClientRect().left < 34 * ed.sh.offsetWidth / 720) { l.dataset.done ? delete l.dataset.done : l.dataset.done = '1'; touch(); }
});
document.addEventListener('mousedown', e => { if (e.target.closest('.tools') && !e.target.closest('input')) e.preventDefault(); });
document.addEventListener('selectionchange', () => { if (V.v !== 'ed' || !ed || !ed.body) return; const s = getSelection(); if (s.rangeCount && ed.body.contains(s.anchorNode)) range = s.getRangeAt(0).cloneRange(); });
document.addEventListener('input', e => {
  const t = e.target; if (V.v === 'ed' && t === ed.body) return touch();
  if (t.classList.contains('rs')) { auLoad(t.dataset.id).then(x => { if (x) x.a.currentTime = +t.value; }); return; }
  if (t.id === 'q') { V.q = t.value; return noteGrid(); }
  if (t.id === 'bw') { tool.w = +t.value; return cache.set('tool', tool); }
  if (t.id === 'ntxt') { P().st[ed.sel].txt = t.value.slice(0, 200); if (P().st[ed.sel].k === 'p') { lay($('.lay', ed.sh), P(), ed.sel); clearTimeout(ed.nt); ed.nt = setTimeout(() => Store.put(ed.n), 400); return; } $('.sk.sel', ed.sh).firstChild.nodeType === 3 ? $('.sk.sel', ed.sh).firstChild.data = t.value : $('.sk.sel', ed.sh).prepend(t.value); clearTimeout(ed.nt); ed.nt = setTimeout(() => Store.put(ed.n), 400); return; }
  if (t.dataset.f && V.v === 'ed') { const n = ed.n, k = t.dataset.f; if (k === 'date' && !t.value) return; if (k in n) n[k] = t.value; else n.day[k] = t.value; clearTimeout(ed.ht); ed.ht = setTimeout(() => { Store.put(n); suggest(); }, 400); return; }
  if (t.id === 'k-name' && kf) { if (kf.x.t === 'c' && !kf.ic) kUi(); return; }
  if (t.id === 'm-note' && mf && !mf.pick && mf.k === 'out' && t.value) { const g = guess(t.value); if (g !== 'star' && g !== mf.cat) { mf.cat = g; mUi(); } return; }
  if (t.id === 'appname') { set.name = t.value; brand(); return; }
  if (t.id === 'petname') { if (Pet.rename(t.value)) return; set.pet = t.value; Pet.info(); return; }
  if (t.id === 'thc') { set.theme = t.value; theme(); }
  if (form) { if (t.id === 'f-title') eics(); hitChk(); }
});
document.addEventListener('change', async e => {
  const t = e.target; if ((t.id === 'o-s' || t.id === 'o-e') && of) otUi(); if (t.id === 'petname') setSave(); if (t.id === 'appname') { setSave(); if (V.v === 'book') again(); } if (t.id === 'thc') { setSave(); setDlg(); }
  if (t.dataset.pick) { const c = hex(t.value); if (!PENS.includes(c) && !set.custom.includes(c) && !/tone|hl/.test(t.dataset.pick)) { set.custom = [...set.custom, c].slice(-12); setSave(); } useColor(t.dataset.pick, c); tools(); }
  if (t.id === 'qd') { if (t.value) { V.q = t.value.replace(/-/g, '/'); $('#q').value = V.q; noteGrid(); } return; }
  if (t.id === 'phin' && t.files.length) { const f = [...t.files]; t.value = ''; phAdd(f); return; }
  if (t.id === 'c-pick' && cf) { cf.c = hex(t.value); cUi(); return; }
  if (t.id === 'restore' && t.files[0]) { try { const o = JSON.parse(await t.files[0].text()); if (o.app !== 'misty' || !Array.isArray(o.docs)) throw 0; let k = 0; for (const id in o.ph || {}) { const t = atob(o.ph[id]), v = new Uint8Array(t.length); for (let j = 0; j < t.length; j++) v[j] = t.charCodeAt(j); await Store.kv.set('ph-' + pid(id), { a: v.buffer }); } for (const d of o.docs) { if (d.t === 'r') { const a = (o.au || {})[d.id]; if (!a || !/^[\w-]+$/.test(d.id)) continue; const t = atob(a), v = new Uint8Array(t.length); for (let j = 0; j < t.length; j++) v[j] = t.charCodeAt(j); d.up = 0; await Store.putAudio(d, v.buffer); k++; continue; } if (!/^[\w-]+$/.test(d.id) || !'nedspmfhcro'.includes(d.t)) continue; if (d.t === 'n') for (const p of d.pages) if ((p.st || []).forEach(x => { if (x.k === 'p' && (o.ph || {})[pid(x.id)]) x.as = ''; }), o.ink[p.id]) { p.iu = 0; Store.setInk(d, p, o.ink[p.id].map(Ink.dec)); Store.saveInk(d, p); } Store.put(d); if (d.t === 's') { set = d; theme(); } else if (d.t !== 'p') k++; } close(); go('cards'); phSync(); toast(`已還原 ${k} 筆資料`); } catch (_) { toast('這個檔案不是手帳的備份'); } }
});
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target;
  if (f.dataset.form === 'todo') { const i = $('input', f), v = i.value.trim(); if (!v) return; Store.put({ id: uid('d'), t: 'd', text: v, done: 0, due: f.dataset.due || '', nid: f.dataset.nid || '' }); again(); const n = $(f.dataset.nid ? '#dlg #newtodo' : '#newtodo'); if (n) n.focus(); }
  if (f.dataset.form === 'keep') { const { x, isNew } = kf, n = $('#k-name').value.trim(); if (!n) return; if (x.t === 'h') Object.assign(x, { name: n, ic: kf.ic, c: kf.c, days: kf.days.length === 7 ? [] : kf.days }); else { const d = $('#k-date').value; if (!d) return; Object.assign(x, { name: n, d, rep: $('#k-rep').value, ic: kf.ic, c: kf.cs || x.c ? kf.c : '' }); } Store.put(x); close(); again(); return toast(`${isNew ? '已新增' : '已更新'}「${n}」`); }
  if (f.dataset.form === 'cat') {
    const n = $('#c-name').value.trim(), { k, cur, back, ic, c } = cf; if (!n) return; const names = k === 'e' ? eAll().map(x => [x[0], x[1]]) : cats(k); if (names.some(x => x[1] === n && !(cur && x[0] === cur.id))) return $('#c-err').textContent = `已經有「${n}」了，換個名字試試`;
    const x = cur || { id: uid('x'), k }; Object.assign(x, { name: n, ic, c }); if (!(set.cats || []).includes(x)) set.cats = [...(set.cats || []), x]; setSave(); back(x.id); return toast(`已儲存「${n}」`);
  }
  if (f.dataset.form === 'otlim') { set.otl = Math.max(0, Math.min(744, +$('#ol').value.replace(/[^\d.]/g, '') || 0)); setSave(); close(); again(); return; }
  if (f.dataset.form === 'ot') {
    const d = $('#o-date').value, s = $('#o-s').value, e2 = $('#o-e').value, m = otSpan(s, e2), note = $('#o-note').value.trim().slice(0, 40), err = t => $('#o-err').textContent = t; if (!d) return; if (d > today()) return err('還沒到這一天喔'); if (of.over && !m) return err('請填開始和結束時間');
    if (of.x && of.x.d !== d && otOf(d) || !of.x && otOf(d)) return err(`${md(d)} 已經有記錄了，請直接點那一天修改`);
    const { x, over, way } = of; if (x && x.d !== d) Store.del(x); if (over) { cache.set('ots', s); cache.set('otw', way); } close(); return otSave(d, over ? { m, s, e: e2, way, note } : { note });
  }
  if (f.dataset.form === 'budget') { set.budget = Math.max(0, +$('#b-amt').value.replace(/[^\d.]/g, '') || 0); setSave(); close(); again(); }
  if (f.dataset.form === 'money') {
    const amt = +$('#m-amt').value.replace(/[^\d.]/g, ''), d = $('#m-date').value; if (!(amt > 0)) return $('#m-err').textContent = '請先輸入金額'; if (!d) return;
    const rp = $('#m-rep') ? $('#m-rep').value : ''; if (mf.fx || (mf.isNew && rp)) { const f0 = mf.fx ? mf.m : { id: uid('f'), t: 'f' }, was = mf.fx && !mf.isNew; Object.assign(f0, { amt, d, k: mf.k, cat: mf.cat, note: $('#m-note').value.trim().slice(0, 40), pay: mf.k === 'out' ? mf.pay : '', rep: rp || 'm' }); if (was) f0.from = today(); Store.put(f0); const n = runFixed(); close(); again(); const x = nextDue(f0); toast(`${was ? '已更新' : '已設定'}固定收支${n ? `，先記下 ${n} 筆` : ''}${x ? `，下次 ${md(x)}` : ''}`); if (!was) Pet.say('以後交給我記！'); return; }
    const { m, isNew } = mf, more = e.submitter && e.submitter.name === 'more'; Object.assign(m, { amt, d, k: mf.k, cat: mf.cat, note: $('#m-note').value.trim().slice(0, 40), pay: mf.k === 'out' ? mf.pay : '' }); Store.put(m); if (V.v === 'money') V.mm = d.slice(0, 7); close(); again();
    toast(`${isNew ? '已記下' : '已更新'} ${m.note || cOf(m)[1]} ${$$$(amt)}`); if (isNew) { Pet.earn(2, 'm:' + m.id, 5); autoHab('m'); } if (more) mDlg(mNew({ d }), true); else if (isNew) Pet.say(m.k === 'in' ? '哇，有錢進來了！' : m.cat === 'meal' ? '吃了好吃的嗎？' : '記好帳了，真棒！'); return;
  }
  if (f.dataset.form === 'ev') { const v = readEv(), { e: o, isNew } = form; if (!v.title || !v.date) return; const x = isNew ? { id: uid('e'), t: 'e', nid: o.nid || '', ...v } : Object.assign(o, v); if (isNew && V.v === 'ed' && o.raw) (ed.n.ig = ed.n.ig || []).push('e' + o.date + o.start), Store.put(ed.n); Store.put(x); close(); if (V.v === 'cal') V.d = x.date; again(); toast(`${isNew ? '已排入' : '已更新'} ${md(x.date)}（${wd(x.date)}）${x.start}`); }
});
document.addEventListener('paste', e => { if (V.v !== 'ed' || !ed.body.contains(e.target)) return; e.preventDefault(); const L = e.clipboardData.getData('text/plain').split(/\r?\n/); L.forEach((l, i) => { if (i) document.execCommand('insertParagraph'); if (l) document.execCommand('insertText', false, l); }); touch(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !$('#dlg').hidden) return close();
  if (e.key === 'Tab' && !$('#dlg').hidden) { const f = $$('#dlg button,#dlg input,#dlg select,#dlg textarea'), i = f.indexOf(document.activeElement); if (i < 0 || (e.shiftKey ? i === 0 : i === f.length - 1)) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } return; }
  const inp = document.activeElement && document.activeElement.matches('input,textarea,select');
  if (V.v === 'book' && !inp && $('#dlg').hidden) { if (e.key === 'ArrowRight') flip(1); if (e.key === 'ArrowLeft') flip(-1); }
  if (V.v !== 'ed') return;
  if (ed.mode !== 'text' && !inp) { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? hist('r', 'u') : hist('u', 'r'); } if (/Delete|Backspace/.test(e.key) && ed.sel >= 0) A.skdel(); }
  if (ed.body.contains(e.target) && !e.isComposing) {
    const s = getSelection(); let b = s.anchorNode; while (b && b.parentNode !== ed.body) b = b.parentNode; if (!b || !b.classList || !b.classList.contains('li')) return;
    if ((e.key === 'Enter' || e.key === 'Backspace') && !b.textContent.trim()) { e.preventDefault(); b.classList.remove('li'); delete b.dataset.b; delete b.dataset.done; touch(); }
    else if (e.key === 'Enter' && b.dataset.done) setTimeout(() => { const n = getSelection().anchorNode, x = n && (n.nodeType === 1 ? n : n.parentNode).closest('.li'); if (x && x !== b && !x.textContent.trim()) { delete x.dataset.done; touch(); } });
  }
});
addEventListener('pagehide', flush); document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });
addEventListener('claude:export', e => { try { e.detail.setRows('.notes', sortN(nts()).map(n => ({ 日期: n.date, 類型: n.kind === 'm' ? '會議' : '日常', 標題: nTitle(n), 地點: n.place, 與會: n.people, 內容: textOf(n).trim() }))); } catch (_) { } });

/* ---------- 啟動 ---------- */
if (!window.claude) { try { navigator.storage && navigator.storage.persist && navigator.storage.persist().catch(() => { }); } catch (_) { } if ('serviceWorker' in navigator && document.querySelector('link[rel=manifest]')) navigator.serviceWorker.register('sw.js').catch(() => { }); }
document.execCommand('defaultParagraphSeparator', false, 'div'); theme(); $('#sync').textContent = SY.wait;
const hot = window.claude && claude.hot; if (hot && hot.snapshot) hot.snapshot(() => { flush(); return form && $('#f-title') ? { ev: { ...form.e, ...readEv() }, isNew: form.isNew } : {}; });
Store.start().then(() => {
  Rec.recover().then(x => x && toast('已救回上次沒存完的錄音'));
  setTimeout(tickFixed, 4000); if (!window.claude) setTimeout(() => { const n = nts().length + mns().length; if (n > 4 && (!set.bk || (toDate(today()) - toDate(set.bk)) / 864e5 >= 14) && $('#dlg').hidden && V.v !== 'ed') toast(set.bk ? '超過兩週沒備份了' : '還沒有備份過', '現在備份', () => A.backup()); }, 9000); setTimeout(() => Store.list('r').forEach(r => { const n = Store.raw.get(r.nid); if (n && n.del) Store.delAudio(r); }), 25000);
  const v = cache.get('view', {}); if (v.v === 'ed' && Store.get(v.id)) open(v.id, v.i || 0); else go(['cards', 'cal', 'todo', 'money', 'ot', 'habit', 'book'].includes(v.v) ? v.v : 'cards');
  if (hot && hot.ready) hot.ready(d => { if (d && d.ev) evDlg(d.ev, d.isNew); });
});
}
