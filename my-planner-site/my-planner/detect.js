/* 從會議文字裡找出日期、時間、地點與待辦 */
(function (root) {
  const CN = { 零: 0, 一: 1, 二: 2, 兩: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
  const pad = n => String(n).padStart(2, '0');
  const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const toDate = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const add = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  function num(s) {
    if (s == null) return NaN;
    if (/^\d+$/.test(s)) return +s;
    s = s.replace('廿', '二十');
    if (s.includes('十')) { const [a, b] = s.split('十'); return (a ? CN[a] : 1) * 10 + (b ? CN[b] : 0); }
    return CN[s];
  }
  const N = '(\\d{1,2}|[一二兩三四五六七八九十廿]{1,3})';
  const WD = { 一: 0, 二: 1, 三: 2, 四: 3, 五: 4, 六: 5, 日: 6, 天: 6 };
  function valid(y, m, d) { const x = new Date(y, m - 1, d); return m >= 1 && m <= 12 && x.getMonth() === m - 1 && x.getDate() === d ? x : null; }
  function monthDay(b, m, d) {
    let x = valid(b.getFullYear(), m, d);
    if (x && (b - x) / 864e5 > 90) x = valid(b.getFullYear() + 1, m, d);
    return x;
  }
  const RULES = [
    [/(\d{4})\s*[年\/.\-]\s*(\d{1,2})\s*[月\/.\-]\s*(\d{1,2})\s*[日號]?/, (m, b) => valid(+m[1], +m[2], +m[3])],
    [new RegExp('下個?月\\s*' + N + '\\s*[日號]'), (m, b) => { const x = new Date(b.getFullYear(), b.getMonth() + 1, 1); return valid(x.getFullYear(), x.getMonth() + 1, num(m[1])); }],
    [new RegExp(N + '\\s*月\\s*' + N + '\\s*[日號]?'), (m, b) => monthDay(b, num(m[1]), num(m[2]))],
    [/(?<![\d\/])(\d{1,2})\/(\d{1,2})(?![\d\/%])/, (m, b) => monthDay(b, +m[1], +m[2])],
    [/(大後天|後天|明天|今天|今晚|明晚|明早|明日|今日)/, (m, b) => add(b, m[1] === '大後天' ? 3 : m[1] === '後天' ? 2 : m[1][0] === '明' ? 1 : 0)],
    [/(下下|下|這|本)?個?(?:週|周|星期|禮拜)([一二三四五六日天])/, (m, b) => {
      const mon = add(b, -((b.getDay() + 6) % 7)), w = WD[m[2]];
      if (m[1] === '下下') return add(mon, 14 + w);
      if (m[1] === '下') return add(mon, 7 + w);
      const x = add(mon, w); return x < b ? add(x, 7) : x;
    }],
    [new RegExp(N + '\\s*(天|週|周|個?星期|個?禮拜)\\s*[後后]'), (m, b) => add(b, num(m[1]) * (m[2] === '天' ? 1 : 7))],
    [new RegExp('(?<![\\d月])' + N + '\\s*[日號](?!\\s*[線樓])'), (m, b) => {
      const d = num(m[1]); let x = valid(b.getFullYear(), b.getMonth() + 1, d);
      if (!x || x < b) { const n = new Date(b.getFullYear(), b.getMonth() + 1, 1); x = valid(n.getFullYear(), n.getMonth() + 1, d); }
      return x;
    }]
  ];
  const PER = '(凌晨|清晨|早上|上午|早|中午|下午|傍晚|晚上|晚間|晚)?';
  const T = PER + '\\s*' + N + '\\s*(?:[:：]\\s*(\\d{2})|[點点時]\\s*(半|一刻|三刻|' + N + '\\s*分?)?\\s*整?)';
  const TIME = new RegExp(T), RANGE = new RegExp(T + '\\s*(?:到|至|~|～|-|–|—)\\s*' + T);
  const AMPM = /(\d{1,2})(?::(\d{2}))?\s*([ap])\.?m\.?/i;
  function hm(per, h, mm, q, qn, inherit) {
    let H = num(h), M = mm ? +mm : q === '半' ? 30 : q === '一刻' ? 15 : q === '三刻' ? 45 : qn ? num(qn) : 0;
    const p = per || inherit || '';
    if (/下午|傍晚|晚/.test(p) && H < 12) H += 12;
    else if (/中午/.test(p) && H < 6) H += 12;
    else if (/凌晨/.test(p) && H === 12) H = 0;
    else if (!p && H >= 1 && H <= 7 && !mm) H += 12;
    if (!(H < 24 && M < 60)) return null;
    return pad(H) + ':' + pad(M);
  }
  function plus(t, n) { const [h, m] = t.split(':').map(Number), x = Math.min(h * 60 + m + n, 1439); return pad(Math.floor(x / 60)) + ':' + pad(x % 60); }
  function findTime(s) {
    let m = s.match(RANGE);
    if (m) {
      const a = hm(m[1], m[2], m[3], m[4], m[5]), b = hm(m[6], m[7], m[8], m[9], m[10], m[1]);
      if (a && b) return { start: a, end: b > a ? b : plus(b, 720) > a ? plus(b, 720) : plus(a, 60), raw: m[0], i: m.index };
    }
    m = s.match(AMPM);
    if (m) { const h = (+m[1] % 12) + (/p/i.test(m[3]) ? 12 : 0), t = pad(h) + ':' + (m[2] || '00'); return { start: t, end: plus(t, 60), raw: m[0], i: m.index }; }
    m = s.match(TIME);
    if (m) { const a = hm(m[1], m[2], m[3], m[4], m[5]); if (a) return { start: a, end: plus(a, 60), raw: m[0], i: m.index }; }
    return null;
  }
  function findDate(s, b) {
    let best = null;
    for (const [re, fn] of RULES) {
      const m = s.match(re); if (!m) continue;
      const d = fn(m, b); if (!d) continue;
      if (!best || m.index < best.i || (m.index === best.i && m[0].length > best.raw.length)) best = { d, raw: m[0], i: m.index };
    }
    return best;
  }
  const KEY = /會議|開會|下次|活動|聚餐|聚會|截止|繳交|拜訪|出差|上課|課程|約|生日|見面|面試|報告|展覽|講座|吃飯|晚餐|午餐|旅行|看診|回診|發表|上線|檢討|討論|簽約|驗收|典禮|演唱會|派對|運動|健身/;
  const PLACE = /(?:地點|地址|場地|在|於|@)\s*(?:是|為|在|[:：])?\s*([^\s，,。、；;：:]{1,12}(?:會議室|辦公室|教室|餐廳|咖啡廳|咖啡館|大廳|室|廳|館|樓|店|公司|車站|公園|中心|線上|Zoom|Teams|Google Meet|Meet)(?:[A-Za-z0-9]{0,3}))/i;
  function title(s) {
    let t = s.replace(PLACE, ' ')
      .replace(/^[\s\-•*・#＊]+/, '')
      .replace(/[（(][一二三四五六日天][)）]/g, ' ')
      .replace(/(時間|日期|地點)\s*(是|為|在|訂在|定在)?\s*[:：]?/g, ' ')
      .replace(/(我們|大家|預計|預定|暫定|訂在|訂於|定在|改到|改在|安排在|安排|將於|將在|記得|舉行|舉辦|開始|進行|左右|線上)/g, ' ')
      .replace(/[，,。、；;：:!！?？~～「」\s]+/g, ' ').trim()
      .replace(/(^|\s)(在|於|的|是|為|要|會|有|到|再)(?=\s|$)/g, ' ').replace(/^(在|於|的|是|要|會|有|跟大家)\s*/, '').replace(/\s*(在|於|的|是|為)$/, '')
      .replace(/([\u4e00-\u9fff])\s+(?=[\u4e00-\u9fff])/g, '$1').trim();
    if (/^(下次|下一次|下回)$/.test(t)) t = '下次會議';
    return (t || '新行程').slice(0, 28);
  }
  function events(text, baseIso) {
    const b = toDate(baseIso), out = [], seen = new Set(), lines = [];
    for (let l of String(text).split(/\n+/)) {
      l = l.trim(); if (!l) continue;
      if (/^(時間|地點|日期)\s*[:：]/.test(l) && lines.length) lines[lines.length - 1] += ' ' + l;
      else lines.push(l);
    }
    for (const seg of lines.flatMap(l => l.split(/[。；;！!？?]+/))) {
      let rest = seg, off = 0, hits = [];
      for (let g = 0; g < 4; g++) { const h = findDate(rest, b); if (!h) break; hits.push({ ...h, at: off + h.i }); off += h.i + h.raw.length; rest = seg.slice(off); }
      // 「12/30（三）」「12/30 週三」只算同一天
      hits = hits.filter((h, i) => !i || +h.d !== +hits[i - 1].d);
      hits.forEach((h, i) => {
        const from = i ? h.at : 0, to = i + 1 < hits.length ? hits[i + 1].at : seg.length;
        const part = seg.slice(from, to), masked = part.replace(h.raw, x => /[晚早]$/.test(x) ? x.slice(-1) : ' '), t = findTime(masked);
        if (h.d < b || (!t && (!KEY.test(part) || /^今/.test(h.raw)))) return;
        let c = masked; if (t) c = c.replace(t.raw, ' ');
        c = c.replace(/(下下|下|這|本)?(週|周|星期|禮拜)[一二三四五六日天]/g, ' ').replace(/^[晚早]\s/, '');
        const pl = part.match(PLACE), e = { title: title(c), date: iso(h.d), start: t ? t.start : '', end: t ? t.end : '', place: pl ? pl[1] : /線上/.test(part) ? '線上' : '', raw: part.trim().slice(0, 80) };
        const k = e.date + e.start; if (seen.has(k)) return; seen.add(k); out.push(e);
      });
    }
    return out;
  }
  function todos(text) {
    const out = [];
    for (const l of String(text).split(/[\n。；;]+/)) {
      const s = l.trim(); if (s.length < 3 || s.length > 60) continue;
      if (/^(待辦|TODO|to-do)\s*[:：]?/i.test(s)) out.push(s.replace(/^(待辦|TODO|to-do)\s*[:：]?\s*/i, ''));
      else if (/^記得|負責|請.{1,10}(提供|準備|確認|完成|更新|寄|聯絡|整理|回覆|補上)/.test(s)) out.push(s);
    }
    return [...new Set(out.filter(Boolean))];
  }
  function money(text) {
    const out = [];
    for (const l of String(text).split(/\n/)) {
      let head = (l.trim().match(/^(早餐|午餐|晚餐|點心|宵夜)/) || [''])[0];
      for (const p of l.split(/[，、。；;]/)) {
        const m = p.match(/(?:NT\$|\$)\s*(\d[\d,]*(?:\.\d+)?)|(\d[\d,]*(?:\.\d+)?)\s*(?:元|塊錢?)/); if (!m) continue;
        const amt = +(m[1] || m[2]).replace(/,/g, ''); if (!(amt > 0 && amt < 1e7)) continue;
        let t = p.replace(m[0], ' ').replace(/(總共|一共|共|花了|花費|花|付了|元|大概|約|買了|買|：|:|=)/g, ' ').replace(/\s+/g, ' ').trim(); if (head && !t.startsWith(head)) t = head + ' ' + t;
        out.push({ amt, note: (t || '花費').slice(0, 24) });
      }
    }
    return out;
  }
  root.Detect = { money, events, todos, iso, toDate, add, plus, pad };
})(typeof window === 'undefined' ? globalThis : window);
