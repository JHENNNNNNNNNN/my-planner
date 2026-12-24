/* 寵物：走路、跳躍、吃東西、睡覺。餓了只會說肚子餓，不會生病也不會離開 */
(function () {
  const C = { b: '#fff3f0', a: '#eab3ae', w: '#ffffff', k: '#4b4452', n: '#c97f80', p: '#f4b3ba', o: '#7a5b62', r: '#d9808a', u: '#8fb4d6', y: '#f0cf7e', v: '#fbe9b7', m: '#a9cbe6', q: '#f3c3c8', z: '#b9b2dc' };
  /* 衣服：像素版以「站著」的格子座標畫，其他動作再位移 */
  const row = (x, y, s) => [...s].map((c, i) => [x + i, y, c]).filter(c => c[2] !== '.');
  const OFF = { stand: [0, 0], hop: [0, 0], eat: [1, 1], sleep: [-1, 2] }, TORSO = { stand: [3, 9, 6, 10], hop: [3, 9, 6, 9], eat: [3, 9, 6, 10], sleep: [2, 8, 6, 11] };
  const BP = 'M31 50C37 45 44 43 52 43c8 0 13 3 17 7 2 12-1 25-6 34-11 2-23 2-33 0-5-11-5-24 1-34Z';
  const WEAR = {
    h: ['頭上', { bow: ['蝴蝶結', [...row(7, 2, 'rr.rr'), ...row(7, 3, 'rrwrr'), ...row(7, 4, 'rr.rr')], '<path fill="#e59aa2" d="M84 31c-9-9-19-8-18 0 0 8 9 8 18 0ZM84 31c9-9 19-8 18 0 0 8-9 8-18 0Z"/><path fill="#fff" d="M81 28h6v6h-6Z"/>'], straw: ['草帽', [...row(9, 2, 'yyyyy'), ...row(9, 3, 'rrrrr'), ...row(6, 4, 'yyyyyyyyyy')], '<path fill="#f3dc98" d="M70 28c2-14 28-14 30 0"/><path fill="#f3dc98" d="M56 31c18-6 42-6 58 0-16 6-42 6-58 0Z"/><path stroke="#d9808a" stroke-width="4" d="M71 25q14-4 28 0"/>'], crown: ['皇冠', [...row(8, 2, 'y.y.y.y'), ...row(8, 3, 'yyryryy'), ...row(8, 4, 'yyyyyyy')], '<path fill="#f0cf7e" d="M70 31l-3-18 10 9 8-13 8 13 10-9-3 18q-15 4-30 0Z"/>'], santa: ['聖誕帽', [...row(6, 1, 'ww'), ...row(6, 2, 'wwrrrrr'), ...row(8, 3, 'rrrrrrr'), ...row(8, 4, 'wwwwwww'), ...row(8, 1, 'rrrr')], '<path fill="#d9808a" d="M68 29C66 14 78 6 92 8c8 4 10 12 10 21"/><path fill="#d9808a" d="M92 8c10 0 16 6 17 15"/><path fill="#fff" d="M64 26q21-6 42 0v8q-21-6-42 0Z"/><circle fill="#fff" cx="110" cy="27" r="6"/>'], beret: ['貝雷帽', [...row(11, 1, 'r'), ...row(8, 2, 'rrrrrr'), ...row(7, 3, 'rrrrrrrr'), ...row(8, 4, 'rrrrrrr')], '<path fill="#d9808a" d="M60 30C56 16 76 8 92 12c14 3 18 13 10 19-12 5-32 5-42-1Z"/><path d="M80 11l2-6"/>'] }],
    n: ['脖子', { scarf: ['圍巾', [...row(8, 6, 'uu'), ...row(8, 7, 'uuuu'), ...row(9, 8, 'uuuuu'), ...row(8, 9, 'uu'), ...row(8, 10, 'uw')], '<path fill="#8fb4d6" d="M58 52c8 10 22 16 36 14l1 8c-16 3-34-3-42-14Z"/><path fill="#8fb4d6" d="M62 64l-6 18 9 2 5-16Z"/>'], bell: ['鈴鐺', [...row(9, 7, 'rr'), ...row(10, 8, 'rrrr'), ...row(12, 9, 'yy')], '<path stroke="#d9808a" stroke-width="5" d="M60 56c8 9 20 13 32 12"/><circle fill="#f0cf7e" cx="80" cy="73" r="6"/>'], tie: ['小領結', [...row(9, 7, 'u.u'), ...row(9, 8, 'uuuu'), ...row(10, 9, 'u.u')], '<path fill="#8fb4d6" d="M76 68c-9-8-17-6-16 2 1 7 9 6 16-2ZM76 68c9-6 17-4 15 4-1 6-9 4-15-4Z"/>'] }],
    b: ['身上', { knit: ['條紋毛衣', (x, y) => y % 2 ? 'w' : 'm', `<path fill="#a9cbe6" d="${BP}"/><path stroke="#fff" stroke-width="5" d="M31 57q18 5 37 1M29 68q18 5 37 1M31 78q16 4 32 1"/><path d="${BP}"/>`], dress: ['粉點洋裝', (x, y) => (x + y * 2) % 4 ? 'q' : 'w', `<path fill="#f3c3c8" d="${BP}"/><path stroke="#fff" stroke-width="5" d="M38 54h.1M52 52h.1M62 60h.1M36 68h.1M48 66h.1M58 74h.1M42 79h.1"/>`], rain: ['黃雨衣', (x, y) => x === 8 && y % 2 ? 'w' : 'y', `<path fill="#f3dc98" d="${BP}"/><path d="M58 45q3 18-2 39"/><path stroke-width="4" d="M52 56h.1M52 68h.1"/>`], pj: ['星星睡衣', (x, y) => (x * 3 + y * 5) % 7 ? 'z' : 'y', `<path fill="#b9b2dc" d="${BP}"/><path stroke="#f8e6a6" stroke-width="6" d="M38 54h.1M54 51h.1M46 63h.1M62 62h.1M36 74h.1M54 74h.1"/>`] }]
  };
  const wear = () => doc().wear || {};
/* 寵物：PETS 在 pets.js。衣服用 16 格座標，畫到 36×30 的細格時放大兩倍 */
  const PETS = window.PETS, me = () => PETS[doc().pet] ? doc().pet : 'hare', out = () => [me(), ...(doc().pals || []).filter(k => PETS[k] && k !== me() && has('a:' + k)).slice(0, room())];
  function px(f, wr = wear(), sp = me()) {
    const A = PETS[sp], L = { W: '#ffffff', ...A.c, H: A.c.H || A.c.B, E: '#4b4452' }, q = A.px[f].split('|').map(r => [...r.padEnd(36, '.')]), cl = q.map(r => r.map(() => 0)), [ox, oy] = OFF[f], bd = WEAR.b[1][wr.b], T = TORSO[f];
    const dot = (x, y, c, on) => { for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { const X = (x + 1) * 2 + a, Y = (y + 1) * 2 + b - 1; if (q[Y] && X >= 0 && X < 36 && (!on || 'BSDW'.includes(q[Y][X]))) { q[Y][X] = c; cl[Y][X] = 1; } } };
    if (bd) for (let y = T[2]; y <= T[3] + 1; y++) for (let x = T[0] - 1; x <= T[1] + 1; x++) if (sp !== 'hedgehog' || y > 6) dot(x, y, bd[1](x, y), 1);
    for (const k of ['n', 'h']) { const i = WEAR[k][1][wr[k]]; if (i) for (const [x, y, c] of i[1]) dot(x + ox, y + oy - (k === 'h' ? 1 : 0), c); }
    const by = {}, near = (x, y) => (cl[y] && cl[y][x]) || 0;
    q.forEach((r, y) => r.forEach((c, x) => { let v = cl[y][x] ? C[c] : L[c]; if (c === 'w' && !cl[y][x]) v = '#fff'; if (c === '.') { if (near(x - 1, y) || near(x + 1, y) || near(x, y - 1) || near(x, y + 1)) v = L.K; else return; } (by[v] = by[v] || []).push(`M${x} ${y}h1.02v1.02h-1.02Z`); }));
    return `<svg viewBox="0 0 36 30" shape-rendering="crispEdges" aria-hidden="true">${Object.entries(by).map(([c, d]) => `<path fill="${c}" d="${d.join('')}"/>`).join('')}</svg>`;
  }
  const dd = (wr = wear(), sp = me()) => { const A = PETS[sp], g = k => { const i = WEAR[k][1][wr[k]]; return i ? i[2] : ''; }; return `<svg viewBox="0 0 120 100" aria-hidden="true"><g fill="none" stroke="#5d5560" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${A.a}${g('b') || A.m}<g class="hd">${A.h}${g('h')}</g>${g('n')}</g></svg>`; };
  const pic = (sp, wr = {}) => H.px() ? px('stand', wr, sp) : dd(wr, sp);
  const S = STAMPS => STAMPS; S(Art.STAMPS);
  const mk = (rows, pal) => `<g shape-rendering="crispEdges">${rows.split('|').map((r, y) => [...r].map((c, x) => pal[c] ? `<path fill="${pal[c]}" d="M${2 + x * 8} ${2 + y * 8}h8.1v8.1h-8.1Z"/>` : '').join('')).join('')}</g>`;
  const P = { k: '#4b4452', o: '#eba067', d: '#d58449', g: '#8fb58f', h: '#b4d3a8', w: '#fffdfa', a: '#e09a9a', b: '#f3ced0', y: '#f0d28a', n: '#8a5a45' };
  const dx = (n, c, f, l, w = 3.2) => [n, `<path fill="${c}" transform="translate(4 4)" d="${f}"/><g fill="none" stroke="#4b4452" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="${f}"/><path stroke-width="${w}" d="${l}"/></g>`];
  Object.assign(Art.STAMPS, {
    'px-apple': ['蘋果', mk('......kk....|.....kgggk..|..kkkkgkkk..|.kaaakkaaak.|kawaaaaaaaak|kwaaaaaaaaak|kaaaaaaaaaak|kaaaaaaaaaak|.kaaaaaaaak.|.kaaaaaaaak.|..kaaaaaak..|...kkkkkk...', P)],
    'px-melon': ['西瓜', mk('............|............|............|kkkkkkkkkkkk|kaakaaaakaak|kaaaaakaaaak|khaaakaaaahk|.khaaaakahk.|.kghaaaahgk.|..kgghhggk..|...kkkkkk...|............', P)],
    'px-cookie': ['餅乾', mk('............|...kkkkkk...|..kyyyyyyk..|.kyynnyyyyk.|kyyynnyynnyk|kyyyyyyynnyk|kynnyyyyyyyk|kynnyynnyyyk|.kyyyynnyyk.|..kyyyyyyk..|...kkkkkk...|............', P)],
    'px-pudding': ['布丁', mk('............|.....kk.....|....kaak....|...kkkkkk...|..knnnnnnk..|..knnnnnnk..|.knynnynnyk.|.kyyyyyyyyk.|.kyyyyyyyyk.|kyyyyyyyyyyk|kkkkkkkkkkkk|bbbbbbbbbbbb', P)],
    'dd-apple': dx('塗鴉蘋果', '#ec9a9a', 'M50 34C38 24 16 30 16 54c0 20 14 36 26 34 6-1 10-1 16 0 12 2 26-14 26-34 0-24-22-30-34-20Z', 'M50 34q-1-12 8-20M56 22q12-10 20-2-8 8-20 2M26 50q1-8 8-10'),
    'dd-melon': dx('塗鴉西瓜', '#f0a5a0', 'M12 36c25 5 51 5 76 0-2 28-18 46-38 46S14 64 12 36Z', 'M18 52q32 38 64 0M36 48l1 4M50 52l0 4M64 48l-1 4M44 60l1 4M57 60l-1 4'),
    'dd-cookie': dx('塗鴉餅乾', '#ebc897', 'M50 16c21 0 34 14 34 34S71 84 50 84 16 70 16 50 29 16 50 16Z', 'M38 36h.1M58 32h.1M67 50h.1M48 53h.1M33 58h.1M58 69h.1', 9),
    'dd-pudding': dx('塗鴉布丁', '#f3dc98', 'M30 36h40l12 42q-32 8-64 0Z', 'M28 44q6 8 11 1 6 8 11 0 6 8 11 0 6 7 11-1M10 83q40 8 80 0M50 36q-2-8 4-12'),
    'px-carrot': ['紅蘿蔔', mk('.......kk.kk|......kgkkgk|......kggggk|.....kkgggk.|...kkoookkk.|..koooodok..|.kodooooook.|.koooodok...|kooodook....|koooook.....|kdookk......|.kkk........', P)],
    'px-leaf': ['青菜', mk('....kkkk....|..kkhhhhkk..|.khhghhghhk.|khghhwwhhghk|khhhhwwhghhk|khghhwwhhhgk|.khhhwwhghk.|.kghhwwhhhk.|..khhwwhhk..|...khwwhk...|....kwwk....|....kkkk....', P)],
    'px-cake': ['像素蛋糕', mk('.....kk.....|....kaak....|....kaak....|..kkkkkkkk..|.kwwwwwwwwk.|kwwwwwwwwwwk|kwwbwwbwwbwk|kbbbbbbbbbbk|kaaaaaaaaaak|kbbbbbbbbbbk|kbbbbbbbbbbk|.kkkkkkkkkk.', P)],
    'dd-carrot': ['塗鴉蘿蔔', '<path fill="#f2b483" transform="translate(4 4)" d="M58 36c12 2 14 14 6 22-10 12-26 24-46 32 4-20 12-38 22-48 6-6 12-8 18-6Z"/><g fill="none" stroke="#4b4452" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"><path d="M58 36c12 2 14 14 6 22-10 12-26 24-46 32 4-20 12-38 22-48 6-6 12-8 18-6Z"/><path fill="#a9c9a0" d="M58 37C54 22 60 10 68 12c2 8-2 18-7 25C68 24 80 18 86 24c-2 10-14 14-25 15 10-2 22 0 24 8-6 6-16 2-24-6"/><path d="M46 50l8 5M34 64l8 4M50 68l-5-4"/></g>']
  });
  const hp = rows => `<svg viewBox="0 0 16 14" shape-rendering="crispEdges" aria-hidden="true">${rows.split('|').map((r, y) => [...r].map((c, x) => P[c] ? `<path fill="${c === 'n' ? '#6b4a45' : P[c]}" d="M${x} ${y}h1.02v1.02h-1.02Z"/>` : '').join('')).join('')}</svg>`;
  const hd = i => `<svg viewBox="0 0 100 88" aria-hidden="true"><g fill="none" stroke="#4b4452" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${i}</g></svg>`, DOOR = '<path fill="#8a6a62" d="M38 85c-1-14-1-20 1-25 4-9 19-9 23 0 2 6 2 12 1 25Z"/>';
  const HOUSE = {
    wood: ['小木屋', hp('.......kk.......|......kaak......|.....kaaaak.....|....kaaaaaak....|...kaaaaaaaak...|..kaaaaaaaaaak..|.kkkkkkkkkkkkkk.|..kyyyyyyyyyyk..|..kyyykkkkyyyk..|..kyyknnnnkyyk..|..kyyknnnnkyyk..|..kyyknnnnkyyk..|..kyyknnnnkyyk..|..kkkkkkkkkkkk..'), hd('<path fill="#f0dcae" d="M17 42c0 14 0 28 1 43h65c1-15 1-29 0-43"/><path stroke="#cba062" d="M20 56h15M21 70h14M66 56h14M66 70h13"/><path fill="#e3aaa6" d="M7 45C22 32 36 18 50 5c15 13 29 27 43 40-28-3-58-3-86 0Z"/><path stroke="#fff" d="M34 34l10-10M50 34l12-12"/>' + DOOR)],
    shroom: ['蘑菇屋', hp('.....kkkkkk.....|...kkaawwaakk...|..kaaaawwaaaak..|.kawwaaaaaawwak.|kaawwaaaaaawwaak|kaaaaaawwaaaaaak|kaaaaaawwaaaaaak|.kkkkkkkkkkkkkk.|...kwwwwwwwwk...|...kwwkkkkwwk...|...kwknnnnkwk...|...kwknnnnkwk...|...kwknnnnkwk...|...kkkkkkkkkk...'), hd('<path fill="#fffaf2" d="M25 46c0 14-1 26-4 39h59c-3-13-4-25-4-39"/><path fill="#e59aa2" d="M5 48C5 22 24 5 50 5s45 17 45 43c-30 5-60 5-90 0Z"/><path fill="#fff" stroke="none" d="M28 26a7 6 0 1 0 .1 0ZM54 14a8 6 0 1 0 .1 0ZM76 30a6 6 0 1 0 .1 0ZM50 34a5 4 0 1 0 .1 0Z"/>' + DOOR)],
    carrot: ['蘿蔔屋', hp('....kk.kk.kk....|...kggkggkggk...|....kggggggk....|.....kkkkkk.....|...kkooooookk...|..koooodoooook..|..koooooooodok..|..kodooooooook..|..kooonnnnoook..|..kooonnnnoook..|..kooonnnnoook..|..kooonnnnoook..|..kooonnnnoook..|..kkkkkkkkkkkk..'), hd('<path fill="#a9c9a0" d="M50 24C44 14 34 8 28 13c0 8 10 13 20 13M50 24C46 12 50 2 56 2c6 5 2 16-3 22M52 24c4-10 16-16 21-10 0 8-10 12-20 12"/><path fill="#f2b483" d="M20 50c2-16 14-26 30-26s29 10 31 26c1 14 0 26-4 35H24c-4-9-5-21-4-35Z"/><path stroke="#d58449" d="M27 44l10 3M74 40l-9 3M24 66l8 1M78 64l-9 1"/>' + DOOR)]
  };
  Object.assign(HOUSE, {
    tent: ['小帳篷', hp('.......kk.......|.......kk.......|......kwak......|......kwak......|.....kwaaak.....|.....kwaaak.....|....kwakkaak....|....kwknnkak....|...kwaknnkaak...|...kwknnnnkak...|..kwaknnnnkaak..|..kwknnnnnnkak..|.kwaknnnnnnkaak.|.kkkkkkkkkkkkkk.'), hd('<path fill="#e9b5ae" d="M50 10 8 85h84Z"/><path fill="#fff" d="M50 10 26 85H8Z"/><path fill="#8a6a62" d="M50 38 34 85h32Z"/><path d="M50 10l-5-7M50 10l5-7"/>')],
    castle: ['小城堡', hp('.k...........k..|.kaak........kaak|.k...........k..|kkk.kk.kk.kk.kkk|kwkkwkkwkkwkkwwk|kwwwwwwwwwwwwwwk|kwwckwwwwwwkcwwk|kwwckwwwwwwkcwwk|kwwwwwkkkkwwwwwk|kwwwwknnnnkwwwwk|kwwwwknnnnkwwwwk|kwwwwknnnnkwwwwk|kwwwwknnnnkwwwwk|kkkkkkkkkkkkkkkk'), hd('<path fill="#e9b5ae" d="M18 26V6l14 6-14 6M82 26V6l14 6-14 6"/><path fill="#fffaf2" d="M8 85V28h7v7h7v-7h7v18h9v-7h7v7h10v-7h7v7h9V28h7v7h7v-7h7v57Z"/><path fill="#a9cbe6" d="M15 52h8v12h-8ZM77 52h8v12h-8Z"/>' + DOOR)]
  });
  const PRICE = { h: { bow: 30, straw: 40, beret: 50, santa: 60, crown: 120 }, n: { scarf: 30, tie: 30, bell: 40 }, b: { knit: 60, dress: 60, rain: 60, pj: 80 }, a: { duck: 120, cat: 150, shiba: 180, hedgehog: 200, sheep: 220, fox: 300 }, o: { tent: 120, wood: 150, shroom: 200, carrot: 200, castle: 500 } };
  /* 場景 */
  const tp = rows => (col) => `<svg viewBox="0 0 12 14" shape-rendering="crispEdges" aria-hidden="true">${rows.split('|').map((r, y) => [...r].map((c, x) => { const f = c === 'a' ? col : c === 'b' ? '#fff8' : P[c]; return f ? `<path fill="${f}" d="M${x} ${y}h1.02v1.02h-1.02Z"/>` : ''; }).join('')).join('')}</svg>`, td = f => col => `<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#4b4452" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${f(col)}</g></svg>`;
  const TREE = [tp('...kkkkkk...|.kkaaaaaakk.|.kaabaaaaak.|kaaaaaabaaak|kabaaaaaaaak|kaaaaabaaabk|.kaaaaaaaak.|.kkaabaaakk.|...kkkkkk...|....kddk....|....kddk....|....kddk....|....kddk....|...kkddkk...'), td(c => `<path fill="#cba583" d="M44 98c3-12 3-22 2-34h12c-1 12 0 22 4 34Z"/><path fill="${c}" d="M26 64C8 62 6 42 20 36 20 16 46 6 58 18c18-4 32 12 24 26 12 12 0 28-16 24-12 8-30 6-40-4Z"/><path stroke="#fff" d="M34 40q4-9 13-10M62 34q7 1 9 7"/>`)];
  const PINE = [tp('.....kk.....|....kwwk....|....kggk....|...kwggwk...|...kggggk...|..kwwggwwk..|..kggggggk..|.kwwggggwwk.|.kggggggggk.|kwwgggggwwwk|kkkkkkkkkkkk|.....kdk....|.....kdk....|.....kkk....'), td(() => '<path fill="#cba583" d="M44 98V84h12v14Z"/><path fill="#a9c9a0" d="M50 8 26 42h12L18 64h16L10 86h80L66 64h16L62 42h12Z"/><path stroke="#fff" stroke-width="6" d="M42 26l8-12 8 12M34 60q16-7 32 0"/>')];
  const PALM = [tp('..kkk..kkk..|.kgggkkgggk.|kgggggggggk.|kgkkgggkkggk|kk.kgkdgkkgk|...kk.kdk.kk|......kdk...|......kdk...|.....kdk....|.....kdk....|.....kdk....|....kdk.....|....kdk.....|....kkk.....'), td(() => '<path fill="#d9b48c" d="M50 42c2 20 0 38-8 56h12c6-20 8-38 4-56Z"/><path fill="#a9c9a0" d="M54 42C40 24 22 26 10 40c16-4 30-2 44 2ZM54 42C46 20 56 8 72 6c-4 12-10 24-18 36ZM54 42c16-16 32-14 40 2-14-4-28-6-40-2ZM54 42C40 42 26 52 24 68c14-6 24-14 30-26Z"/>')];
  const SCENE = { meadow: ['草地', '', '#cdd6c1', '', '#8c9a80', TREE, '#aebb9f', ''], sakura: ['櫻花', '', '#dfd8cc', '', '#a89a90', TREE, '#e3c3c2', '#deb3b3'], beach: ['海邊', '', '#e6d8ba', '', '#b9a27a', PALM, '', ''], maple: ['楓葉', '', '#e2d0b4', '', '#b0946e', TREE, '#cf9f78', '#c98f66'], snow: ['下雪', '', '#d3dce1', '', '#9fb0ba', PINE, '', '#bccad3'], night: ['星空', '', '#c5ccd3', '', '#7f8c97', PINE, '', '#d6b868'] };
  const season = () => { const m = new Date().getMonth() + 1; return m === 12 || m < 3 ? 'snow' : m < 5 ? 'sakura' : m < 7 ? 'meadow' : m < 9 ? 'beach' : 'maple'; }, scene = () => SCENE[doc().scene] ? doc().scene : season();
  /* 地面：從透明慢慢變淡色，不畫分隔線；像素用階梯漸層，手繪只有零星的草和筆觸 */
  const ground = k => { const [, , g, , s] = SCENE[k], m = n => `color-mix(in srgb,${g} ${n}%,transparent)`; if (H.px()) return `linear-gradient(transparent 0 6px,${m(14)} 6px 12px,${m(28)} 12px 18px,${m(42)} 18px 27px,${m(56)} 27px)`; return `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='38'%3E%3Cpath d='M72 20l9-1M168 26l10-1M18 30l7 0M120 33l6-1${k === 'beach' || k === 'snow' ? 'M34 14q5-3 10 0M140 15q5-3 10 0' : 'M34 15l-3-6M38 15l2-6M141 17l-3-6M145 17l3-6'}' fill='none' stroke='${s.replace('#', '%23')}' stroke-opacity='.6' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E") 0 0/220px 38px repeat-x,linear-gradient(transparent,${m(48)} 70%)`; };
  function scenery() {
    const k = scene(), S = SCENE[k]; el.style.background = S[1]; el.dataset.sc = k; const g = document.createElement('div'); g.className = 'gnd'; g.style.background = ground(k); let h = '';
    if (S[7] && !calm) for (let i = 0; i < 11; i++) h += k === 'night' ? `<i class="tw" style="background:${S[7]};left:${rnd(1, 98)}%;top:${rnd(4, 52)}px;animation-delay:${-rnd(0, 3)}s"></i>` : `<i class="pt" style="left:${rnd(0, 99)}%;background:${S[7]};animation-duration:${rnd(5, 10)}s;animation-delay:${-rnd(0, 10)}s"></i>`;
    const f = document.createElement('div'); f.className = 'wx'; f.innerHTML = (k === 'beach' ? '<b class="sea"></b>' : '') + h; el.prepend(f, g); const t = document.createElement('span'); t.className = 'tr'; t.innerHTML = S[5][H.px() ? 0 : 1](S[6]); field().prepend(t);
  }
  const FOOD = [['carrot', '紅蘿蔔', 22, '紅蘿蔔最棒了！'], ['leaf', '青菜', 16, '脆脆的，好吃！'], ['berry', '草莓', 14, '甜甜的草莓！'], ['cake', '蛋糕', 18, '哇，是蛋糕！'], ['apple', '蘋果', 16, '蘋果脆脆的！'], ['melon', '西瓜', 14, '好多汁！'], ['cookie', '餅乾', 12, '咔滋咔滋～'], ['pudding', '布丁', 14, '布丁ㄉㄨㄞㄉㄨㄞ的！']];
  let H, el, bun, d, x = 60, dir = 1, mode = 'idle', t = 0, goal = null, foods = [], raf = 0, last = 0, fr = '', live = false, bt = 0, warned = new Set();
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, rnd = (a, b) => a + Math.random() * (b - a);
  const doc = () => Store.get('pet') || (d = d || { id: 'pet', t: 'p', full: 60, at: Date.now(), love: 0 });
  const ready = fn => Store.state === 'wait' ? setTimeout(() => ready(fn), 1200) : fn();
  function coins() { return doc().coin ?? 50; }
  function has(k) { const p = doc(); if (k === 'a:hare') return true; if (p.own) return !!p.own[k]; const w = p.wear || {}; return k === 'h:' + w.h || k === 'n:' + w.n || k === 'b:' + w.b || k === 'o:' + p.house; }
  function keep(p) { if (!p.own) { const w = p.wear || {}; p.own = {}; for (const k of ['h', 'n', 'b']) if (w[k]) p.own[k + ':' + w[k]] = 1; if (p.house) p.own['o:' + p.house] = 1; } if (p.coin == null) p.coin = 50; }
  /* key 同一天只給一次；cap 是這類一天最多幾次 */
  function earn(n, key, cap) { ready(() => { const p = doc(), t = H.today(); keep(p); if (!p.got || p.got.d !== t) p.got = { d: t, k: {} }; const pre = key.split(':')[0]; if (p.got.k[key] || (cap && Object.keys(p.got.k).filter(k => k.split(':')[0] === pre).length >= cap)) return; p.got.k[key] = 1; p.coin += n; Store.put(p); info(); fly('+' + n); }); }
  function fly(t) { if (!live) return; const h = document.createElement('span'); h.className = 'cn'; h.innerHTML = Art.sticker(H.px() ? 'px-coin' : 'dd-coin') + `<b>${t}</b>`; h.style.left = Math.max(0, x + 8) + 'px'; field().append(h); setTimeout(() => h.remove(), 1900); }
  const nm = k => k === 'hare' ? H.name() : ((doc().nms || {})[k] || '').trim() || PETS[k].n;
  const full = () => { const p = doc(); return Math.max(0, Math.min(100, p.full - (Date.now() - p.at) / 36e5 * 4)); };
  const lv = () => Math.floor(Math.sqrt((doc().love || 0) / 2)) + 1;
  const field = () => el.querySelector('.fld');
  function bump(f, l) { if (Store.state === 'wait') return ready(() => bump(f, l)); const p = doc(), o = lv(); p.full = Math.min(100, full() + f); p.at = Date.now(); p.love = (p.love || 0) + l; Store.put(p); info(); if (lv() > o) { say(`和你更親近了！親密 Lv.${lv()}`); hearts(6); } }
  function info() { if (!el) return; const f = Math.round(full() / 20); el.querySelector('.nm').textContent = nm(me()); el.querySelector('.lv').innerHTML = `<span>Lv.${lv()}</span><span class="co" aria-label="金幣 ${coins()}">${Art.sticker(H.px() ? 'px-coin' : 'dd-coin')}${coins()}</span>`; const b = el.querySelector('.fu'); b.setAttribute('aria-label', `飽足度 ${Math.round(full())}%`); b.innerHTML = Array.from({ length: 5 }, (_, i) => `<i class="${i < f ? '' : 'off'}">${Art.sticker(H.px() ? 'px-heart' : 'dd-heart')}</i>`).join(''); }
  function say(s, ms = 3200) { const b = el.querySelector('.bb'); b.textContent = s; b.hidden = false; clearTimeout(bt); bt = setTimeout(() => b.hidden = true, ms); place(); }
  function hearts(n) { const f = field(); for (let i = 0; i < n; i++) { const h = document.createElement('span'); h.className = 'ht'; h.innerHTML = Art.sticker(H.px() ? 'px-heart' : 'dd-heart'); h.style.left = x + rnd(6, 62) + 'px'; h.style.animationDelay = i * .12 + 's'; f.append(h); setTimeout(() => h.remove(), 1700 + i * 120); } }
  let dk = '';
  function frame(f) { const w = wear(), k = [me(), w.h, w.n, w.b].join(); if (fr === f + H.px() + k) return; fr = f + H.px() + k; bun.dataset.f = f; const b = bun.firstChild; if (H.px()) { b.innerHTML = px(f); dk = ''; } else if (dk !== k || !b.querySelector('.hd')) { b.innerHTML = dd(); dk = k; } }
  function place(y = 0) { const X = H.px() ? Math.round(x / 2) * 2 : x, Y = H.px() ? Math.round(y / 2) * 2 : y; bun.style.transform = `translate(${X}px,${-Y}px)`; bun.firstChild.style.transform = dir < 0 ? 'scaleX(-1)' : ''; const b = el.querySelector('.bb'); if (!b.hidden) { const w = b.offsetWidth, m = field().clientWidth; b.style.left = Math.max(0, Math.min(m - w, x + 40 - w / 2)) + 'px'; } }
  /* 同行的寵物：自己散步，不搶食物；窄螢幕最多一隻，寬螢幕兩隻 */
  let pals = [];
  const room = () => innerWidth <= 700 ? 1 : 2;
  function mates() {
    for (const o of pals) o.el.remove(); pals = out().slice(1).map((k, i) => { const e = document.createElement('button'); e.className = 'bun pal'; e.dataset.i = i; e.setAttribute('aria-label', '摸摸' + nm(k)); e.innerHTML = '<span></span>'; field().append(e); const o = { k, el: e, x: x > wide() / 2 ? i * 90 : Math.max(0, wide() - i * 90), dir: i % 2 ? 1 : -1, mode: 'idle', t: rnd(300, 2200), gx: 0, f: '' }; pose(o, 'stand'); set(o, 0); return o; });
  }
  function pose(o, f) { if (o.f === f) return; const b = o.el.firstChild; if (H.px() || !o.f) b.innerHTML = H.px() ? px(f, {}, o.k) : dd({}, o.k); o.f = f; o.el.dataset.f = f; }
  function set(o, y) { const q = H.px() ? 2 : 1; o.el.style.transform = `translate(${Math.round(o.x / q) * q}px,${-Math.round(y / q) * q}px)`; o.el.firstChild.style.transform = o.dir < 0 ? 'scaleX(-1)' : ''; }
  /* 挑一個離大家遠一點的位置 */
  function spot(o) { const T = [...(o ? [x] : []), ...pals.filter(q => q !== o).map(q => q.mode === 'walk' ? q.gx : q.x)]; let b = 0, s = -1; for (let i = 0; i < 9; i++) { const c = i === 0 ? 0 : i === 1 ? wide() : rnd(0, wide()), m = Math.min(76, ...T.map(v => Math.abs(v - c))) + rnd(0, 4); if (m > s) { s = m; b = c; } } return b; }
  function stroll(o, dt, n) {
    o.t -= dt; let y = 0;
    if (o.mode === 'walk') { const dx = o.gx - o.x, v = .06 * dt; if (Math.abs(dx) <= v) { o.mode = 'idle'; o.t = rnd(1500, 5200); } else { o.dir = dx > 0 ? 1 : -1; o.x += o.dir * v; const ph = (n / 400 + .5) % 1; y = Math.sin(ph * Math.PI) * 9; pose(o, ph > .15 && ph < .85 ? 'hop' : 'stand'); } }
    else if (o.mode === 'happy') { y = Math.abs(Math.sin(n / 150)) * 18; pose(o, y > 6 ? 'hop' : 'stand'); if (o.t <= 0) { o.mode = 'idle'; o.t = 1500; } }
    else if (o.mode === 'nap') { pose(o, 'sleep'); if (o.t <= 0) { o.mode = 'idle'; o.t = 900; } }
    else { pose(o, 'stand'); if (o.t <= 0) { const r = Math.random(); if (calm) o.t = 4000; else if (r < (night() ? .7 : .15)) { o.mode = 'nap'; o.t = rnd(7000, 15000); } else { o.mode = 'walk'; o.gx = spot(o); } } else if (Math.abs(o.x - x) < 50 && mode !== 'walk' && !calm) o.t -= dt * 4; }
    set(o, y);
  }
  const wide = () => Math.max(80, field().clientWidth - 84), night = () => { const h = new Date().getHours(); return h >= 23 || h < 6; };
  function to(m, ms) { mode = m; t = ms; }
  function next() {
    if (foods.length) { goal = foods[0]; return to('walk', 9e9); }
    const r = Math.random(); if (calm) return to('idle', 4000);
    if (night() && r < .7 || r < .1) { if (doc().house) { goal = { x: 8, home: 1 }; return to('walk', 9e9); } return to('sleep', rnd(9000, 18000)); }
    if (r < .5) { goal = { x: pals.length ? spot(null) : rnd(0, wide()) }; return to('walk', 9e9); }
    if (r < .6 && full() < 25) say('肚子有點餓了…');
    to('idle', rnd(1400, 4200));
  }
  function step(n) {
    raf = 0; if (!live) return; const dt = Math.min(60, n - last || 16); last = n; t -= dt; let y = 0;
    if (mode === 'walk') {
      if (foods.length && !goal.k) goal = foods[0];
      const gx = goal.k ? Math.max(0, Math.min(wide(), goal.x - (goal.x > x + 40 ? 74 : 2))) : goal.x, dx = gx - x; if (Math.abs(dx) > 2) dir = dx > 0 ? 1 : -1;
      const v = (goal.k ? .16 : .075) * dt, ph = (n / (goal.k ? 260 : 380)) % 1;
      if (Math.abs(dx) <= v || calm) { x = gx; if (goal.k) { dir = goal.x > x + 40 ? 1 : -1; to('eat', 1900); } else if (goal.home) to('sleep', rnd(12000, 24000)); else to('idle', rnd(900, 2600)); } else { x += Math.sign(dx) * v; y = Math.sin(ph * Math.PI) * (goal.k ? 17 : 11); frame(ph > .15 && ph < .85 ? 'hop' : 'stand'); }
    } else if (mode === 'eat') {
      frame(Math.floor(n / 190) % 2 ? 'eat' : 'stand'); if (goal.el) goal.el.style.setProperty('--e', Math.min(1, 1 - t / 1900));
      if (t <= 0) { const g = goal; g.el.remove(); foods = foods.filter(f => f !== g); goal = null; const w = full(); hearts(3); bump(g.v, 1); say(w > 92 ? '好飽喔，嗝～' : g.s); to('happy', 1100); }
    } else if (mode === 'happy') { y = Math.abs(Math.sin(n / 150)) * 20; frame(y > 6 ? 'hop' : 'stand'); if (t <= 0) next(); }
    else if (mode === 'sleep') { frame('sleep'); if (foods.length || t <= 0) { el.classList.remove('zz'); next(); } }
    else { frame('stand'); if (t <= 0 || foods.length) next(); }
    el.classList.toggle('zz', mode === 'sleep'); el.classList.toggle('in', mode === 'sleep' && !!(goal && goal.home)); place(y); for (const o of pals) stroll(o, dt, n); raf = requestAnimationFrame(step);
  }
  function drop(k, fx) { const f = FOOD.find(f => f[0] === k); if (!f || foods.length > 5) return; const m = field().clientWidth, X = Math.max(20, Math.min(m - 20, fx == null ? rnd(40, m - 40) : fx)), e = document.createElement('span'); e.className = 'fd'; e.innerHTML = Art.sticker((H.px() ? 'px-' : 'dd-') + k); e.style.left = X + 'px'; field().append(e); foods.push({ k, el: e, x: X, v: f[2], s: f[3] }); if (mode !== 'eat' && mode !== 'walk') next(); }
  function build() {
    const q = quick(); foods = []; goal = null; fr = ''; dk = ''; mode = 'idle'; t = 900;
    el.innerHTML = `<div class="inf"><b class="nm"></b><span class="lv"></span><span class="fu" role="img"></span></div><div class="fld"><button class="bun me" aria-label="摸摸${nm(me()).replace(/[&<>"]/g, '')}"><span></span><em>z</em></button><div class="bb" role="status" hidden></div></div><div class="fds" role="group" aria-label="餵食">${q.map(k => FOOD.find(f => f[0] === k)).map(f => `<button data-food="${f[0]}" aria-label="餵${f[1]}">${Art.sticker((H.px() ? 'px-' : 'dd-') + f[0])}</button>`).join('')}<button class="box1" data-pet="box">裝扮</button></div>`; const h = HOUSE[doc().house]; if (h) { const e = document.createElement('button'); e.className = 'hs'; e.dataset.pet = 'home'; e.setAttribute('aria-label', h[0]); e.innerHTML = h[H.px() ? 1 : 2] + '<em>z</em>'; field().prepend(e); }
    scenery(); bun = el.querySelector('.me'); info(); frame('stand'); x = Math.min(x, wide()); place(); pals = []; mates();
  }
  const quick = () => { const q = (doc().q || []).filter(k => FOOD.some(f => f[0] === k)); for (const f of FOOD) if (q.length < 3 && !q.includes(f[0])) q.push(f[0]); return q.slice(0, 3); };
  function setP(o) { const p = doc(); keep(p); p.full = full(); p.at = Date.now(); Object.assign(p, o); Store.put(p); }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function box() {
    const S = k => Art.sticker((H.px() ? 'px-' : 'dd-') + k), w = wear(), hs = doc().house || '', b = (a, v, on, art, l, pr) => `<button data-pet="${a}" data-v="${v}" aria-pressed="${on}"><span>${art}</span>${l}${pr ? `<small>${S('coin')}${pr}</small>` : ''}</button>`, pr = (k, v) => has(k + ':' + v) ? 0 : PRICE[k][v];
    const one = (k, v) => { const o = { [k]: v }; return H.px() ? px('stand', o) : dd(o); };
    H.dlg(`<div class="box pbx"><div class="pv">${H.px() ? px('stand') : dd()}</div><h2>${esc(nm(me()))}的小箱子</h2><p class="cash">${S('coin')}${coins()} 金幣</p><p class="none" style="padding:0">打卡、完成待辦、記帳、寫筆記都能賺金幣。</p><h3>寵物</h3><p class="none" style="padding:0 0 8px">點一下買新朋友。已經有的，點一下帶出門，再點一下回家休息。衣服穿在帶頭的那隻身上。</p><div class="pg">${Object.keys(PETS).map(k => { const o = has('a:' + k), i = out().indexOf(k); return b('pet', k, i >= 0, pic(k), esc(o ? nm(k) : PETS[k].n) + (o ? `<small class="st">${i === 0 ? '帶頭' : i > 0 ? '同行' : '休息中'}</small>` : ''), o ? 0 : PRICE.a[k]); }).join('')}</div><h3>食物</h3><div class="pg">${FOOD.map(f => b('food', f[0], false, S(f[0]), f[1])).join('')}</div>${Object.entries(WEAR).map(([k, [t, l]]) => `<h3>${t}</h3><div class="pg">${b('w' + k, '', !w[k], '', '不穿戴')}${Object.entries(l).map(([v, i]) => b('w' + k, v, w[k] === v, one(k, v), i[0], pr(k, v))).join('')}</div>`).join('')}<h3>小房子</h3><div class="pg">${b('house', '', !hs, '', '不放')}${Object.entries(HOUSE).map(([v, h]) => b('house', v, hs === v, h[H.px() ? 1 : 2], h[0], pr('o', v))).join('')}</div><h3>場景</h3><div class="pg">${b('scene', '', !doc().scene, SCENE[season()][5][H.px() ? 0 : 1](SCENE[season()][6]), '跟著季節')}${Object.entries(SCENE).map(([v, c]) => b('scene', v, doc().scene === v, `<em style="background:${c[1] || '#fff'}">${c[5][H.px() ? 0 : 1](c[6])}</em>`, c[0])).join('')}</div><div class="acts"><button class="btn" data-act="close">完成</button></div></div>`);
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-pet]'); if (!b) return; const a = b.dataset.pet, v = b.dataset.v, bx = document.querySelector('#dlg .box'), y = bx ? bx.scrollTop : 0;
    if (a === 'box') return box(); if (a === 'home') { if (mode !== 'eat' && mode !== 'sleep' && !foods.length) { goal = { x: 8, home: 1 }; to('walk', 9e9); } else if (mode === 'sleep') { to('happy', 900); goal = null; say('睡得好飽！'); } return; }
    if (a === 'food') { H.close(); setP({ q: [v, ...quick().filter(k => k !== v)].slice(0, 3) }); build(); return drop(v); }
    if (a === 'pet' && has('a:' + v)) { const o = out(); if (o.includes(v)) { if (o.length < 2) { say('要有一隻留下來陪你喔'); return; } o.splice(o.indexOf(v), 1); } else o.unshift(v); setP({ pet: o[0], pals: o.slice(1, 3) }); build(); to('happy', 1000); box(); const m = document.querySelector('#dlg .box'); if (m) m.scrollTop = y; return; }
    const ky = a === 'pet' ? 'a' : a === 'house' ? 'o' : a[0] === 'w' ? a[1] : '';
    if (a === 'buy') { const [k, id] = v.split(':'), n = PRICE[k][id], p = doc(); keep(p); if (p.coin < n) return box(); p.coin -= n; p.own[v] = 1; const o = out(); setP(k === 'a' ? { pet: id, pals: o.slice(0, 2) } : k === 'o' ? { house: id } : { wear: { ...wear(), [k]: id } }); build(); to('happy', 1500); box(); return say(k === 'a' ? '你好！以後請多多指教' : k === 'o' ? '新家！好喜歡！' : '謝謝你，好漂亮！'); }
    if (ky && v && !has(ky + ':' + v)) { const n = PRICE[ky][v], it = ky === 'a' ? [PETS[v].n] : ky === 'o' ? HOUSE[v] : WEAR[ky][1][v], c = coins(), art = ky === 'a' ? pic(v) : ky === 'o' ? it[H.px() ? 1 : 2] : H.px() ? px('stand', { ...wear(), [ky]: v }) : dd({ ...wear(), [ky]: v }); return H.dlg(`<div class="box pbx buy"><div class="pv">${art}</div><h2>${it[0]}</h2><p>${c >= n ? `${ky === 'a' ? `要用 ${n} 金幣帶牠回家嗎？` : `要用 ${n} 金幣換嗎？`}你現在有 ${c} 金幣。` : `需要 ${n} 金幣，還差 ${n - c}。再打幾次卡就有了！`}</p><div class="acts">${c >= n ? `<button class="btn" data-pet="buy" data-v="${ky}:${v}">${ky === 'a' ? '帶牠回家' : '換這個'}</button>` : ''}<button class="btn p3" data-pet="box">${c >= n ? '再想想' : '返回'}</button></div></div>`); }
    if (a === 'scene') { setP({ scene: v }); build(); } else if (a === 'house') { setP({ house: v }); build(); } else { setP({ wear: { ...wear(), [a[1]]: v } }); if (v) { to('happy', 1000); } }
    box(); const n = document.querySelector('#dlg .box'); if (n) n.scrollTop = y;
  });
  let pd = 0, drag = null;
  function init(h) {
    H = h; el = document.getElementById('pet');
    el.addEventListener('click', e => { const pl = e.target.closest('.pal'), o = pl && pals[pl.dataset.i]; if (o) { o.mode = 'happy'; o.t = 1100; const X = x; x = o.x; hearts(2); x = X; } else if (e.target.closest('.bun')) { const n = Date.now(), first = n - pd > 20000; hearts(first ? 3 : 1); if (mode === 'sleep') say('嗯…還想睡…'); else if (mode !== 'eat' && !(mode === 'walk' && goal && goal.k)) { to('happy', 800); say(['摸摸好舒服', '嘿嘿', '最喜歡你了', '陪我玩嘛'][Math.floor(Math.random() * 4)], 1800); } if (first) { pd = n; bump(0, 1); } } const b = e.target.closest('[data-food]'); if (b && e.detail === 0) drop(b.dataset.food); });
    el.addEventListener('pointerdown', e => { const b = e.target.closest('[data-food]'); if (!b) return; e.preventDefault(); drag = { k: b.dataset.food, x: e.clientX, y: e.clientY, g: null, h: b.innerHTML }; });
    addEventListener('pointermove', e => { if (!drag) return; if (!drag.g && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 8) { drag.g = document.createElement('span'); drag.g.className = 'gh'; drag.g.innerHTML = drag.h; document.body.append(drag.g); } if (drag.g) drag.g.style.transform = `translate(${e.clientX - 24}px,${e.clientY - 24}px)`; });
    const up = e => { if (!drag) return; const g = drag; drag = null; if (g.g) g.g.remove(); if (e.type === 'pointercancel') return; if (!g.g) return drop(g.k); const r = field().getBoundingClientRect(); if (e.clientY > r.top - 50) drop(g.k, e.clientX - r.left); };
    addEventListener('pointerup', up); addEventListener('pointercancel', up); document.addEventListener('visibilitychange', sync); addEventListener('resize', () => { if (!live) return; x = Math.min(x, wide()); for (const o of pals) o.x = Math.min(o.x, wide()); if (pals.length !== out().length - 1) mates(); });
    setInterval(() => { if (live) { info(); remind(); } }, 30000);
  }
  function remind() { const e = H.soon(); if (e && !warned.has(e.key)) { warned.add(e.key); if (mode === 'sleep') to('happy', 1500); say(`${e.min} 分鐘後：${e.title}`, 12000); } }
  let want = false, px0 = null;
  function show(v) { want = v; el.hidden = !v; if (v && px0 !== H.px()) { px0 = H.px(); build(); } sync(); if (v) { info(); setTimeout(() => want && remind(), 1200); } }
  function sync() { live = want && !document.hidden; if (live && !raf) { last = performance.now(); raf = requestAnimationFrame(step); } }
  window.Pet = { init, who: () => nm(me()), kind: () => PETS[me()].n, rename(v) { const p = doc(); if (me() === 'hare') return false; keep(p); p.nms = { ...p.nms, [me()]: v }; Store.put(p); info(); return true; },  show, info, earn, coins, party(t) { if (!live) return; to('happy', 2600); hearts(8); say(t, 5000); }, say: t => live && say(t), cheer() { if (!live) return; drop('berry', x + 40); say('完成了！請我吃草莓'); }, reset() { px0 = null; } };
})();
