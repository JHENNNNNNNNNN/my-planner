/* 手寫引擎：筆畫以向量保存，座標是 720×1020 的紙張單位 */
(function () {
  const W = 720, H = 1020;
  const BRUSH = [['pen', '鋼筆'], ['ball', '原子筆'], ['pencil', '鉛筆'], ['brush', '毛筆'], ['marker', '麥克筆'], ['hi', '螢光筆'], ['water', '水彩'], ['crayon', '蠟筆'], ['dash', '點點筆'], ['rainbow', '彩虹筆'], ['star', '星星筆'], ['heart', '愛心筆'], ['flower', '小花筆']];
  const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const pats = new Map();
  function grain(ctx, color, rough) {
    const k = color + rough; let c = pats.get(k);
    if (!c) {
      c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = rng(rough ? 77 : 31);
      g.fillStyle = color;
      for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) if (r() > (rough ? .36 : .27)) g.fillRect(x, y, 1, 1);
      if (rough) { g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 60; i++) { g.beginPath(); g.ellipse(r() * 128, r() * 128, 1 + r() * 4, 1 + r() * 1.500, r() * 3, 0, 7); g.fill(); } }
      if (pats.size > 40) pats.clear(); pats.set(k, c);
    }
    const p = ctx.createPattern(c, 'repeat'); p.setTransform(new DOMMatrix().scale(rough ? .8 : .55)); return p;
  }
  function path(ctx, p) {
    ctx.beginPath(); ctx.moveTo(p[0], p[1]);
    if (p.length <= 3) { ctx.lineTo(p[0] + .1, p[1]); return; }
    let i = 3; for (; i < p.length - 3; i += 3) ctx.quadraticCurveTo(p[i], p[i + 1], (p[i] + p[i + 3]) / 2, (p[i + 1] + p[i + 4]) / 2);
    ctx.lineTo(p[i], p[i + 1]);
  }
  function vary(ctx, p, width, color) {
    let lx = p[0], ly = p[1]; const n = p.length / 3;
    if (n < 2) { ctx.beginPath(); ctx.arc(lx, ly, width(p[2], 0, 1) / 2, 0, 7); ctx.fill(); return; }
    let w = width(p[2], 0, n);
    for (let i = 1; i < n; i++) {
      const a = i * 3, b = i < n - 1 ? a + 3 : a, mx = (p[a] + p[b]) / 2, my = (p[a + 1] + p[b + 1]) / 2;
      w += (width(p[a + 2], i, n) - w) * .5; ctx.lineWidth = Math.max(w, .35); if (color) ctx.strokeStyle = color(i);
      ctx.beginPath(); ctx.moveTo(lx, ly); ctx.quadraticCurveTo(p[a], p[a + 1], mx, my); ctx.stroke(); lx = mx; ly = my;
    }
  }
  const SH = { star: new Path2D(Art.star5(0, 0, 1, .48)), heart: new Path2D('M0 .8C-1.100 0-1.050-.75-.5-.8-.2-.82 0-.5 0-.4 0-.5 .2-.82 .5-.8 1.050-.75 1.100 0 0 .8Z') };
  function scatter(ctx, s) {
    const p = s.p, gap = s.w * 3.6 + 5, r = rng(Math.abs(Math.round(p[0] * 13 + p[1] * 7)) + 11); let d = gap;
    for (let i = 0; i < p.length; i += 3) {
      if (i) d += Math.hypot(p[i] - p[i - 3], p[i + 1] - p[i - 2]);
      if (d < gap) continue; d = 0;
      const z = (s.w * 1.300 + 2) * (.65 + r() * .7), jx = (r() - .5) * s.w * 2, jy = (r() - .5) * s.w * 2;
      ctx.save(); ctx.translate(p[i] + jx, p[i + 1] + jy); ctx.rotate((r() - .5) * 1.200); ctx.scale(z, z); ctx.globalAlpha = .65 + r() * .35;
      if (s.b === 'flower') { for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(.6 * Math.cos(k * 1.2566), .6 * Math.sin(k * 1.2566), .42, 0, 7); ctx.fill(); } ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, .32, 0, 7); ctx.fill(); }
      else ctx.fill(SH[s.b]);
      ctx.restore();
    }
  }
  function draw(ctx, s) {
    const p = s.p, w = s.w; if (!p.length) return;
    ctx.save(); ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = ctx.fillStyle = s.c;
    switch (s.b) {
      case 'er': ctx.globalCompositeOperation = 'destination-out'; ctx.lineWidth = w * 5; path(ctx, p); ctx.stroke(); break;
      case 'ball': ctx.lineWidth = w * .75; path(ctx, p); ctx.stroke(); break;
      case 'pencil': ctx.lineWidth = w * 1.050; ctx.globalAlpha = .85; ctx.strokeStyle = grain(ctx, s.c, 0); path(ctx, p); ctx.stroke(); break;
      case 'crayon': ctx.lineWidth = w * 2.800; ctx.strokeStyle = grain(ctx, s.c, 1); path(ctx, p); ctx.stroke(); break;
      case 'marker': ctx.lineWidth = w * 2.200; ctx.globalAlpha = .9; path(ctx, p); ctx.stroke(); break;
      case 'hi': ctx.lineWidth = w * 5; ctx.globalAlpha = .38; ctx.lineCap = 'butt'; path(ctx, p); ctx.stroke(); break;
      case 'water': for (const [k, a] of [[7, .1], [6, .12], [4.200, .12], [2.200, .1]]) { ctx.lineWidth = w * k; ctx.globalAlpha = a; path(ctx, p); ctx.stroke(); } break;
      case 'dash': ctx.lineWidth = w * 1.300; ctx.setLineDash([.1, w * 2.600]); path(ctx, p); ctx.stroke(); break;
      case 'brush': vary(ctx, p, (q, i, n) => w * 3.600 * Math.pow(q, 1.500) * Math.min(1, (i + 1) / 4, (n - i) / 5 + .1)); break;
      case 'rainbow': vary(ctx, p, q => w * (.8 + q), i => `hsl(${(i * 5 + p[0]) % 360} 70% 76%)`); break;
      case 'star': case 'heart': case 'flower': scatter(ctx, s); break;
      default: vary(ctx, p, q => w * (.35 + q * 1.150));
    }
    ctx.restore();
  }
  function fit(cv, max = 1512) {
    const r = cv.getBoundingClientRect(), w = cv.offsetWidth || r.width; if (!w) return 0;
    const pw = Math.min(max, Math.round(w * Math.min(devicePixelRatio || 1, 2)));
    if (cv.width !== pw) { cv.width = pw; cv.height = Math.round(pw * H / W); }
    return pw / W;
  }
  function paint(cv, strokes, max) {
    const k = fit(cv, max); if (!k) return; const c = cv.getContext('2d');
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height); c.setTransform(k, 0, 0, k, 0, 0);
    for (const s of strokes) draw(c, s);
  }
  // 存檔用的差值編碼
  const enc = s => { let a = 0, b = 0, q = 0, o = []; for (let i = 0; i < s.p.length; i += 3) { const x = Math.round(s.p[i] * 5), y = Math.round(s.p[i + 1] * 5), r = Math.round(s.p[i + 2] * 50); o.push(x - a, y - b, r - q); a = x; b = y; q = r; } return { b: s.b, c: s.c, w: s.w, p: o.join(',') }; };
  const dec = s => { const v = String(s.p).split(',').map(Number), p = []; let a = 0, b = 0, q = 0; for (let i = 0; i + 2 < v.length; i += 3) { a += v[i]; b += v[i + 1]; q += v[i + 2]; p.push(a / 5, b / 5, q / 50); } return { b: String(s.b), c: String(s.c), w: +s.w || 2, p }; };

  /* host: {base, live, tool():{b,c,w}, get(), set(strokes), scroller, finger():bool, pen()} */
  function attach(host) {
    const { base, live } = host; let cur = null, id = null, last = null, raf = 0, sawPen = false, pan = null, removed = null;
    const pos = e => { const r = live.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
    const push = e => {
      const [x, y] = pos(e), n = cur.p.length, d = n ? Math.hypot(x - cur.p[n - 3], y - cur.p[n - 2]) : 9;
      if (d < .9) return; let q = e.pressure;
      if (e.pointerType !== 'pen' || !q) { const v = d / Math.max(1, e.timeStamp - last); q = Math.max(.22, Math.min(.85, .82 - v * .32)); if (n) q = cur.p[n - 1] * .7 + q * .3; else q = .5; }
      last = e.timeStamp; cur.p.push(x, y, q);
    };
    const rub = e => {
      const [x, y] = pos(e), R = host.tool().w * 2.500 + 5, all = host.get();
      const left = all.filter(s => { if (s.b === 'er') return true; for (let i = 0; i < s.p.length; i += 3) if (Math.hypot(s.p[i] - x, s.p[i + 1] - y) < R) return false; return true; });
      if (left.length !== all.length) { if (!removed) { removed = 1; host.mark(); } host.set(left); paint(base, left); }
    };
    const frame = () => {
      raf = 0; const k = fit(live), c = live.getContext('2d');
      c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, live.width, live.height); if (!cur) return;
      if (cur.b === 'er') { const b = base.getContext('2d'), kb = base.width / W; b.setTransform(kb, 0, 0, kb, 0, 0); draw(b, cur); return; }
      c.setTransform(k, 0, 0, k, 0, 0); draw(c, cur);
    };
    const req = () => { if (!raf) raf = requestAnimationFrame(frame); };
    live.addEventListener('pointerdown', e => {
      if (e.pointerType === 'pen' && !sawPen) { sawPen = true; host.pen(); }
      if (e.pointerType === 'mouse' && e.button) return;
      e.preventDefault();
      if (e.pointerType === 'touch' && !host.finger()) { pan = { id: e.pointerId, x: e.clientX, y: e.clientY }; return; }
      if (id != null) return;
      id = e.pointerId; last = e.timeStamp; removed = null; try { live.setPointerCapture(id); } catch (_) { }
      const t = host.tool(); if (t.b === 'del') { rub(e); return; }
      cur = { b: t.b, c: t.c, w: t.w, p: [] }; push(e); req();
    });
    live.addEventListener('pointermove', e => {
      if (pan && e.pointerId === pan.id) { host.scroller.scrollBy(pan.x - e.clientX, pan.y - e.clientY); pan.x = e.clientX; pan.y = e.clientY; return; }
      if (e.pointerId !== id) return; e.preventDefault();
      if (!cur) { rub(e); return; }
      const ev = e.getCoalescedEvents ? e.getCoalescedEvents() : []; (ev.length ? ev : [e]).forEach(push); req();
    });
    const end = e => {
      if (pan && e.pointerId === pan.id) pan = null;
      if (e.pointerId !== id) return; id = null;
      if (!cur) { if (removed) host.done(); return; }
      const s = cur; cur = null;
      if (s.p.length) { host.mark(); host.set(host.get().concat(s)); const c = base.getContext('2d'), k = fit(base); if (k) { c.setTransform(k, 0, 0, k, 0, 0); draw(c, s); } host.done(); }
      req();
    };
    live.addEventListener('pointerup', end); live.addEventListener('pointercancel', end);
    // iPadOS：避免 Scribble 與捲動搶走 Apple Pencil 的筆畫
    for (const t of ['touchstart', 'touchmove']) live.addEventListener(t, e => e.preventDefault(), { passive: false });
  }
  window.Ink = { W, H, BRUSH, draw, paint, enc, dec, attach };
})();
