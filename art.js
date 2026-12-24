/* 印章、紙膠帶、項目符號、分隔線：全部是手繪向量圖。a=主色 b=淡色 w=白 k=線條色 */
(function () {
  const eye = (x1, x2, y, r = 2.6) => `<circle class="k" cx="${x1}" cy="${y}" r="${r}"/><circle class="k" cx="${x2}" cy="${y}" r="${r}"/>`;
  const cheek = (x1, x2, y) => `<ellipse class="p" cx="${x1}" cy="${y}" rx="5" ry="3.2"/><ellipse class="p" cx="${x2}" cy="${y}" rx="5" ry="3.2"/>`;
  const smile = (x, y, w = 4) => `<path class="l" d="M${x - w} ${y}q${w / 2} ${w} ${w} 0q${w / 2} ${w} ${w} 0"/>`;
  const petals = (n, r, d, c) => Array.from({ length: n }, (_, i) => `<circle class="${c}" cx="${50 + d * Math.cos(i * 2 * Math.PI / n - 1.57)}" cy="${50 + d * Math.sin(i * 2 * Math.PI / n - 1.57)}" r="${r}"/>`).join('');
  const star5 = (cx, cy, R, r) => { let s = ''; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - 1.5708, q = i % 2 ? r : R; s += (i ? 'L' : 'M') + (cx + q * Math.cos(a)).toFixed(1) + ' ' + (cy + q * Math.sin(a)).toFixed(1); } return s + 'Z'; };
  const HEART = 'M50 84C20 62 12 47 16 33c4-14 24-17 34 0 10-17 30-14 34 0 4 14-4 29-34 51Z';
  const CLOUD = 'M27 74c-13 0-18-10-15-18 2-6 8-9 13-9 0-13 10-21 21-20 9 0 15 6 18 13 13-3 24 5 24 17 0 11-8 17-17 17Z';
  const face = m => `<circle class="b" cx="50" cy="50" r="38"/><path class="a" opacity=".35" d="M20 74a38 38 0 0 0 66-12 40 40 0 0 1-66 12Z"/>${cheek(28, 72, 58)}${m}`;

  const STAMPS = {
    bear: ['小熊', `<circle class="a" cx="25" cy="28" r="13"/><circle class="a" cx="75" cy="28" r="13"/><circle class="b" cx="25" cy="29" r="6"/><circle class="b" cx="75" cy="29" r="6"/><ellipse class="a" cx="50" cy="54" rx="37" ry="33"/><ellipse class="w" cx="50" cy="64" rx="15" ry="11"/>${eye(34, 66, 51, 3)}<ellipse class="k" cx="50" cy="59" rx="4.4" ry="3"/>${smile(50, 65)}${cheek(26, 74, 62)}`],
    bunny: ['小兔', `<path class="b" d="M34 44C22 24 24 6 32 5s15 18 13 38ZM66 44C78 24 76 6 68 5S53 23 55 43Z"/><path class="a" opacity=".6" d="M35 36c-6-12-6-23-3-23s7 11 7 22ZM65 36c6-12 6-23 3-23s-7 11-7 22Z"/><ellipse class="b" cx="50" cy="64" rx="33" ry="28"/>${eye(37, 63, 62, 3)}<path class="a" d="M46.500 67h7l-3.500 4Z"/>${smile(50, 71)}${cheek(28, 72, 71)}`],
    cat: ['貓咪', `<path class="b" d="M18 50 19 17 40 30h20l21-13 1 33c4 24-12 37-32 37S14 74 18 50Z"/><path class="a" d="m24 26 11 8-10 8ZM76 26l-11 8 10 8ZM45 29h3v13ZM51 29h4l-3 13Z"/>${eye(35, 65, 56, 3)}<path class="a" d="M46.500 61h7l-3.500 4Z"/>${smile(50, 65)}<path class="l" d="M12 58l13 2M12 68l13-2M88 58l-13 2M88 68l-13-2"/>${cheek(28, 72, 66)}`],
    chick: ['小雞', `<path class="a" d="M46 17q-2-10 4-12 1 6 7 4-3 5-6 9Z"/><circle class="b" cx="50" cy="52" r="35"/><path class="a" opacity=".55" d="M16 55q-9 4-7 14 9 2 16-6ZM84 55q9 4 7 14-9 2-16-6Z"/>${eye(37, 63, 47, 3)}<path class="a" d="m43 54 7-4 7 4-7 6Z"/>${cheek(28, 72, 57)}<path class="l" d="M41 86v6m-4 0h8M59 86v6m-4 0h8"/>`],
    cloud: ['雲朵', `<path class="b" d="${CLOUD}"/><path class="w" opacity=".75" d="M33 43q3-9 13-9-8 4-9 11Z"/>${eye(41, 60, 56)}${smile(50.500, 60, 3.500)}${cheek(33, 68, 62)}`],
    star: ['星星', `<path class="a" stroke-linejoin="round" style="stroke:currentColor;stroke-width:9" d="${star5(50, 52, 34, 18)}"/>${eye(41, 59, 51)}${smile(50, 56, 3.500)}${cheek(34, 66, 57)}`],
    heart: ['愛心', `<path class="a" d="${HEART}"/><path class="w" opacity=".55" d="M24 36q2-10 12-10-7 4-8 12Z"/>`],
    flower: ['小花', `${petals(6, 15, 24, 'a')}<circle class="w" cx="50" cy="50" r="15"/>${eye(45, 55, 49, 1.800)}${smile(50, 53, 2.500)}`],
    tulip: ['鬱金香', `<path class="g" d="M48 50h4v42h-4Z"/><path class="g" d="M49 88C30 86 24 72 25 60c14 2 24 13 24 28ZM51 88c19-2 25-16 24-28-14 2-24 13-24 28Z"/><path class="a" d="M29 14q12 4 21-6 9 10 21 6c4 24-4 40-21 40S25 38 29 14Z"/><path class="b" d="M50 8q9 12 8 26c-1 10-4 16-8 20-4-4-7-10-8-20Q41 20 50 8Z"/>`],
    berry: ['草莓', `<path class="a" d="M50 92C26 82 12 60 17 41c4-14 20-16 33-9 13-7 29-5 33 9 5 19-9 41-33 51Z"/><path class="g" d="M50 36 30 41l6-13-13-5 17-2 10-15 10 15 17 2-13 5 6 13Z"/><g class="w"><ellipse cx="33" cy="54" rx="2" ry="3"/><ellipse cx="50" cy="50" rx="2" ry="3"/><ellipse cx="67" cy="54" rx="2" ry="3"/><ellipse cx="42" cy="66" rx="2" ry="3"/><ellipse cx="59" cy="66" rx="2" ry="3"/><ellipse cx="50" cy="79" rx="2" ry="3"/></g>`],
    coffee: ['咖啡', `<path class="l" d="M37 24q-6-7 0-13M52 24q-6-7 0-13"/><path d="M72 42h6a13 13 0 0 1 0 28h-9" fill="none" style="stroke:currentColor;stroke-width:6"/><path class="a" d="M16 34h58v28a24 24 0 0 1-24 24H40a24 24 0 0 1-24-24Z"/><ellipse class="b" cx="45" cy="35" rx="29" ry="7"/><ellipse class="k" opacity=".55" cx="45" cy="35.500" rx="23" ry="4.500"/>${eye(36, 54, 58)}${smile(45, 62, 3.500)}`],
    boba: ['珍奶', `<path class="k" opacity=".6" d="m54 4 7 1-5 24h-7Z"/><path class="b" d="M24 27h52l-7 60q-1 6-7 6H38q-6 0-7-6Z"/><path class="a" opacity=".75" d="M26 42h48l-5 45q-1 6-7 6H38q-6 0-7-6Z"/><rect class="w" x="20" y="21" width="60" height="8" rx="4"/>${eye(42, 58, 57)}${smile(50, 61, 3)}<g class="k"><circle cx="38" cy="85" r="4"/><circle cx="48" cy="87" r="4"/><circle cx="58" cy="85" r="4"/><circle cx="43" cy="77" r="4"/><circle cx="54" cy="77" r="4"/><circle cx="64" cy="78" r="4"/></g>`],
    cake: ['蛋糕', `<path class="a" d="M47 8q8 0 6 8-7 2-8-4Z"/><circle class="a" cx="50" cy="22" r="8"/><path class="w" d="M15 42q0-13 35-13t35 13v10H15Z"/><path class="b" d="M15 48h70v34q0 6-6 6H21q-6 0-6-6Z"/><path class="w" d="M15 44h70v10q-5 9-11 0-6 11-12 0-6 9-12 0-6 11-12 0-6 9-12 0-6 9-11 0Z"/><path class="a" opacity=".6" d="M15 68h70v7H15Z"/>`],
    toast: ['吐司', `<path class="a" d="M22 45C8 38 12 15 34 15h32c22 0 26 23 12 30v35q0 7-7 7H29q-7 0-7-7Z"/><path class="b" d="M29 42c-12-4-8-20 7-20h28c15 0 19 16 7 20v32q0 6-6 6H35q-6 0-6-6Z"/>${eye(41, 59, 48)}${smile(50, 53, 3.500)}${cheek(35, 65, 55)}`],
    rice: ['飯糰', `<path class="w" style="stroke:currentColor;stroke-width:3" d="M50 12c7 0 11 5 15 12l19 38c6 12 0 22-13 22H29c-13 0-19-10-13-22l19-38c4-7 8-12 15-12Z"/><path class="k" opacity=".8" d="M36 58h28v26H36Z"/>${eye(41, 59, 45)}${smile(50, 49, 3)}${cheek(33, 67, 51)}`],
    leaf: ['葉子', `<path class="g" d="M16 84C8 44 34 14 86 14c2 50-26 78-62 66Z"/><path class="l" d="M14 88 64 36M34 67V48M34 67h20M48 53V38M48 53h15"/>`],
    moon: ['月亮', `<path class="a" d="M62 12A39 39 0 1 0 88 62 32 32 0 0 1 62 12Z"/><path class="l" d="M28 52q4 4 8 0M46 58q4 4 8 0"/><path class="b" d="${star5(80, 26, 9, 4)}"/><circle class="p" cx="30" cy="61" r="4"/>`],
    sun: ['太陽', `<g style="stroke:currentColor;stroke-width:6;stroke-linecap:round"><path d="M50 7v9M50 84v9M7 50h9M84 50h9M20 20l6 6M74 74l6 6M80 20l-6 6M26 74l-6 6"/></g><circle class="b" cx="50" cy="50" r="27"/>${eye(41, 59, 48)}${smile(50, 53, 3.500)}${cheek(34, 66, 55)}`],
    rain: ['雨傘', `<path class="l" style="stroke-width:4" d="M50 20v60q0 9 8 9t8-8"/><path class="a" d="M8 54C10 28 28 15 50 15s40 13 42 39q-7-8-14 0-7-8-14 0-7-8-14 0-7-8-14 0-7-8-14 0-7-8-14 0Z"/><path class="b" d="M50 15c-9 9-14 22-14 39 7-8 14-1 14 0 0-1 7-8 14 0 0-17-5-30-14-39Z"/>`],
    snow: ['雪人', `<circle class="b" cx="50" cy="67" r="25"/><circle class="b" cx="50" cy="35" r="19"/><path class="a" d="M33 46q17 9 34 0l1 7q-7 4-10 4l2 14h-8l-2-13q-9 0-18-5Z"/>${eye(43, 57, 33)}<path class="a" d="m50 37 9 3-9 2Z"/><path class="k" opacity=".75" d="M37 9h26v11h6v4H31v-4h6Z"/>`],
    bow: ['蝴蝶結', `<path class="a" d="M46 46C30 24 12 22 10 32c-3 12-1 28 4 36 6 6 20-2 32-14ZM54 46c16-22 34-24 36-14 3 12 1 28-4 36-6 6-20-2-32-14Z"/><path class="b" d="M46 54 28 88l11-4 5 8 9-34ZM54 54l18 34-11-4-5 8-9-34Z"/><rect class="b" x="41" y="40" width="18" height="19" rx="7"/>`],
    paw: ['肉球', `<ellipse class="a" cx="50" cy="66" rx="25" ry="20"/><ellipse class="a" cx="20" cy="44" rx="9" ry="12"/><ellipse class="a" cx="39" cy="26" rx="9" ry="13"/><ellipse class="a" cx="61" cy="26" rx="9" ry="13"/><ellipse class="a" cx="80" cy="44" rx="9" ry="12"/>`],
    clip: ['迴紋針', `<path d="M36 34v34a14 14 0 0 0 28 0V27a10 10 0 0 0-20 0v39a5 5 0 0 0 10 0V36" fill="none" style="stroke:currentColor;stroke-width:5;stroke-linecap:round"/>`],
    bulb: ['點子', `<path class="b" d="M50 9c18 0 30 13 30 29 0 13-9 18-13 29H33C29 56 20 51 20 38 20 22 32 9 50 9Z"/><path class="a" d="M35 71h30v6H35ZM38 80h24v5H38ZM43 88h14l-4 5h-6Z"/>${eye(41, 59, 38)}${smile(50, 43, 3.500)}`]
  };
  /* 像素圖：每個字元是一格 */
  const PX = {
    bunny: ['像素兔', '..bb....bb..|..ba....ab..|..ba....ab..|..ba....ab..|..bb....bb..|.bbbbbbbbbb.|bbbbbbbbbbbb|bbkbbbbbbkbb|bbkbbkkbbkbb|bppbbbbbbppb|bbbbbbbbbbbb|.bbbbbbbbbb.'],
    cat: ['像素貓', 'aa........aa|aba......aba|abbaaaaaabba|aaaaaaaaaaaa|aaaaaaaaaaaa|aakaaaaaakaa|aakaaaaaakaa|aaaaakkaaaaa|appaaaaaappa|aaaakaakaaaa|.aaaakkaaaa.|..aaaaaaaa..'],
    chick: ['像素雞', '.....yy.....|...yyyyyy...|..yyyyyyyy..|.yyyyyyyyyy.|.ykyyyyyyky.|.ykyyooyyky.|yyyyooooyyyy|yyppyooyppyy|yyyyyyyyyyyy|.yyyyyyyyyy.|..yyyyyyyy..|...o....o...'],
    heart: ['像素心', '..kk....kk..|.kaak..kaak.|kawaakkaaaak|kwaaaaaaaaak|kaaaaaaaaaak|kaaaaaaaaaak|.kaaaaaaaak.|..kaaaaaak..|...kaaaak...|....kaak....|.....kk.....|............'],
    star: ['像素星', '.....kk.....|....kyyk....|....kyyk....|kkkkyyyykkkk|kyyyyyyyyyyk|.kyykyykyyk.|..kykyykyk..|..kyyyyyyk..|.kyyyyyyyyk.|.kyyykkyyyk.|kyykk..kkyyk|kkk......kkk'],
    coin: ['金幣', '...kkkkkk...|..kyyyyyyk..|.kywwyyyyok.|.kwyyooyyok.|kywyyooyyyok|kyyyyooyyyok|kyyyyooyyyok|kyyyyooyyyok|.kyyyooyyok.|.kyyyyyyook.|..kooooook..|...kkkkkk...'],
    gem: ['寶石', '............|..kkkkkkkk..|.kwbbaabbak.|kwbbaaaabbak|kkkkkkkkkkkk|kbbaaaaaabbk|.kbbaaaabbk.|..kbbaabbk..|...kbaabk...|....kbbk....|.....kk.....|............'],
    potion: ['藥水', '....kkkk....|....kook....|....kwwk....|....kwwk....|...kwwwwk...|..kwwwwwwk..|.kwbbbbbbwk.|.kbwaaaaabk.|.kbaaawaabk.|.kbaaaaaabk.|..kbaaaabk..|...kkkkkk...'],
    key: ['鑰匙', '..kkkk......|.kyyyyk.....|kyykkyyk....|kyk..kyk....|kyykkyyk....|.kyyyyk.....|..kkyyk.....|....kyyk....|.....kyyk...|......kyyyk.|.......kykyk|........k.k.'],
    crown: ['皇冠', '............|.k...kk...k.|kyk.kyyk.kyk|kyyk.yy.kyyk|kyyykyykyyyk|kyyyyyyyyyyk|kyyyyyyyyyyk|kyayyaayyayk|kyyyyyyyyyyk|kooooooooook|kkkkkkkkkkkk|............'],
    sword: ['小劍', '.........kkk|........kbwk|.......kbwbk|......kbwbk.|.....kbwbk..|.kk.kbwbk...|.kakbwbk....|..kaabk.....|...kaak.....|..kokkak....|.kok..kk....|.kk.........'],
    flower: ['像素花', '....aaaa....|....abba....|.aaaabbaaaa.|.abbayyabba.|.abbyyyybba.|.aaayyyyaaa.|...aayyaa...|...abaaba...|...aa.gaa...|...g..g..g..|....ggggg...|......g.....'],
    berry: ['像素莓', '.....gg.....|..gggggggg..|.kgagggagagk|kaaaggaaaaak|kawaaaawaaak|kaaawaaaaaak|kaaaaaaawaak|.kawaaaaaak.|.kaaaawaaak.|..kaaaaaak..|...kaaaak...|....kkkk....'],
    coffee: ['像素咖啡', '...w..w.....|..w..w......|...w..w.....|.kkkkkkkk...|kookkkkookk.|kaaaaaaaak.k|kabaaaaaak.k|kabaaaaaakk.|kaaaaaaaak..|.kaaaaaak...|..kkkkkk....|bbbbbbbbbb..']
  };
  Object.assign(PX, {
    meal: ['聚餐', '..c..c..c...|...c..c..c..|..c..c..c...|............|kkkkkkkkkkkk|kyyayygyyayk|kaaaaaaaaaak|kaabaabaabak|.kaaaaaaaak.|..kaaaaaak..|...kkkkkk...|....kkkk....'],
    meet: ['部門會議', '.kkkkkkkk...|kwwwwwwwwk..|kwwewewewk..|kwwwwwwwwk..|.kkkwkkkk...|....kk......|..kk....kk..|.kssk..kssk.|.kssk..kssk.|kcccckkaaaak|kcccckkaaaak|kkkkkkkkkkkk'],
    class: ['上課', '............|.kkkk..kkkk.|kwwwwkkwwwwk|kweewkkweewk|kwwwwkkwwwwk|kweewkkweewk|kwwwwkkwwwwk|kweewkkweewk|kwwwwkkwwwwk|kaaaakkaaaak|.kkkkkkkkkk.|............'],
    doc: ['看診', '............|...kkkkkk...|...k....k...|.kkkkkkkkkk.|kwwwwwwwwwwk|kwwwwaawwwwk|kwwwwaawwwwk|kwwaaaaaawwk|kwwaaaaaawwk|kwwwwaawwwwk|kwwwwaawwwwk|.kkkkkkkkkk.'],
    trip: ['旅行出差', '....kkkk....|....k..k....|.kkkkkkkkkk.|kcecccccceck|kcecccccceck|kceccyycceck|kceccyycceck|kcecccccceck|kcecccccceck|.kkkkkkkkkk.|..kk....kk..|............'],
    sport: ['運動', '............|............|.kk......kk.|kook....kook|kookkkkkkook|kookwwwwkook|kookwwwwkook|kookkkkkkook|kook....kook|.kk......kk.|............|............'],
    due: ['截止', '.kk......kk.|kaakkkkkkaak|kakwwwwwwkak|.kwwwwkwwwk.|kwwwwwkwwwwk|kwwwwwkwwwwk|kwwwwwkkkwwk|kwwwwwwwwwwk|.kwwwwwwwwk.|..kwwwwwwk..|.kkkkkkkkkk.|.kk......kk.']
  });
  Object.assign(PX, {
    bus: ['交通', '............|.kkkkkkkkkk.|kcccccccccck|kcwwkwwkwwck|kcwwkwwkwwck|kcccccccccck|kcccccccccck|kyccccccccyk|kkkkkkkkkkkk|.kook..kook.|..kk....kk..|............'],
    bag: ['購物', '....kkkk....|...k....k...|...k....k...|.kkkkkkkkkk.|.kaaaaaaaak.|.kaakaakaak.|.kaaaaaaaak.|.kaabaabaak.|.kaaaaaaaak.|.kaaaaaaaak.|.kaaaaaaaak.|.kkkkkkkkkk.'],
    play: ['娛樂', '............|............|..kkkkkkkk..|.kwwwwwwwwk.|kwwkwwwwawwk|kwkkkwwawwwk|kwwkwwwwawwk|kwwwwwwwwwwk|kwwwkkkkwwwk|kwwk....kwwk|.kk......kk.|............'],
    home: ['居家', '.....kk.....|....kaak....|...kaaaak...|..kaaaaaak..|.kaaaaaaaak.|kkkkkkkkkkkk|.kyyyyyyyyk.|.kyykkkkyyk.|.kyykookyyk.|.kyykookyyk.|.kyykookyyk.|.kkkkkkkkkk.'],
    bill: ['帳單', '..kkkkkkkk..|..kwwwwwwk..|..kweeeewk..|..kwwwwwwk..|..kweeeewk..|..kwwwwwwk..|..kweewwwk..|..kwwwwwwk..|..kwwaaawk..|..kwwwwwwk..|..kwkwwkwk..|..kk.kk.kk..']
  });
  Object.assign(PX, {
    cut: ['剪髮', '.kk......kk.|.kwk....kwk.|..kwk..kwk..|..kwwkkwwk..|...kwwwwk...|....kyyk....|....kwwk....|..kkkkkkkk..|.kaak..kaak.|kakkakkakkak|kakkakkakkak|.kaak..kaak.'],
    film: ['電影', 'kkkkkkkkkkkk|kwwkkwwkkwwk|kkwwkkwwkkwk|kkkkkkkkkkkk|kcccccccccck|kcccwcccccck|kcccwwwcccck|kcccwwwwwcck|kcccwwwcccck|kcccwcccccck|kcccccccccck|kkkkkkkkkkkk'],
    gift: ['禮物', '..kkk..kkk..|.kaaakkaaak.|..kkaaaakk..|kkkkkkkkkkkk|kbbbbaabbbbk|kbbbbaabbbbk|kkkkkkkkkkkk|.kbbbaabbbk.|.kbbbaabbbk.|.kbbbaabbbk.|.kbbbaabbbk.|.kkkkkkkkkk.'],
    phone: ['手機', '..kkkkkkkk..|..kwwkkwwk..|..kcccccck..|..kcccccck..|..kcccccck..|..kcccccck..|..kcccccck..|..kcccccck..|..kcccccck..|..kwwwwwwk..|..kwwkkwwk..|..kkkkkkkk..'],
    paw: ['寵物', '............|...kk..kk...|..kaakkaak..|..kaakkaak..|kkkaakkaakkk|kaakkkkkkaak|kaakaaaakaak|.kkaaaaaakk.|..kaaaaaak..|..kaaaaaak..|...kkkkkk...|............'],
    moto: ['機車', '........kk..|......kkkk..|........kk..|........kck.|.kkkkk..kck.|kaaaaak.kck.|kcccccckkcck|kccccccccck.|kkkcccccckkk|kwwkkkkkkwwk|kwwk....kwwk|.kk......kk.'],
    shirt: ['衣服', '...kk..kk...|.kkaakkaakk.|kaaaaaaaaaak|kaaaaaaaaaak|kaakaaaakaak|.kkkaaaakkk.|..kaaaaaak..|..kaaaaaak..|..kaaaaaak..|..kaaaaaak..|..kkkkkkkk..|............'],
    lip: ['美妝', '....kkk.....|....kaak....|....kaaak...|....kaaak...|...kkkkkkk..|...kyyyyyk..|...kyyyyyk..|..kkkkkkkkk.|..kccccccck.|..kccccccck.|..kccccccck.|..kkkkkkkkk.']
  });
  Object.assign(PX, {
    water: ['喝水', '.kkkkkkkkkk.|.kwwwwwwwwk.|.kwwwwwwwwk.|.kcccccccck.|.kcwcccccck.|.kcwcccccck.|..kccccccck.|..kcccccck..|..kcccccck..|..kcccccck..|..kcccccck..|..kkkkkkkk..'],
    moon: ['早睡', '....kkkk....|..kkyyyk....|.kyyyyk.....|.kyyyk...kkk|kyyyyk....k.|kyyyyk...kkk|kyyyyyk.....|kyyyyyykkkkk|.kyyyyyyyyyk|.kyyyyyyyyk.|..kkyyyykk..|....kkkk....']
  });
  const pxc = { c: 'fill="#a9cbe6"', e: 'fill="#5f8fb8"', s: 'fill="#f6d9c0"', a: 'class="a"', b: 'class="b"', w: 'class="w"', k: 'class="k"', p: 'class="p"', g: 'class="g"', y: 'fill="#f0d28a"', o: 'fill="#cba062"' };
  for (const k in PX) { const by = {}; PX[k][1].split('|').forEach((r, y) => [...r].forEach((c, x) => { if (pxc[c]) (by[c] = by[c] || []).push(`M${2 + x * 8} ${2 + y * 8}h8.1v8.1h-8.1Z`); })); STAMPS['px-' + k] = [PX[k][0], `<g shape-rendering="crispEdges">${Object.entries(by).map(([c, d]) => `<path ${pxc[c]} style="opacity:1" d="${d.join('')}"/>`).join('')}</g>`]; }
  /* 塗鴉圖：色塊故意沒對準線條，像色鉛筆畫的 */
  const DD = {
    bunny: ['塗鴉兔', 'M33 46C25 30 24 9 33 8c8 0 11 18 11 34M57 42c0-16 5-34 13-33 8 2 5 22-3 38', 'M33 46c-12 6-19 16-17 28 3 15 18 18 34 18s31-4 33-18c2-12-5-23-17-28-10-4-24-4-33 0Z', 'M37 64l.5 3M62 64l.5 3M47 71q3 3 6 0M50 73q-2 6-6 4M50 73q2 6 6 4'],
    cat: ['塗鴉貓', 'M22 44 20 16l20 15M61 31l20-16-2 29M8 60l15 2M8 71l15-2M78 62l15-3M78 69l15 3', 'M22 42c-7 10-7 24 0 34 10 14 46 15 57 0 7-11 7-24 0-34-10-13-46-13-57 0Z', 'M36 56l1 4M63 56l1 4M47 65l6 0-3 3ZM50 68q-3 6-7 3M50 68q3 6 7 3'],
    heart: ['塗鴉心', '', 'M50 85C26 68 11 50 16 32c5-15 26-16 34 3 9-19 31-17 35-1 4 18-12 36-35 51Z', 'M25 36q1-8 9-9'],
    star: ['塗鴉星', '', 'M50 10 61 38l29 2-23 19 9 29-26-17-25 18 8-30L10 41l30-2Z', 'M43 51l1 3M56 51l1 3M46 60q4 4 8 0'],
    flower: ['塗鴉花', 'M50 62q-3 16 1 32M50 82q10-12 18-9-4 11-18 11', 'M50 27c-4-20 20-20 15-1 19-6 23 16 5 18 12 15-10 25-18 10-7 16-29 6-17-9-19-1-15-24 4-18-4-6 5-9 11 0Z', 'M43 38q7-7 13 0 3 9-6 11-10-1-7-11Z'],
    cloud: ['塗鴉雲', 'M30 84l-3 8M50 84l-3 9M69 83l-3 8', 'M28 74c-15 1-21-18-7-25 1-16 21-22 30-10 13-9 29 0 28 13 17 2 15 22 0 22Z', 'M41 57l0 3M58 57l0 3M46 64q4 4 8 0'],
    sun: ['塗鴉太陽', 'M50 8l1 11M50 82l-1 11M8 50l12 1M81 50l11-1M20 21l8 8M73 73l8 8M80 20l-9 9M27 73l-8 8', 'M50 27c15 0 24 11 23 24-1 13-11 22-24 22-14 0-23-10-22-24 1-13 11-22 23-22Z', 'M42 47l0 3M58 47l0 3M44 57q6 6 12 0'],
    coffee: ['塗鴉杯', 'M35 25q-6-7 1-14M50 25q-6-7 1-14M72 44c17-4 18 22-3 21', 'M16 35c18-3 38-3 57 0-1 17 0 32-8 45-12 9-30 8-41 0-7-13-8-28-8-45Z', 'M17 37q28 9 55 0M37 58l0 3M52 58l0 3M41 65q4 4 8 0'],
    cake: ['塗鴉蛋糕', 'M50 27V12M50 12q-5-5 0-9 5 5 0 9', 'M16 44c20-7 48-7 69 0l-2 40c-20 6-45 6-65 0Z', 'M16 46q8 14 17 2 8 13 17 2 9 13 18 1 9 10 17-5M18 70q32 8 65 0'],
    berry: ['塗鴉莓', 'M50 24q1-10 9-13M50 26 34 16M50 26l17-8', 'M50 90C28 82 13 62 18 42c5-17 21-18 32-14 11-4 28-3 32 14 5 20-11 40-32 48Z', 'M34 46l1 4M50 42l1 4M66 47l1 4M42 60l1 4M59 60l1 4M50 75l1 4'],
    leaf: ['塗鴉葉', 'M16 90Q36 60 64 36', 'M20 78C10 46 36 16 86 14c2 48-26 78-66 64Z', 'M36 62l0-18M36 62l19 1M50 48l0-14M50 48l16 1'],
    bow: ['塗鴉結', 'M45 58 30 88M55 58l16 30', 'M44 48C31 26 12 24 10 34c-3 12 0 26 4 32 9 4 22-3 31-11l10 0c10 9 23 15 31 11 6-10 7-24 4-32-4-11-23-6-35 14Z', 'M44 47q6-4 11 0 3 6 0 10-6 3-11 0-3-5 0-10Z'],
    arrow: ['手繪箭頭', 'M10 62C24 30 52 24 82 44M82 44 66 28M82 44 62 52', '', ''],
    ring: ['圈重點', 'M52 18C20 14 4 38 12 58c10 24 62 28 77 4C101 36 74 16 34 24', '', '']
  };
  Object.assign(DD, {
    meal: ['聚餐', 'M34 30q-5-7 1-14M50 28q-5-7 1-14M66 30q-5-7 1-14', 'M12 44c25-4 52-4 76 0-1 22-14 36-26 40-8 2-18 2-25 0C24 80 13 66 12 44Z', 'M14 52q36 7 72 0M30 64l5 6M48 66l4 6M66 63l-4 7'],
    meet: ['部門會議', 'M24 56c-8 0-9 12 0 12s9-12 0-12ZM76 56c-8 0-9 12 0 12s9-12 0-12ZM10 90c1-12 6-17 14-17s13 5 14 17M62 90c1-12 6-17 14-17s13 5 14 17M8 91h84', 'M24 12c18-3 36-3 54 0 6 5 6 22 0 27-9 3-18 3-24 3l-9 9-1-9c-8 0-14 0-20-3-6-5-6-22 0-27Z', 'M37 26l.5 1M50 26l.5 1M63 26l.5 1'],
    class: ['上課', '', 'M50 28C38 18 22 16 10 20v56c13-3 28-1 40 8 12-9 27-11 40-8V20c-12-4-28-2-40 8Z', 'M50 29v54M20 34q11-1 20 5M20 48q11-1 20 5M60 39q9-6 20-5M60 53q9-6 20-5'],
    doc: ['看診', 'M36 30c0-14 28-14 28 0', 'M14 32c24-3 48-3 72 0 3 17 3 35 0 52-24 3-48 3-72 0-3-17-3-35 0-52Z', 'M50 44v28M36 58h28'],
    trip: ['旅行出差', 'M38 30c-1-16 25-16 24 0M28 86v6M72 86v6', 'M14 32c24-3 48-3 72 0 3 18 3 36 0 54-24 3-48 3-72 0-3-18-3-36 0-54Z', 'M28 33v52M72 33v52M44 56h12'],
    sport: ['運動', 'M34 50h32M10 42v17M90 42v17', 'M18 30c5-2 11-2 14 0 2 14 2 28 0 41-4 2-10 2-14 0-2-14-2-28 0-41ZM68 30c5-2 11-2 14 0 2 14 2 28 0 41-4 2-10 2-14 0-2-14-2-28 0-41Z', ''],
    due: ['截止', 'M20 26q-8-2-6-9 8-7 15 1M80 26q8-2 6-9-8-7-15 1M28 82l-7 9M72 82l7 9', 'M50 20c21 0 34 14 34 33S71 87 50 87 16 73 16 53 29 20 50 20Z', 'M50 36v19l12 8']
  });
  Object.assign(DD, {
    bus: ['交通', 'M24 78v8M76 78v8', 'M12 20c25-4 51-4 76 0 3 19 3 38 0 58-25 3-51 3-76 0-3-20-3-39 0-58Z', 'M18 30h64v20H18ZM40 30v20M61 30v20M22 64h5M73 64h5'],
    bag: ['購物', 'M34 36c-1-28 33-28 32 0', 'M18 34c21-3 43-3 64 0l5 52c-25 3-49 3-74 0Z', 'M34 46v1M66 46v1M40 60q10 9 20 0'],
    play: ['娛樂', '', 'M26 30c16-4 32-4 48 0 14 4 20 40 12 48-9 6-16-6-22-14H36c-6 8-13 20-22 14-8-8-2-44 12-48Z', 'M30 42v14M23 49h14M64 44h.5M73 53h.5'],
    home: ['居家', 'M6 50 50 12l44 38', 'M18 42c1 15 1 29 1 44h62c0-15 0-29 1-44L50 14Z', 'M41 86V62h18v24'],
    bill: ['帳單', '', 'M24 10h52v78l-9-6-8 6-9-6-9 6-8-6-9 6Z', 'M34 26h32M34 40h32M34 54h18M56 68h10'],
    coin: ['塗鴉錢幣', '', 'M50 16c21 0 34 14 34 34S71 84 50 84 16 70 16 50 29 16 50 16Z', 'M59 40c-9-8-20 1-11 8 8 5 18 6 12 14-5 6-14 4-19-1M50 31v40']
  });
  Object.assign(DD, {
    cut: ['剪髮', 'M28 12 58 66M72 12 42 66', 'M34 66c-12-4-20 6-16 14 5 9 20 4 19-6ZM66 66c12-4 20 6 16 14-5 9-20 4-19-6Z', 'M50 51v.5'],
    film: ['電影', 'M12 34 10 20 86 10l2 13L12 34', 'M12 34c25-2 51-2 76 0v50c-25 2-51 2-76 0Z', 'M30 18l8 12M52 15l8 12M42 48l20 11-20 12Z'],
    gift: ['禮物', 'M50 30C40 10 22 14 26 24c3 7 14 7 24 6 10 1 21 1 24-6 4-10-14-14-24 6', 'M14 32h72v16h-6v38H20V48h-6Z', 'M50 32v54M20 48h60'],
    phone: ['手機', '', 'M30 10c13-2 27-2 40 0 3 26 3 54 0 80-13 2-27 2-40 0-3-26-3-54 0-80Z', 'M30 22h40M30 74h40M50 82v.5'],
    paw: ['寵物', '', 'M50 48c14 0 26 14 24 26-2 12-14 8-24 8s-22 4-24-8c-2-12 10-26 24-26ZM20 36c8-2 12 14 4 18-8 1-12-15-4-18ZM80 36c-8-2-12 14-4 18 8 1 12-15 4-18ZM38 14c8 0 9 20 0 22-9-2-8-22 0-22ZM62 14c-8 0-9 20 0 22 9-2 8-22 0-22Z', ''],
    moto: ['機車', 'M66 18h12l6 40M22 64c-10 0-12 20 0 20s10-20 0-20ZM80 62c-11 0-13 21 0 22 13-1 11-22 0-22Z', 'M10 46c12-4 24-4 34 0l4 14h18l6-14 8 16-10 12H34c-2-12-18-12-22-2Z', 'M12 44h26'],
    shirt: ['衣服', '', 'M34 14c8 8 24 8 32 0l24 14-10 18-10-5v45H30V41l-10 5-10-18Z', 'M42 56h16'],
    lip: ['美妝', '', 'M28 54h44v34H28ZM38 52V26l22-14v40Z', 'M28 66h44M34 52h32']
  });
  Object.assign(DD, {
    water: ['喝水', 'M22 12h56', 'M22 12c1 26 4 50 8 74 13 3 27 3 40 0 4-24 7-48 8-74', 'M26 38q12-7 24 0t24 0M38 54l1 12'],
    moon: ['早睡', 'M74 16h14L74 32h14M62 38h9l-9 11h9', 'M54 12C28 14 12 34 16 58c4 22 28 34 50 26 10-4 16-10 20-18-24 6-44-6-46-28-1-10 4-20 14-26Z', 'M30 54q3 3 6 0M42 64q3 3 6 0']
  });
  for (const k in DD) { const [n, o, f, i] = DD[k], L = (d, w, x = '') => d ? `<path d="${d}" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#4b4452" stroke-width="${w}" ${x}/>` : ''; STAMPS['dd-' + k] = [n, (f ? `<path class="b" transform="translate(4 4)" d="${f}"/><path d="M24 78 62 40M36 84 76 44M52 86 80 58" transform="translate(2 2)" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".45"/>` : '') + (f ? L(o, 3.2) : `<path d="${o}" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`) + L(f, 3.2) + L(f, 1.3, 'transform="translate(-1.4 1.2) rotate(.8)" opacity=".55"') + L(i, 3)]; }
  const MOOD = {
    m1: ['開心', face(`<path class="l" d="M31 46q5-7 10 0M59 46q5-7 10 0"/><path class="k" d="M39 58h22q-2 13-11 13T39 58Z"/>`)],
    m2: ['平靜', face(eye(37, 63, 46, 3) + smile(50, 60, 5))],
    m3: ['好累', face(`<path class="l" d="M31 47h11M58 47h11"/><ellipse class="k" cx="50" cy="65" rx="4" ry="5"/>`)],
    m4: ['難過', face(eye(37, 63, 46, 3) + `<path class="l" d="M42 68q8-8 16 0"/><path class="w" d="M66 52q6 9 0 12-6-3 0-12Z"/>`)],
    m5: ['生氣', face(`<path class="l" d="m30 40 11 6M70 40l-11 6"/>` + eye(37, 63, 50, 3) + `<path class="l" d="M42 68q4-7 8 0 4-7 8 0"/>`)]
  };
  const words = {
    重要: 'r', 完成: 'c', 待確認: 'r', 下次會議: 'b', 截止日: 'r', 加油: 'c', 好吃: 'c', 辛苦了: 'b', 開會: 'c', 放假: 'c', 想買: 'b', 今日小事: 'b'
  };
  function word(t) {
    const n = [...t].length, f = words[t];
    const tx = (y, s) => `<text x="50" y="${y}" text-anchor="middle" textLength="${Math.min(n * s, 78)}" lengthAdjust="spacingAndGlyphs" font-size="${s}" class="a" style="font-family:Huninn,'Noto Sans TC',sans-serif">${t}</text>`;
    const s = n <= 2 ? 27 : n === 3 ? 24 : 19;
    if (f === 'c') return `<circle cx="50" cy="50" r="41" class="o" style="stroke-width:4"/><circle cx="50" cy="50" r="35" class="o" stroke-dasharray="1 5" style="stroke-width:2.500"/>${tx(59, s)}`;
    if (f === 'r') return `<rect x="6" y="28" width="88" height="44" rx="9" class="o" style="stroke-width:4.500"/><rect x="11" y="33" width="78" height="34" rx="5" class="o" style="stroke-width:1.300"/>${tx(50 + s * .35, s)}`;
    return `<path class="b" d="M10 32h80v36H10ZM10 38H1l5 17-5 19h16v-6h-7ZM90 38h9l-5 17 5 19H83v-6h7Z"/><path class="o" stroke-dasharray="4 3" style="stroke-width:1.300" d="M13 36h74M13 64h74"/>${tx(50 + s * .35, s)}`;
  }
  const TAPES = ['條紋', '圓點', '格子', '素色', '愛心', '斜紋'];
  function tape(i) {
    const p = [
      `<path class="w" opacity=".6" d="${Array.from({ length: 13 }, (_, k) => `M${k * 24} 0h11v40h-11Z`).join('')}"/>`,
      `<g class="w" opacity=".8">${Array.from({ length: 30 }, (_, k) => `<circle cx="${10 + k * 10}" cy="${k % 2 ? 28 : 12}" r="3.600"/>`).join('')}</g>`,
      `<path class="w" opacity=".42" d="${Array.from({ length: 13 }, (_, k) => `M${k * 24} 0h12v40h-12Z`).join('')}"/><path class="w" opacity=".42" d="M0 0h300v10H0ZM0 20h300v10H0Z"/>`,
      `<path class="w" opacity=".35" d="M0 4h300v2H0ZM0 34h300v2H0Z"/>`,
      Array.from({ length: 10 }, (_, k) => `<path class="w" opacity=".85" transform="translate(${3 + k * 30} ${k % 2 ? 13 : 3}) scale(.24)" d="${HEART}"/>`).join(''),
      `<path class="w" opacity=".55" d="${Array.from({ length: 18 }, (_, k) => `M${k * 20 - 40} 40h9L${k * 20 + 9} 0h-9Z`).join('')}"/>`
    ][i];
    return `<path class="a" opacity=".72" d="M4 0h292l-4 5 4 5-4 5 4 5-4 5 4 5-4 5 4 5H4l4-5-4-5 4-5-4-5 4-5-4-5 4-5Z"/>${p}`;
  }
  /* 小兔的三種印章都用新的白兔；耳朵內側和臉頰會跟著選的顏色 */
  Object.assign(STAMPS, { bunny: ['小兔', `<path class="b" d="M67 38C65.5 36.7 65.2 32.4 64.8 29C64.3 25.6 63.7 21.2 63.7 17.6C63.7 14 64.1 9.9 64.8 7.6C65.4 5.4 66.6 3.9 67.6 4.1C68.6 4.3 70.1 6.1 70.8 8.7C71.6 11.3 72.1 16.2 72.2 19.7C72.4 23.3 72.1 27 71.9 30.1C71.7 33.1 71.7 36.9 70.8 38.3C69.9 39.6 67.6 39.8 66.6 38.3Z"/><path class="a" opacity=".25" d="M67 38C65.5 36.7 65.2 32.4 64.8 29C64.3 25.6 63.7 21.2 63.7 17.6C63.7 14 64.1 9.9 64.8 7.6C65.4 5.4 66.6 3.9 67.6 4.1C68.6 4.3 70.1 6.1 70.8 8.7C71.6 11.3 72.1 16.2 72.2 19.7C72.4 23.3 72.1 27 71.9 30.1C71.7 33.1 71.7 36.9 70.8 38.3C69.9 39.6 67.6 39.8 66.6 38.3Z"/><path class="b" d="M26 84C25.4 82.4 23 82.5 21.7 82.8C20.4 83 19 84.4 18.5 85.6C18 86.8 18.1 88.7 18.9 89.9C19.6 91 21.4 92.1 22.8 92.4C24.1 92.6 26.4 92.7 27 91.3C27.6 89.9 27.2 85.2 26.3 83.8ZM63 40C61 39.4 59.7 35.6 58 32.6C56.3 29.5 54 25.6 52.7 21.9C51.3 18.2 50 13.3 49.8 10.5C49.6 7.7 50.5 5.5 51.6 5.1C52.7 4.8 54.5 6.1 56.2 8.3C58 10.6 60.3 15.2 61.9 18.7C63.5 22.2 64.9 26 65.8 29.4C66.8 32.7 68.2 36.8 67.6 38.6C67.1 40.4 64.2 41.4 62.6 40.4ZM56 52C52.7 52.5 50.6 54 47.3 55.7C44.1 57.4 39.9 59.6 36.6 62.5C33.4 65.3 30.1 69.1 28.1 72.8C26.1 76.5 24.8 81.1 24.5 84.5C24.2 87.9 24.6 91.3 26.3 93.1C28 94.9 31.1 94.9 34.9 95.2C38.7 95.6 44.4 95.2 49.1 95.2C53.9 95.2 59.6 95.3 63.4 95.2C67.1 95.1 70 96 71.5 94.5C73.1 93 72.3 89.2 72.6 86C72.9 82.8 73.3 78.8 73.3 75.3C73.3 71.7 73.4 67.9 72.6 64.6C71.8 61.3 71.4 57.7 68.7 55.7C66 53.7 59.8 52.5 56.2 52.5Z"/><path class="a" opacity=".65" d="M63 35C61.6 33.9 59.7 29.8 58.4 26.9C57 23.9 55.3 20.3 54.5 17.6C53.6 14.9 52.8 11.7 53 10.8C53.2 10 54.4 10.9 55.5 12.6C56.6 14.3 58.5 18.4 59.8 21.2C61 24 62.2 26.9 63 29.4C63.8 31.8 64.5 34.8 64.4 35.8C64.4 36.8 63.6 36.9 62.6 35.4Z"/><path class="b" d="M59 40C61 38.7 63.8 36.9 66.2 36.5C68.6 36 71.6 36.7 73.7 37.5C75.8 38.4 77.4 40 78.7 41.5C79.9 42.9 80.8 44.8 81.3 46.4C81.9 48 82.2 49.6 81.9 51.1C81.5 52.5 80.7 53.9 79 55C77.4 56.1 74.3 57.4 71.9 57.8C69.5 58.2 66.7 58.2 64.4 57.5C62.2 56.7 59.7 55 58.4 53.2C57.1 51.4 56.4 48.6 56.6 46.4C56.8 44.3 57.8 42 59.4 40.4Z"/><path class="o" style="stroke-width:2.400;stroke-linecap:round" opacity=".6" d="M35 92C34.6 91.3 33.2 88.4 33.4 86.0C33.7 83.5 34.6 79.5 36.3 77.4C38.0 75.3 41.2 73.7 43.8 73.5C46.3 73.3 49.7 74.4 51.6 76.0C53.5 77.6 54.7 81.1 55.2 83.1C55.6 85.1 54.9 86.9 54.5 88.1C54.0 89.3 53.0 89.9 52.7 90.2M64 72C64.3 73.2 63.7 77.6 63.7 80.6C63.7 83.6 64.1 87.1 64.4 89.5C64.7 91.9 65.3 94.0 65.5 94.9"/><ellipse cx="72.6" cy="45.4" rx="2.3" ry="2.9" fill="#4b4452" stroke="none"/><path class="a" stroke="none" d="M77.6 45.5q4-1 4 2-1 3-4 1Z"/><ellipse class="a" stroke="none" opacity=".6" cx="69.1" cy="52.1" rx="4.2" ry="2.4"/>`], 'px-bunny': ['像素兔', `<g transform="translate(-4.4 5.2) scale(3.2)" shape-rendering="crispEdges"><path fill="#81767f" d="M19 0h2.03v1.03h-2.03ZM28 0h1.03v1.03h-1.03ZM18 1h1.03v1.03h-1.03ZM21 1h1.03v1.03h-1.03ZM27 1h1.03v1.03h-1.03ZM29 1h1.03v1.03h-1.03ZM18 2h1.03v1.03h-1.03ZM22 2h1.03v1.03h-1.03ZM27 2h1.03v1.03h-1.03ZM29 2h1.03v1.03h-1.03ZM19 3h1.03v1.03h-1.03ZM22 3h1.03v1.03h-1.03ZM26 3h1.03v1.03h-1.03ZM29 3h1.03v1.03h-1.03ZM19 4h1.03v1.03h-1.03ZM23 4h1.03v1.03h-1.03ZM26 4h1.03v1.03h-1.03ZM29 4h1.03v1.03h-1.03ZM19 5h1.03v1.03h-1.03ZM24 5h1.03v1.03h-1.03ZM26 5h1.03v1.03h-1.03ZM29 5h1.03v1.03h-1.03ZM20 6h1.03v1.03h-1.03ZM24 6h1.03v1.03h-1.03ZM26 6h1.03v1.03h-1.03ZM29 6h1.03v1.03h-1.03ZM20 7h1.03v1.03h-1.03ZM25 7h2.03v1.03h-2.03ZM29 7h1.03v1.03h-1.03ZM21 8h1.03v1.03h-1.03ZM25 8h2.03v1.03h-2.03ZM29 8h1.03v1.03h-1.03ZM21 9h1.03v1.03h-1.03ZM23 9h6.03v1.03h-6.03ZM22 10h1.03v1.03h-1.03ZM29 10h1.03v1.03h-1.03ZM21 11h1.03v1.03h-1.03ZM30 11h1.03v1.03h-1.03ZM21 12h1.03v1.03h-1.03ZM31 12h1.03v1.03h-1.03ZM8 13h12.03v1.03h-12.03ZM21 13h1.03v1.03h-1.03ZM31 13h1.03v1.03h-1.03ZM7 14h1.03v1.03h-1.03ZM20 14h2.03v1.03h-2.03ZM6 15h1.03v1.03h-1.03ZM21 15h1.03v1.03h-1.03ZM31 15h1.03v1.03h-1.03ZM5 16h1.03v1.03h-1.03ZM21 16h1.03v1.03h-1.03ZM31 16h1.03v1.03h-1.03ZM5 17h1.03v1.03h-1.03ZM21 17h1.03v1.03h-1.03ZM30 17h1.03v1.03h-1.03ZM3 18h2.03v1.03h-2.03ZM22 18h3.03v1.03h-3.03ZM27 18h3.03v1.03h-3.03ZM2 19h1.03v1.03h-1.03ZM4 19h1.03v1.03h-1.03ZM23 19h1.03v1.03h-1.03ZM25 19h2.03v1.03h-2.03ZM2 20h1.03v1.03h-1.03ZM4 20h1.03v1.03h-1.03ZM23 20h1.03v1.03h-1.03ZM2 21h1.03v1.03h-1.03ZM5 21h1.03v1.03h-1.03ZM23 21h1.03v1.03h-1.03ZM3 22h3.03v1.03h-3.03ZM23 22h1.03v1.03h-1.03ZM6 23h1.03v1.03h-1.03ZM23 23h1.03v1.03h-1.03ZM7 24h2.03v1.03h-2.03ZM21 24h2.03v1.03h-2.03ZM8 25h5.03v1.03h-5.03ZM15 25h6.03v1.03h-6.03ZM22 25h1.03v1.03h-1.03ZM8 26h1.03v1.03h-1.03ZM13 26h2.03v1.03h-2.03ZM18 26h1.03v1.03h-1.03ZM22 26h1.03v1.03h-1.03ZM9 27h5.03v1.03h-5.03ZM19 27h3.03v1.03h-3.03Z"/><path fill="#f9f5ec" d="M19 1h2.03v1.03h-2.03ZM19 2h1.03v1.03h-1.03ZM21 2h1.03v1.03h-1.03ZM22 4h1.03v1.03h-1.03ZM20 5h1.03v1.03h-1.03ZM23 5h1.03v1.03h-1.03ZM23 6h1.03v1.03h-1.03ZM21 7h1.03v1.03h-1.03ZM24 7h1.03v1.03h-1.03ZM22 8h3.03v1.03h-3.03ZM22 9h1.03v1.03h-1.03ZM23 10h6.03v1.03h-6.03ZM22 11h8.03v1.03h-8.03ZM22 12h6.03v1.03h-6.03ZM30 12h1.03v1.03h-1.03ZM22 13h6.03v1.03h-6.03ZM30 13h1.03v1.03h-1.03ZM8 14h12.03v1.03h-12.03ZM22 14h6.03v1.03h-6.03ZM7 15h14.03v1.03h-14.03ZM22 15h9.03v1.03h-9.03ZM6 16h15.03v1.03h-15.03ZM22 16h9.03v1.03h-9.03ZM6 17h15.03v1.03h-15.03ZM22 17h8.03v1.03h-8.03ZM5 18h7.03v1.03h-7.03ZM15 18h7.03v1.03h-7.03ZM25 18h2.03v1.03h-2.03ZM3 19h1.03v1.03h-1.03ZM5 19h6.03v1.03h-6.03ZM12 19h3.03v1.03h-3.03ZM16 19h7.03v1.03h-7.03ZM3 20h1.03v1.03h-1.03ZM5 20h5.03v1.03h-5.03ZM11 20h5.03v1.03h-5.03ZM17 20h6.03v1.03h-6.03ZM3 21h2.03v1.03h-2.03ZM6 21h10.03v1.03h-10.03ZM17 21h6.03v1.03h-6.03ZM6 22h10.03v1.03h-10.03ZM17 22h6.03v1.03h-6.03ZM7 23h3.03v1.03h-3.03ZM14 23h5.03v1.03h-5.03ZM21 25h1.03v1.03h-1.03ZM9 26h4.03v1.03h-4.03ZM19 26h3.03v1.03h-3.03Z"/><path fill="#e2dcd6" d="M28 1h1.03v1.03h-1.03ZM28 2h1.03v1.03h-1.03ZM27 3h2.03v1.03h-2.03ZM27 4h2.03v1.03h-2.03ZM27 5h2.03v1.03h-2.03ZM27 6h2.03v1.03h-2.03ZM27 7h2.03v1.03h-2.03ZM27 8h2.03v1.03h-2.03ZM12 18h3.03v1.03h-3.03ZM11 19h1.03v1.03h-1.03ZM15 19h1.03v1.03h-1.03ZM10 20h1.03v1.03h-1.03ZM16 20h1.03v1.03h-1.03ZM16 21h1.03v1.03h-1.03ZM16 22h1.03v1.03h-1.03ZM10 23h4.03v1.03h-4.03ZM19 23h4.03v1.03h-4.03ZM9 24h12.03v1.03h-12.03ZM13 25h2.03v1.03h-2.03Z"/><path class="a" d="M20 2h1.03v1.03h-1.03ZM20 3h2.03v1.03h-2.03ZM20 4h2.03v1.03h-2.03ZM21 5h2.03v1.03h-2.03ZM21 6h2.03v1.03h-2.03ZM22 7h2.03v1.03h-2.03ZM30 14h2.03v1.03h-2.03Z"/><path fill="#4b4452" d="M28 12h1.03v1.03h-1.03ZM28 13h2.03v1.03h-2.03ZM28 14h2.03v1.03h-2.03Z"/><path fill="#fff" d="M29 12h1.03v1.03h-1.03Z"/></g>`], 'dd-bunny': ['塗鴉兔', `<g class="b" opacity=".75" transform="translate(3.500 3)"><path d="M26 84C25.4 82.4 23 82.5 21.7 82.8C20.4 83 19 84.4 18.5 85.6C18 86.8 18.1 88.7 18.9 89.9C19.6 91 21.4 92.1 22.8 92.4C24.1 92.6 26.4 92.7 27 91.3C27.6 89.9 27.2 85.2 26.3 83.8Z"/><path d="M67 38C65.5 36.7 65.2 32.4 64.8 29C64.3 25.6 63.7 21.2 63.7 17.6C63.7 14 64.1 9.9 64.8 7.6C65.4 5.4 66.6 3.9 67.6 4.1C68.6 4.3 70.1 6.1 70.8 8.7C71.6 11.3 72.1 16.2 72.2 19.7C72.4 23.3 72.1 27 71.9 30.1C71.7 33.1 71.7 36.9 70.8 38.3C69.9 39.6 67.6 39.8 66.6 38.3Z"/><path d="M63 40C61 39.4 59.7 35.6 58 32.6C56.3 29.5 54 25.6 52.7 21.9C51.3 18.2 50 13.3 49.8 10.5C49.6 7.7 50.5 5.5 51.6 5.1C52.7 4.8 54.5 6.1 56.2 8.3C58 10.6 60.3 15.2 61.9 18.7C63.5 22.2 64.9 26 65.8 29.4C66.8 32.7 68.2 36.8 67.6 38.6C67.1 40.4 64.2 41.4 62.6 40.4Z"/><path d="M56 52C52.7 52.5 50.6 54 47.3 55.7C44.1 57.4 39.9 59.6 36.6 62.5C33.4 65.3 30.1 69.1 28.1 72.8C26.1 76.5 24.8 81.1 24.5 84.5C24.2 87.9 24.6 91.3 26.3 93.1C28 94.9 31.1 94.9 34.9 95.2C38.7 95.6 44.4 95.2 49.1 95.2C53.9 95.2 59.6 95.3 63.4 95.2C67.1 95.1 70 96 71.5 94.5C73.1 93 72.3 89.2 72.6 86C72.9 82.8 73.3 78.8 73.3 75.3C73.3 71.7 73.4 67.9 72.6 64.6C71.8 61.3 71.4 57.7 68.7 55.7C66 53.7 59.8 52.5 56.2 52.5Z"/><path d="M59 40C61 38.7 63.8 36.9 66.2 36.5C68.6 36 71.6 36.7 73.7 37.5C75.8 38.4 77.4 40 78.7 41.5C79.9 42.9 80.8 44.8 81.3 46.4C81.9 48 82.2 49.6 81.9 51.1C81.5 52.5 80.7 53.9 79 55C77.4 56.1 74.3 57.4 71.9 57.8C69.5 58.2 66.7 58.2 64.4 57.5C62.2 56.7 59.7 55 58.4 53.2C57.1 51.4 56.4 48.6 56.6 46.4C56.8 44.3 57.8 42 59.4 40.4Z"/></g><g fill="none" stroke="#4b4452" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"><path fill="#fdfaf4" d="M26 84C25.4 82.4 23 82.5 21.7 82.8C20.4 83 19 84.4 18.5 85.6C18 86.8 18.1 88.7 18.9 89.9C19.6 91 21.4 92.1 22.8 92.4C24.1 92.6 26.4 92.7 27 91.3C27.6 89.9 27.2 85.2 26.3 83.8Z"/><path fill="#fdfaf4" d="M67 38C65.5 36.7 65.2 32.4 64.8 29C64.3 25.6 63.7 21.2 63.7 17.6C63.7 14 64.1 9.9 64.8 7.6C65.4 5.4 66.6 3.9 67.6 4.1C68.6 4.3 70.1 6.1 70.8 8.7C71.6 11.3 72.1 16.2 72.2 19.7C72.4 23.3 72.1 27 71.9 30.1C71.7 33.1 71.7 36.9 70.8 38.3C69.9 39.6 67.6 39.8 66.6 38.3Z"/><path fill="#fdfaf4" d="M63 40C61 39.4 59.7 35.6 58 32.6C56.3 29.5 54 25.6 52.7 21.9C51.3 18.2 50 13.3 49.8 10.5C49.6 7.7 50.5 5.5 51.6 5.1C52.7 4.8 54.5 6.1 56.2 8.3C58 10.6 60.3 15.2 61.9 18.7C63.5 22.2 64.9 26 65.8 29.4C66.8 32.7 68.2 36.8 67.6 38.6C67.1 40.4 64.2 41.4 62.6 40.4Z"/><path class="a" stroke="none" d="M63 35C61.6 33.9 59.7 29.8 58.4 26.9C57 23.9 55.3 20.3 54.5 17.6C53.6 14.9 52.8 11.7 53 10.8C53.2 10 54.4 10.9 55.5 12.6C56.6 14.3 58.5 18.4 59.8 21.2C61 24 62.2 26.9 63 29.4C63.8 31.8 64.5 34.8 64.4 35.8C64.4 36.8 63.6 36.9 62.6 35.4Z"/><path fill="#fdfaf4" d="M56 52C52.7 52.5 50.6 54 47.3 55.7C44.1 57.4 39.9 59.6 36.6 62.5C33.4 65.3 30.1 69.1 28.1 72.8C26.1 76.5 24.8 81.1 24.5 84.5C24.2 87.9 24.6 91.3 26.3 93.1C28 94.9 31.1 94.9 34.9 95.2C38.7 95.6 44.4 95.2 49.1 95.2C53.9 95.2 59.6 95.3 63.4 95.2C67.1 95.1 70 96 71.5 94.5C73.1 93 72.3 89.2 72.6 86C72.9 82.8 73.3 78.8 73.3 75.3C73.3 71.7 73.4 67.9 72.6 64.6C71.8 61.3 71.4 57.7 68.7 55.7C66 53.7 59.8 52.5 56.2 52.5Z"/><path stroke-width="2.200" d="M35 92C34.6 91.3 33.2 88.4 33.4 86.0C33.7 83.5 34.6 79.5 36.3 77.4C38.0 75.3 41.2 73.7 43.8 73.5C46.3 73.3 49.7 74.4 51.6 76.0C53.5 77.6 54.7 81.1 55.2 83.1C55.6 85.1 54.9 86.9 54.5 88.1C54.0 89.3 53.0 89.9 52.7 90.2M64 72C64.3 73.2 63.7 77.6 63.7 80.6C63.7 83.6 64.1 87.1 64.4 89.5C64.7 91.9 65.3 94.0 65.5 94.9"/><path fill="#fdfaf4" d="M43 95C40.7 94.6 43.3 92.5 44.8 91.7C46.4 90.8 50 90.2 52.7 90.2C55.3 90.2 59.2 91 60.9 91.7C62.5 92.3 62.6 93.6 62.6 94.1C62.6 94.7 64.1 95 60.9 95.2C57.7 95.4 46.1 95.8 43.4 95.2Z"/><path fill="#fdfaf4" d="M59 40C61 38.7 63.8 36.9 66.2 36.5C68.6 36 71.6 36.7 73.7 37.5C75.8 38.4 77.4 40 78.7 41.5C79.9 42.9 80.8 44.8 81.3 46.4C81.9 48 82.2 49.6 81.9 51.1C81.5 52.5 80.7 53.9 79 55C77.4 56.1 74.3 57.4 71.9 57.8C69.5 58.2 66.7 58.2 64.4 57.5C62.2 56.7 59.7 55 58.4 53.2C57.1 51.4 56.4 48.6 56.6 46.4C56.8 44.3 57.8 42 59.4 40.4Z"/><ellipse cx="72.6" cy="45.4" rx="2.3" ry="2.9" fill="#4b4452" stroke="none"/><path class="a" stroke="none" d="M77.6 45.5q4-1 4 2-1 3-4 1Z"/><ellipse class="a" stroke="none" opacity=".6" cx="69.1" cy="52.1" rx="4.2" ry="2.4"/><path stroke-width="2" d="M80.6 49.5q-1 3-4 3"/></g>`] });
  const svg = (inner, vb = '0 0 100 100') => `<svg viewBox="${vb}" class="art" aria-hidden="true">${inner}</svg>`;
  function sticker(k) {
    if (k.startsWith('t:')) return svg(tape(+k.slice(2) || 0), '0 0 300 40');
    if (k.startsWith('w:')) { const t = k.slice(2); return svg(Object.hasOwn(words, t) ? word(t) : ''); }
    if (Object.hasOwn(MOOD, k)) return svg(MOOD[k][1]);
    return svg(Object.hasOwn(STAMPS, k) ? STAMPS[k][1] : STAMPS.star[1]);
  }

  /* 單色圖示：做成遮罩，顏色跟著選的筆色走 */
  const G = {
    dot: '<circle cx="50" cy="50" r="20"/>', heart: `<path d="${HEART}"/>`, star: `<path d="${star5(50, 54, 42, 19)}"/>`,
    flower: `<path fill-rule="evenodd" d="M50 50m-10 0a10 10 0 1 0 20 0a10 10 0 1 0-20 0"/>${petals(5, 15, 25, '')}`,
    cloud: `<path d="${CLOUD}"/>`, paw: STAMPS.paw[1], leaf: '<path d="M14 88C4 44 34 12 88 12c2 52-28 80-62 68Z"/>',
    arrow: '<path d="M12 42h42V22l34 28-34 28V58H12Z"/>', ring: '<path d="M50 50m-26 0a26 26 0 1 0 52 0a26 26 0 1 0-52 0" fill="none" stroke="#000" stroke-width="13"/>',
    spark: '<path d="M50 6q5 39 44 44-39 5-44 44-5-39-44-44 39-5 44-44Z"/>',
    box: '<rect x="16" y="16" width="68" height="68" rx="17" fill="none" stroke="#000" stroke-width="10"/>',
    boxed: '<path fill-rule="evenodd" d="M30 10h40q20 0 20 20v40q0 20-20 20H30q-20 0-20-20V30q0-20 20-20Zm-8 41 22 22 36-40-8-8-28 31-14-14Z"/>'
  };
  const uri = (inner, w = 100, h = 100) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${inner}</svg>`)}")`;
  const BUL = [['dot', '圓點'], ['heart', '愛心'], ['star', '星星'], ['flower', '小花'], ['cloud', '雲朵'], ['paw', '肉球'], ['leaf', '葉子'], ['arrow', '箭頭'], ['ring', '圈圈'], ['spark', '亮亮'], ['check', '可勾選'], ['num', '編號']];
  const S = (d, w = 3) => `<path d="${d}" fill="none" stroke="#000" stroke-width="${w}" stroke-linecap="round"/>`;
  const mini = (g, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${G[g]}</g>`;
  const DIV = {
    line: ['細線', S('M0 15h60', 2), 60], dash: ['虛線', S('M4 15h12', 3), 24], dots: ['圓點', '<circle cx="8" cy="15" r="3"/>', 16],
    wave: ['波浪', S('M0 15q7.500-12 15 0t15 0', 2.800), 30], twin: ['雙線', S('M0 11h60M0 19h60', 1.800), 60],
    lace: ['蕾絲', '<path fill-rule="evenodd" d="M0 5h30v6a15 13 0 0 1-30 0Zm15 13a3 3 0 1 0 .1 0Z"/><circle cx="0" cy="14" r="0"/>', 30],
    hearts: ['愛心', mini('heart', 4, 4, .22) + S('M34 15h16', 2), 56], stars: ['星星', mini('star', 4, 3, .22) + '<circle cx="36" cy="15" r="2"/><circle cx="45" cy="15" r="2"/>', 52],
    vine: ['藤蔓', S('M0 15q15-14 30 0t30 0', 2) + '<path d="M13 8q0-8 9-8 0 9-9 8ZM43 22q0 8 9 8 0-9-9-8Z"/>', 60],
    clouds: ['雲朵', mini('cloud', 2, 0, .3) + '<circle cx="42" cy="17" r="2.200"/>', 52], sparks: ['亮亮', mini('spark', 3, 3, .24) + mini('spark', 34, 9, .12), 54],
    flowers: ['小花', mini('flower', 2, 3, .24) + S('M32 15h18', 2), 58]
  };
  let css = '';
  for (const [b] of BUL) if (b !== 'num') css += `.li[data-b=${b}]::before,.bi[data-b=${b}]{--m:${uri(G[b === 'check' ? 'box' : b])}}`;
  css += `.li[data-b=check][data-done]::before{--m:${uri(G.boxed)}}`;
  for (const k in DIV) css += `.dv[data-d=${k}]::after{--m:${uri(DIV[k][1], DIV[k][2], 30)};--r:${DIV[k][2] / 30}}`;
  const wh = i => uri(`<g fill="#fff">${i}</g>`, 120, 120);
  css += `:root{--ph:${wh(mini('heart', 10, 10, .3) + mini('heart', 70, 70, .3))};--pc:${wh(mini('cloud', 4, 6, .44) + mini('cloud', 64, 64, .44))};--pw:${wh(mini('flower', 8, 8, .34) + mini('flower', 68, 68, .34))}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.append(st);
  window.Art = { STAMPS, MOOD, words, TAPES, sticker, BUL, DIV, G, HEART, star5 };
})();
