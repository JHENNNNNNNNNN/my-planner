/* 錄音與語音轉文字。錄音切成小段先寫進裝置，存檔後再同步到個人空間 */
(function () {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let on = null, h = {}, tick = 0, lock = null;
  const fmt = s => { s = Math.max(0, Math.floor(s)); const m = Math.floor(s / 60); return (m > 59 ? Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0') : m) + ':' + String(s % 60).padStart(2, '0'); };
  const secs = () => on ? (Date.now() - on.t0) / 1000 : 0;
  async function why(e, k) {
    const n = e && (e.name || e.error || e.code) || '';
    if (/NotFound|audio-capture/.test(n)) return 'none';
    try { const p = window.claude && await claude.use('permissions'), s = p && await p.state(k); if (s === 'unavailable') return 'app'; if (s === 'denied') return 'denied'; } catch (_) { }
    return window.claude ? 'ask' : 'denied';
  }
  const wake = async () => { try { lock = await navigator.wakeLock.request('screen'); } catch (_) { } };
  const ui = () => { h.ui(on && { kind: on.kind, t: fmt(secs()), part: on.part || '', marks: on.marks ? on.marks.length : 0 }); };
  const run = () => { clearInterval(tick); tick = setInterval(ui, 500); ui(); wake(); };
  const off = () => { clearInterval(tick); on = null; try { lock && lock.release(); } catch (_) { } lock = null; h.ui(null); };

  async function record(nid) {
    if (on) return;
    if (!navigator.mediaDevices || !window.MediaRecorder) return h.fail('app');
    let st; try { st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); } catch (e) { return h.fail(await why(e, 'microphone')); }
    const mime = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].find(m => MediaRecorder.isTypeSupported(m)) || '', id = 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    let mr; try { mr = new MediaRecorder(st, { ...(mime ? { mimeType: mime } : {}), audioBitsPerSecond: 24000 }); } catch (_) { mr = new MediaRecorder(st); }
    const me = on = { kind: 'rec', id, nid, mr, st, t0: Date.now(), marks: [], parts: [], n: 0 }, meta = () => ({ id, nid, at: me.t0, mime: (mr.mimeType || mime || 'audio/mp4').split(';')[0], marks: me.marks, dur: Math.round((Date.now() - me.t0) / 1000), n: me.n });
    mr.ondataavailable = async e => { if (!e.data.size) return; me.parts.push(e.data); const i = me.n++; const b = await e.data.arrayBuffer(); await Store.kv.set('rt-' + id + '-' + i, b); await Store.kv.set('rt', meta()); };
    mr.onstop = async () => { const m = meta(), blob = new Blob(me.parts, { type: m.mime }); st.getTracks().forEach(t => t.stop()); if (on === me) off(); if (blob.size) await keep(m, blob); };
    st.getTracks()[0].onended = () => { if (mr.state !== 'inactive') mr.stop(); };
    mr.start(10000); run();
  }
  async function keep(m, blob) {
    const d = { id: m.id, t: 'r', nid: m.nid, at: m.at, dur: Math.max(1, m.dur), mime: m.mime, size: blob.size, marks: m.marks || [] };
    await Store.putAudio(d, await blob.arrayBuffer()); await clearTmp(m); h.saved(d);
  }
  async function clearTmp(m) { await Store.kv.del('rt'); for (let i = 0; i < m.n + 2; i++) await Store.kv.del('rt-' + m.id + '-' + i); }
  /* 上次沒正常結束的錄音 */
  async function recover() {
    const m = await Store.kv.get('rt'); if (!m || on) return; const p = [];
    for (let i = 0; i < m.n; i++) { const b = await Store.kv.get('rt-' + m.id + '-' + i); if (b) p.push(b); }
    if (p.length && Store.get(m.nid)) { await keep(m, new Blob(p, { type: m.mime })); return true; } await clearTmp(m);
  }
  function speak(nid) {
    if (on) return; if (!SR) return h.fail('app');
    const r = new SR(); r.lang = 'zh-TW'; r.continuous = true; r.interimResults = true;
    const me = on = { kind: 'stt', nid, r, t0: Date.now(), want: true, part: '', bad: 0 }; let done = new Set();
    r.onresult = e => { let p = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const x = e.results[i], t = x[0].transcript.trim(); if (x.isFinal) { if (!done.has(i)) { done.add(i); if (t) h.text(nid, t); } } else p += t; } me.part = p; me.bad = 0; ui(); };
    r.onerror = async e => { if (/not-allowed|service-not-allowed|audio-capture|language/.test(e.error)) { me.want = false; h.fail(await why(e, 'speech')); } else if (e.error === 'network') { me.want = false; h.fail('net'); } };
    r.onend = () => { if (me.part) { h.text(nid, me.part); me.part = ''; } done = new Set(); if (me.want && me.bad++ < 8) setTimeout(() => { try { me.want && r.start(); } catch (_) { } }, 250); else if (on === me) { off(); h.end(); } };
    try { r.start(); run(); } catch (_) { off(); h.fail('app'); }
  }
  function stop() { if (!on) return; if (on.kind === 'rec') { if (on.mr.state !== 'inactive') on.mr.stop(); } else { on.want = false; on.bad = 99; try { on.r.stop(); } catch (_) { } const me = on; setTimeout(() => { if (on === me) { off(); h.end(); } }, 1800); } }
  function mark() { if (on && on.marks) { on.marks.push(Math.round(secs())); ui(); } }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && on) wake(); });
  window.Rec = { record, speak, stop, mark, recover, fmt, get on() { return on; }, get canSpeak() { return !!SR; }, set hooks(x) { h = x; } };
})();
