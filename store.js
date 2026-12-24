/* 儲存：先寫進這台裝置，再同步到雲端的個人空間；離線時照樣能用 */
(function () {
  const docs = new Map(), inks = new Map(), mem = { docs: new Map(), ink: new Map() };
  let idb = null, coll = null, onChange = () => { }, onState = () => { }, state = 'wait';
  const setState = s => { state = s; onState(s); };
  const open = new Promise(r => {
    try { const q = indexedDB.open('misty-planner', 1); q.onupgradeneeded = () => { q.result.createObjectStore('docs'); q.result.createObjectStore('ink'); }; q.onsuccess = () => { idb = q.result; r(); }; q.onerror = q.onblocked = () => r(); setTimeout(r, 2500); } catch (_) { r(); }
  });
  const run = (st, mode, f) => new Promise(r => { if (!idb) return r(undefined); try { const q = f(idb.transaction(st, mode).objectStore(st)); q.onsuccess = () => r(q.result); q.onerror = () => r(undefined); } catch (_) { r(undefined); } });
  const lput = (st, k, v) => { mem[st].set(k, v); return run(st, 'readwrite', s => s.put(v, k)); };
  const lget = async (st, k) => mem[st].get(k) || run(st, 'readonly', s => s.get(k));
  const dirty = new Set(), timers = new Map(); let chain = Promise.resolve(), fails = 0;

  const strip = d => JSON.parse(JSON.stringify(d));
  function put(d, u) { d.u = u || Date.now(); docs.set(d.id, d); dirty.add(d.id); lput('docs', d.id, { ...strip(d), _d: 1 }); later(d.id); if (coll) setState('saving'); }
  function later(id, ms = 1100) { if (!coll) return; clearTimeout(timers.get(id)); timers.set(id, setTimeout(() => { timers.delete(id); chain = chain.then(() => push(id)); }, ms)); }
  async function push(id) {
    const d = docs.get(id); if (!d || !coll || !dirty.has(id)) return;
    const u = d.u;
    try {
      if (d.t === 'n' && !d.del) for (const p of d.pages) {
        const k = await getLocal(p.id); if (!k || !k.d) continue;
        const parts = [[]]; let n = 0;
        for (const s of k.s) { const e = Ink.enc(s), z = e.p.length + 60; if (n + z > 180000) { parts.push([]); n = 0; } parts[parts.length - 1].push(e); n += z; }
        const sub = coll.doc(d.id).collection('ink');
        for (let i = 0; i < parts.length; i++) await sub.doc(p.id + '-' + i).set({ s: parts[i], u: k.u });
        p.iu = k.u; p.ic = parts.length;
        const now = inks.get(p.id); if (now && now.u === k.u) { now.d = 0; lput('ink', p.id, encInk(now)); }
      }
      if (d.t === 'r' && !d.del && !d.up) {
        const k = await lget('ink', d.id), sub = coll.doc(d.id).collection('audio'); if (k) {
          const v = new Uint8Array(k.a), Z = 180000, n = Math.ceil(v.length / Z);
          for (let i = 0; i < n; i++) { let t = ''; const c = v.subarray(i * Z, (i + 1) * Z); for (let j = 0; j < c.length; j += 8192) t += String.fromCharCode.apply(null, c.subarray(j, j + 8192)); await sub.doc(String(i)).set({ d: btoa(t) }); }
          d.up = n;
        }
      }
      await coll.doc(id).set(strip(d)); fails = 0;
      if (docs.get(id).u === u) { dirty.delete(id); lput('docs', id, strip(d)); } else later(id);
      setState(dirty.size ? 'saving' : 'ok');
    } catch (e) {
      const c = e && e.code;
      if (c === 'quota_exceeded') setState('full');
      else if (c === 'unavailable' || c === 'resource_exhausted') { setState('offline'); if (++fails < 6) later(id, 4000 * fails); }
      else setState('local');
    }
  }
  const encInk = k => ({ s: k.s.map(Ink.enc), u: k.u, d: k.d });
  async function getLocal(pid) {
    if (inks.has(pid)) return inks.get(pid);
    const r = await lget('ink', pid); if (!r) return null;
    const k = { s: r.s.map(Ink.dec), u: r.u, d: r.d }; inks.set(pid, k); return k;
  }
  async function getInk(note, p) {
    const k = await getLocal(p.id); if (k && (k.d || !p.iu || k.u >= p.iu)) return k.s;
    if (!p.ic || !coll) return k ? k.s : [];
    try {
      const sub = coll.doc(note.id).collection('ink'), all = [];
      for (let i = 0; i < p.ic; i++) { const s = await sub.doc(p.id + '-' + i).get(); if (s.exists) all.push(...s.data().s.map(Ink.dec)); }
      const n = { s: all, u: p.iu, d: 0 }; inks.set(p.id, n); lput('ink', p.id, encInk(n)); return all;
    } catch (_) { return k ? k.s : []; }
  }
  function setInk(note, p, s) { const k = { s, u: Date.now(), d: 1 }; inks.set(p.id, k); }
  function saveInk(note, p) { const k = inks.get(p.id); if (k) lput('ink', p.id, encInk(k)); p.has = !!(k && k.s.length); put(note); }

  async function putAudio(d, a) { await lput('ink', d.id, { a }); mem.ink.delete(d.id); if (!idb) mem.ink.set(d.id, { a }); put(d); }
  async function getAudio(d) {
    const k = await lget('ink', d.id); if (k) return k.a; if (!d.up || !coll) return null;
    const p = []; for (let i = 0; i < d.up; i++) { const s = await coll.doc(d.id).collection('audio').doc(String(i)).get(); if (!s.exists) return null; const t = atob(s.data().d), v = new Uint8Array(t.length); for (let j = 0; j < t.length; j++) v[j] = t.charCodeAt(j); p.push(v); }
    const a = await new Blob(p).arrayBuffer(); await run('ink', 'readwrite', s => s.put({ a }, d.id)); return a;
  }
  async function delAudio(d) { mem.ink.delete(d.id); run('ink', 'readwrite', s => s.delete(d.id)); const n = d.up || 0; d.up = 0; d.del = 1; put(d); if (coll) for (let i = 0; i < n; i++) { try { await coll.doc(d.id).collection('audio').doc(String(i)).delete(); } catch (_) { } } }
  const kv = { get: k => lget('ink', k), set: (k, v) => idb ? run('ink', 'readwrite', s => s.put(v, k)) : (mem.ink.set(k, v), Promise.resolve()), del: k => { mem.ink.delete(k); return run('ink', 'readwrite', s => s.delete(k)); } };

  async function start() {
    await open;
    const all = await run('docs', 'readonly', s => s.getAll()) || [];
    for (const d of all) { if (d._d) dirty.add(d.id); delete d._d; docs.set(d.id, d); }
    onChange('*'); connect();
  }
  async function connect() {
    if (!window.claude || !claude.use) return setState('local');
    try {
      const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
      const id = user && await user.id(); if (!db || !id) return setState('local');
      const c = db.collection('data/users/' + id); let first = true;
      const slow = setTimeout(() => setState('offline'), 10000);
      c.onSnapshot(q => {
        let ch = false;
        for (const s of q.docs) {
          const r = s.data(); if (!r || !r.id) continue; const l = docs.get(r.id);
          if (!l || r.u > l.u) { const d = strip(r); docs.set(d.id, d); dirty.delete(d.id); lput('docs', d.id, d); ch = d.id; }
        }
        if (!q.metadata.fromCache) {
          clearTimeout(slow);
          if (first) { first = false; coll = c; const have = new Set(q.docs.map(s => s.id)); for (const d of docs.values()) if (dirty.has(d.id) || !have.has(d.id)) { dirty.add(d.id); later(d.id, 200); } }
          if (state !== 'full') setState(dirty.size ? 'saving' : 'ok');
        }
        if (ch) onChange(ch);
      }, () => { clearTimeout(slow); coll = null; setState('local'); });
    } catch (_) { setState('local'); }
  }
  const list = t => [...docs.values()].filter(d => d.t === t && !d.del);
  const del = d => { d.del = 1; put(d); };
  window.Store = { start, put, del, list, get: id => { const d = docs.get(id); return d && !d.del ? d : null; }, putAudio, getAudio, delAudio, kv, getInk, setInk, saveInk, raw: docs, set onChange(f) { onChange = f; }, set onState(f) { onState = f; }, get state() { return state; } };
})();
