/* 立體元件：一、積木地圖  二、可以轉的 CD 盒與獎牌。沒有用外部 3D 函式庫，地圖是自己畫的像素投影。 */
window.SOLID = (() => {
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, A = 'assets/';
/* '.' 空、'0' 海、其他是陸地高度；由 maps3d.py 產生 */
const CHART = {"map-tw-d": "......................000000000000000.......................|....................00000000000000000000....................|...............0000000000000000000000000000000..............|............0000000000000000000000000000000000000...........|...........0000000000000000000000000000000000000000.........|.........0000000000000000000000000000000000000000000........|........000000000000000000000000000000000000000000000.......|......000000000000000000000000000000000000000000000000......|.....000000000000000000000000000000000000000001100000000....|...000011100000000000000000000000000000000002211100000000...|..00001121100000000000000000000000000000000015111000000000..|.000001123111111000000000000000000000000000146754100000000..|.0000122332112121000000000000000000000000012677541000000000.|00111233443222222111000000000000000000000012677652000000000.|011222323443333432121000000000000000000001357754100000000000|012323212344443332211000000000000000000001367664200000000000|122331212234433211211000000000000000000012477765200000000000|123321101223321110110000000000000000000124777552000000000000|12232110012221111000000000000000000000013377764200000000000.|01222210012311000000000000000000000000013477764100000000000.|01222110012111000000000000000000000000023577764200000000000.|.011211001111000000000000000000000000000145754200000000000..|.012110000000000000000000000000000000000014564200000000000..|..01110000000000000000000000000000000000014564100000000000..|..0000000000000000000000000000000000000002464100000000000...|...000000000000000000000000000000000000002541000000000000...|....0000000000000000000000000000000000000252000000000000....|.....000000000000000000000000000000000000141000000000000....|......0000000000000000000000000000000000001100000000000.....|.......00000000000000000000000000000000000010000000000......|.........0000000000000000000000000000000000100000000........|...........000000000000000000000000000000000000000..........|..............0000000000000000000000000000000000............|................000000000000000000000000000000..............|.................00000000000000000000000000.................|....................0000000000000...........................", "map-tw-m": "...........0000000000............|..........0000000000000..........|........00000000000000000........|......000000000000000000000......|.....000000000000000000000000....|....00000000000000000000000000...|...0000000000000000000000000000..|...0000000000000000000000000000..|..00000000000000000000000000000..|.0000000000000000000000111100000.|.0001100000000000000000141110000.|000011110000000000000014665200000|000123111110000000000014665200000|011133222111100000000246642000000|012223332322100000000156642000000|122122333211100000001357542000000|12101233211100000000146541000000.|01100122110000000000145641000000.|.1100111100000000000015541000000.|.1100111000000000000024510000000.|.0100000000000000000015410000000.|..000000000000000000024100000000.|..00000000000000000000110000000..|...000000000000000000021000000...|....0000000000000000000000000....|.....00000000000000000000000.....|......000000000000000000000......|.......0000000000000000000.......|........0000000000000000.........|............0000000..............", "map-pa-d": "......................000000000000000.......................|..................00000000000000000000000...................|...............00000000000000000000000000000000.............|............0000000000000000000000000000000000000...........|...........0000000000000000000000000000000000000000.........|.........0000000000000000000000000000000000000000000........|........000000000000000000000000000000000000000000000.......|.......00000000000000000000000000000000000000000000000......|.....00000000000000000000000000000000000000005540000000.....|....0001110000000000000000000000000000000000059840000000....|...0001122100000000000000000000000000000000048ba744550000...|..000011321111110000000000000000000000000000379ba888840000..|.000011233212132100000000000000000000000003369a9a999b74000..|00111123433223221111000000000000000000000345888987678863300.|01111232344332332122100000000000000000002466555775556664420.|012223222333333322221000000000000000000023555455655665555420|132332112223332211211000000000000000000234444434434444432100|123332101123321110110000000000000000000123223232222333222100|12232210011322111000000000000000000000111111111111111111100.|01122110012221000000000000000000000000111111101111111111100.|01232210011111000000000000000000000000111111100111111111100.|00122210011110000000000000000000000000011111110111111111110.|.012110000000000000000000000000000000000011111111111111110..|.011110000000000000000000000000000000000001111111111111110..|..00000000000000000000000000000000000000001111111111111110..|...000000000000000000000000000000000000000111111111111110...|...000000000000000000000000000000000000000111111111111110...|....0000000000000000000000000000000000000001111111111110....|.....00000000000000000000000000000000000000111111101110.....|......000000000000000000000000000000000000000111100000......|........000000000000000000000000000000000000001000000.......|...........0000000000000000000000000000000000000000.........|..............0000000000000000000000000000000000............|................00000000000000000000000000000...............|..................000000000000000000000000..................|.....................0000000000000..........................", "map-pa-m": "...........0000000000............|.........00000000000000..........|.......0000000000000000000.......|.....00000000000000000000000.....|....0000000000000000000000000....|....00000000000000000000000000...|...0000000000000000000000000000..|...0000000000000000000003000000..|..00000000000000000000035330000..|.0001100000000000000000356533000.|00001111000000000000003577744200.|000113111110000000000235564653220|011123221111100000000134445444320|011123332222100000001223332322210|112122343211100000001111111111110|11101123211100000001111111111110.|01100123110000000001111111111110.|01100111100000000000111111111111.|.1100111000000000000001111111111.|.0100000000000000000001111111110.|..000000000000000000001111111110.|..00000000000000000000111111111..|....00000000000000000001111110...|.....000000000000000000011000....|......000000000000000000000......|........000000000000000000.......|.........000000000000000.........|............00000000............."};
const rgb = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];

/* ---------- 小模型：地標與飛機，都是一格一格的積木 ---------- */
function model(w, d, h, make) {
  const v = new Uint8Array(w * d * h), pal = [null], id = {};
  const put = (x, y, z, c) => { if (x < 0 || y < 0 || z < 0 || x >= w || y >= d || z >= h) return; v[x + w * (y + d * z)] = c ? id[c] ||= pal.push(rgb(c)) - 1 : 0; };
  make((x, y, z, a, b, c, col) => { for (let i = x; i < x + a; i++) for (let j = y; j < y + b; j++) for (let k = z; k < z + c; k++) put(i, j, k, typeof col === 'function' ? col(i, j, k) : col); });
  return { w, d, h, v, pal };
}
const MODEL = {
  臺北: model(11, 11, 42, box => {                                       // 臺北 101
    box(0, 0, 0, 11, 11, 3, (x, y, z) => z === 2 ? '#8fe0d0' : '#3f9a98'); box(2, 2, 3, 7, 7, 4, (x, y, z) => z % 2 ? '#5fc4b8' : '#3f9a98');
    for (let i = 0; i < 6; i++) { const z = 7 + i * 4; box(3, 3, z, 5, 5, 2, '#4fae a6'.replace(' ', '')); box(2, 2, z + 2, 7, 7, 2, (x, y, k) => k === z + 3 ? '#d8fff0' : (x + y) % 2 ? '#5fc4b8' : '#8fe0d0'); }
    box(3, 3, 31, 5, 5, 2, '#5fc4b8'); box(4, 4, 33, 3, 3, 3, '#8fe0d0'); box(5, 5, 36, 1, 1, 6, '#ffffff');
  }),
  香港: model(21, 9, 34, box => {                                        // 中銀、國金
    for (let z = 0; z < 27; z++) { const n = z < 9 ? 9 : z < 16 ? 7 : z < 22 ? 5 : 3; box(0, 9 - n, z, n, n, 1, (x, y) => [x, y].some(q => (q + z) % 18 === 0 || (q - z + 90) % 18 === 0) || z % 9 === 8 ? '#e4f6fc' : (x + y) % 2 ? '#62aace' : '#72b8d8'); }
    box(0, 8, 27, 1, 1, 6, '#ffffff'); box(2, 8, 27, 1, 1, 6, '#ffffff');
    box(12, 1, 0, 8, 8, 28, (x, y, z) => z % 3 === 2 ? '#c9a878' : '#fff0cf'); box(13, 2, 28, 6, 6, 2, '#fff0cf'); for (const [x, y] of [[13, 2], [18, 2], [13, 7], [18, 7], [15, 7], [15, 2]]) box(x, y, 30, 1, 1, 2, '#ffffff');
  }),
  溫哥華: model(30, 9, 12, box => {                                      // 加拿大廣場的白帆
    box(0, 0, 0, 30, 9, 3, (x, y, z) => z === 1 ? (x % 3 ? '#8a2a24' : '#ffd98a') : '#e2452d');
    for (let i = 0; i < 5; i++) for (let k = 0; k < 7; k++) { const n = Math.round(k * .42); box(1 + i * 6 + n, 1 + (k >> 1), 3 + k, Math.max(1, 5 - 2 * n), Math.max(1, 7 - k), 1, k % 3 === 2 ? '#dfe9f5' : '#ffffff'); }
  }),
  飛機: model(21, 21, 8, box => {
    box(2, 9, 2, 17, 3, 3, (x, y, z) => z === 3 && y !== 10 && x > 4 && x < 16 && x % 2 ? '#2f62b0' : '#ffffff'); box(19, 9, 2, 1, 3, 2, '#cfdbea'); box(17, 9, 4, 1, 3, 1, '#2f62b0');
    for (let i = 0; i < 9; i++) { const x = 11 - Math.round(i * .7); box(x - 1, 8 - i, 2, 4 - (i > 5), 1, 1, i > 6 ? '#e2452d' : '#dfe9f5'); box(x - 1, 12 + i, 2, 4 - (i > 5), 1, 1, i > 6 ? '#e2452d' : '#dfe9f5'); }
    box(10, 5, 1, 3, 1, 1, '#8d9aab'); box(10, 15, 1, 3, 1, 1, '#8d9aab');
    for (let i = 0; i < 4; i++) { box(2 - (i > 1), 8 - i, 4, 2, 1, 1, '#e2452d'); box(2 - (i > 1), 12 + i, 4, 2, 1, 1, '#e2452d'); box(1, 10, 4 + i, 4 - i, 1, 1, '#e2452d'); }
  })
};

/* ---------- 一、積木地圖 ---------- */
const PITCH = .62, CP = Math.cos(PITCH), SP = Math.sin(PITCH), HMAX = 13, FAR = 200;
const hash = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
function world(name, from) {
  const rows = CHART[name].split('|'), H = rows.length, W = rows[0].length, h = new Int8Array(W * H), low = new Int8Array(W * H), col = new Uint8Array(W * H * 3), pin = {};
  const GREEN = ['#e9dca6', '#7fcf9d', '#5fb98c', '#4aa07c', '#3b8a72', '#33796b', '#2c6a62', '#5d7f78'].map(rgb), PEAK = ['#e9dca6', '#7fcf9d', '#4fa585', '#3b8a78', '#5f7f98', '#7f97b4', '#a9bcd2', '#eef5fb', '#ffffff', '#ffffff', '#ffffff', '#ffffff'].map(rgb), SEA = ['#2a6ea6', '#2f7ab2', '#5fb3cf'].map(rgb);
  const at = (x, y) => x < 0 || y < 0 || x >= W || y >= H ? -1 : rows[y][x] === '.' ? -1 : parseInt(rows[y][x], 16);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, v = at(x, y); h[i] = v; if (v < 0) continue;
    let near = 9; for (let b = -2; b < 3; b++) for (let a = -2; a < 3; a++) if (at(x + a, y + b) > 0) near = Math.min(near, Math.abs(a) + Math.abs(b));
    const n = Math.hypot((x + .5 - W / 2) / (W / 2), (y + .5 - H / 2) / (H / 2)); low[i] = -Math.round(2 + (1 - n) * 5 + hash(x >> 1, y >> 1) * 2.4);
    const coast = v === 1 && [at(x - 1, y), at(x + 1, y), at(x, y - 1), at(x, y + 1)].includes(0), snow = name.startsWith('map-pa') && x > W / 2;
    const c = v === 0 ? SEA[near <= 1 ? 2 : near === 2 ? 1 : hash(x, y) > .8 ? 1 : 0] : (snow ? PEAK : GREEN)[coast ? 0 : Math.min(v, snow ? 11 : 7)], k = v ? .95 + hash(x, y) * .1 : .97 + hash(y, x) * .06;
    for (let q = 0; q < 3; q++) col[i * 3 + q] = Math.min(255, c[q] * k);
  }
  return { W, H, h, low, col, max: Math.max(...h) * .62 + .3 };
}
const ROCK = ['#1d4f86', '#174072', '#6a5a52', '#54474a', '#413a44', '#332f3c'].map(rgb), DIRT = ['#4aa07c', '#8a6a4c', '#76583f'].map(rgb);

function island(box, s) {
  const cv = box.querySelector('canvas'), g = cv.getContext('2d'), w = world(s.img), wide = w.W > 40, PX = 2;      // 一格背景像素切成 2×2，積木的邊才清楚
  const Wd = cv.width = s.at[2] * PX, Ht = cv.height = Math.round(s.h * 1.28) * PX, S = Wd / (w.W * (wide ? 1.03 : 1.06)), CX = w.W / 2, CY = w.H / 2, CZ = wide ? 1.6 : 1.4;
  cv.style.setProperty('--cr', Wd + '/' + Ht);
  const back = new Uint8ClampedArray(Wd * Ht * 4), img = g.createImageData(Wd, Ht), zb = new Float32Array(Wd * Ht), zf = new Float32Array(Wd * Ht), sea = [];
  const P = s.pins, [a, b] = P, MS = wide ? .3 : .27, labels = [...box.querySelectorAll('.pin')];
  let R, F, U, yaw = null;
  const aim = q => { const c = Math.cos(q), n = Math.sin(q); R = [c, n, 0]; F = [n * CP, -c * CP, -SP]; U = [n * SP, -c * SP, CP]; };
  const proj = (x, y, z) => { x -= CX; y -= CY; z -= CZ; return [(x * R[0] + y * R[1]) * S + Wd / 2, Ht / 2 - (x * U[0] + y * U[1] + z * U[2]) * S, x * F[0] + y * F[1] + z * F[2]]; };
  const ray = (px, py) => { const p = (px + .5 - Wd / 2) / S, q = (Ht / 2 - py - .5) / S; return [CX + R[0] * p + U[0] * q - F[0] * FAR, CY + R[1] * p + U[1] * q - F[1] * FAR, CZ + U[2] * q - F[2] * FAR]; };

  function ground() {
    back.fill(0); zb.fill(1e9); sea.length = 0;
    const { W, H, h, low, col } = w, [fx, fy, fz] = F, sx = fx > 0 ? 1 : -1, sy = fy > 0 ? 1 : -1, ix = Math.abs(fx) < 1e-6 ? 1e9 : 1 / Math.abs(fx), iy = Math.abs(fy) < 1e-6 ? 1e9 : 1 / Math.abs(fy);
    const top0 = w.max, up = (a, b) => a < 0 || b < 0 || a >= W || b >= H ? -1 : h[b * W + a]; let cr, cg, cb;
    for (let py = 0; py < Ht; py++) { const qq = (Ht / 2 - py - .5) / S, ux = U[0] * qq - fx * FAR, uy = U[1] * qq - fy * FAR, oz = CZ + U[2] * qq - fz * FAR; for (let px = 0; px < Wd; px++) {
      const pp = (px + .5 - Wd / 2) / S, o0 = CX + R[0] * pp + ux, o1 = CY + R[1] * pp + uy, o2 = oz; let t0 = (top0 - o2) / fz, t1 = (-10 - o2) / fz, side = 0;
      const tx0 = ((fx > 0 ? 0 : W) - o0) / (fx || 1e-9), tx1 = ((fx > 0 ? W : 0) - o0) / (fx || 1e-9), ty0 = ((fy > 0 ? 0 : H) - o1) / (fy || 1e-9), ty1 = ((fy > 0 ? H : 0) - o1) / (fy || 1e-9);
      if (tx0 > t0) { t0 = tx0; side = 1; } if (ty0 > t0) { t0 = ty0; side = 2; } t1 = Math.min(t1, tx1, ty1); if (t0 >= t1) continue;
      let t = t0, x = Math.floor(o0 + fx * (t + 1e-5)), y = Math.floor(o1 + fy * (t + 1e-5));
      let nx = ((sx > 0 ? x + 1 : x) - o0) / (fx || 1e-9), ny = ((sy > 0 ? y + 1 : y) - o1) / (fy || 1e-9); if (Math.abs(fx) < 1e-6) nx = 1e9; if (Math.abs(fy) < 1e-6) ny = 1e9;
      while (t < t1 && x >= 0 && y >= 0 && x < W && y < H) {
        const i = y * W + x, v = h[i], te = Math.min(nx, ny, t1);
        if (v >= 0) {
          const z = o2 + fz * t, top = v ? v * .62 + .25 : 0; let hit = 0, k = 1; cr = col[i * 3]; cg = col[i * 3 + 1]; cb = col[i * 3 + 2];
          if (z <= top && z >= low[i]) {                                          // 撞到側面
            hit = t; const dn = top - z; const c = v && z > 0 ? (dn < .5 ? null : v > 6 ? ROCK[3] : DIRT[dn < 1.4 ? 1 : 2]) : ROCK[Math.min(5, Math.floor(-z))]; if (c) { cr = c[0]; cg = c[1]; cb = c[2]; } k = side === 1 ? .62 : .84;
          } else if (z > top) { const tt = (top - o2) / fz; if (tt <= te) { hit = tt;
            const u = o0 + fx * tt - x, q = o1 + fy * tt - y, e = 1.1 / S, edge = u < e || q < e || q > 1 - e || u > 1 - e;
            if (v && edge && ((u < e && up(x - 1, y) < v) || (q < e && up(x, y - 1) < v) || (q > 1 - e && up(x, y + 1) < v) || (u > 1 - e && up(x + 1, y) < v))) k = 1.2; else if (v && (u < e || q < e)) k = .93; else if (!v && ((up(x - 1, y) > 0 && u < .25) || (up(x, y - 1) > 0 && q < .25))) k = .8;
            if (!v && k === 1 && (px * 7 + py * 13) % 97 === 0) sea.push(py * Wd + px); } }
          if (hit) { const j = py * Wd + px, m = j * 4; back[m] = cr * k; back[m + 1] = cg * k; back[m + 2] = cb * k; back[m + 3] = 255; zb[j] = hit - FAR; break; }
        }
        t = te; if (nx < ny) { x += sx; nx += ix; side = 1; } else { y += sy; ny += iy; side = 2; }
      }
    } }
    P.forEach((p, i) => cast(MODEL[p.city], p.x + p.dx, p.y + p.dy, 1, MS, 0, back, zb));
  }
  /* 把一個積木模型畫進畫面，用深度判斷誰在前面 */
  function cast(m, x0, y0, z0, sc, turn, out, zz, bank = 0) {
    const c = Math.cos(turn), n = Math.sin(turn), loc = (x, y, z) => [(x * c + y * n), (-x * n + y * c), z], f = loc(...F).map(v => v), rad = Math.hypot(m.w, m.d) / 2 * sc;
    const mid = proj(x0, y0, z0), hi = proj(x0, y0, z0 + m.h * sc), X0 = Math.max(0, Math.floor(mid[0] - rad * S - 2)), X1 = Math.min(Wd, Math.ceil(mid[0] + rad * S + 2)), Y0 = Math.max(0, Math.floor(hi[1] - rad * S * SP - 2)), Y1 = Math.min(Ht, Math.ceil(mid[1] + rad * S * SP + 2));
    const step = f.map(v => v > 0 ? 1 : -1), inv = f.map(v => 1 / (Math.abs(v) || 1e-9)), dim = [m.w, m.d, m.h];
    for (let py = Y0; py < Y1; py++) for (let px = X0; px < X1; px++) {
      const w0 = ray(px, py), o = loc(w0[0] - x0, w0[1] - y0, w0[2] - z0); o[0] = o[0] / sc + m.w / 2; o[1] = o[1] / sc + m.d / 2; o[2] /= sc;
      let t0 = -1e9, t1 = 1e9, ax = 2; for (let q = 0; q < 3; q++) { const d = Math.abs(f[q]) < 1e-9 ? 1e-9 : f[q], p = -o[q] / d, r = (dim[q] - o[q]) / d, lo = Math.min(p, r), up = Math.max(p, r); if (lo > t0) { t0 = lo; ax = q; } t1 = Math.min(t1, up); }
      if (t0 >= t1) continue;
      const e = [0, 1, 2].map(q => Math.max(0, Math.min(dim[q] - 1, Math.floor(o[q] + f[q] * (t0 + 1e-4))))), nt = [0, 1, 2].map(q => Math.abs(f[q]) < 1e-9 ? 1e9 : ((f[q] > 0 ? e[q] + 1 : e[q]) - o[q]) / f[q]); let t = t0;
      for (;;) {
        const v = m.v[e[0] + m.w * (e[1] + m.d * e[2])];
        if (v) { const dep = t * sc - FAR, j = py * Wd + px; if (dep < zz[j]) { const c = m.pal[v], k = ax === 2 ? 1.06 : ax === 0 ? .68 : .86, q = j * 4; zz[j] = dep; out[q] = c[0] * k; out[q + 1] = c[1] * k; out[q + 2] = c[2] * k; out[q + 3] = 255; } break; }
        ax = nt[0] < nt[1] ? (nt[0] < nt[2] ? 0 : 2) : nt[1] < nt[2] ? 1 : 2; t = nt[ax]; e[ax] += step[ax]; if (e[ax] < 0 || e[ax] >= dim[ax]) break; nt[ax] += inv[ax];
      }
    }
  }
  const path = t => { const q = Math.sin(Math.PI * t), dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy), bow = q * l * .1; return [a.x + dx * t + dy / l * bow, a.y + dy * t - dx / l * bow, 2.4 + q * (wide ? 7.5 : 6.5)]; };
  const dot = (p, n, c, z = 0) => { const [x, y, d] = proj(...p); for (let j = 0; j < n; j++) for (let i = 0; i < n + 1; i++) { const X = Math.round(x) + i - 1, Y = Math.round(y) + j - 1, k = Y * Wd + X; if (X >= 0 && Y >= 0 && X < Wd && Y < Ht && d - z < zf[k]) img.data.set(c, k * 4); } };
  const ease = t => t * t * (3 - 2 * t);
  function frame(now, q) {
    if (yaw === null || Math.abs(q - yaw) > (hold ? .012 : .03)) { yaw = q; aim(q); ground(); labels.forEach((l, i) => { const p = proj(P[i].x, P[i].y, 1); l.style.left = p[0] / Wd * 100 + '%'; l.style.top = p[1] / Ht * 100 + '%'; }); }
    img.data.set(back); zf.set(zb); const beat = Math.floor(now / 260);
    for (let n = 0; n < sea.length; n++) if ((n * 31 + beat) % 9 < 2) for (let i = 0; i < 5; i++) { const j = sea[n] + i; if (Math.abs(zb[j] - zb[sea[n]]) < .5) img.data.set([143, 208, 232, 255], j * 4); }
    const T = calm ? .55 : now % 7400 / 7400, t = ease(Math.min(1, T / .78)), p = path(t), n = path(Math.min(1, t + .02)), l = path(Math.max(0, t - .02)), head = Math.atan2(n[1] - l[1], n[0] - l[0]);
    if (T < .94) {
      const sh = proj(p[0], p[1], .3), r = S * 1.5; for (let j = -r * SP; j <= r * SP; j++) for (let i = -r; i <= r; i++) { const X = Math.round(sh[0] + i), Y = Math.round(sh[1] + j), k = (Y * Wd + X) * 4; if (X >= 0 && Y >= 0 && X < Wd && Y < Ht && (i / r) ** 2 + (j / r / SP) ** 2 < 1 && img.data[k + 3]) for (let c = 0; c < 3; c++) img.data[k + c] *= .55; }
      for (let i = 1; i < 26; i++) if (i / 26 < t - .05) dot(path(i / 26), 3, [255, 246, 216, 255]);
    }
    for (const [i, c] of P.entries()) for (let z = 0; z < 5; z++) dot([c.x, c.y, .9 + z * .28], T > .78 && T < .84 && i ? 9 : 6, z < 4 ? [160, 74, 28, 255] : [255, 160, 84, 255], 1.2);
    if (T < .94) cast(MODEL.飛機, p[0], p[1], p[2], (wide ? .24 : .25) * (T < .06 ? .4 + T * 10 : 1), head, img.data, zf);
    g.putImageData(img, 0, 0);
  }
  /* 滑動頁面時地圖會跟著轉；用手指或滑鼠可以自己轉 */
  let on = false, last = 0, extra = 0, speed = 0, hold = null, id = 0;
  const angle = () => { const r = box.getBoundingClientRect(), k = Math.max(-1, Math.min(1, (r.top + r.height / 2 - innerHeight / 2) / innerHeight)); return -.06 - k * .5 + extra; };
  const loop = now => { if (!on) return; id = requestAnimationFrame(loop); if (now - last < 42) return; last = now; if (!hold && Math.abs(speed) > .001) { extra += speed; speed *= .9; } frame(now, angle()); };
  new IntersectionObserver(es => es.forEach(e => { const was = on; on = e.isIntersecting; if (on && !was && !calm) id = requestAnimationFrame(loop); if (on && calm) frame(0, -.06); }), { rootMargin: '80px' }).observe(box);
  cv.addEventListener('pointerdown', e => { hold = { x: e.clientX, at: extra }; speed = 0; cv.setPointerCapture(e.pointerId); box.classList.add('held'); });
  cv.addEventListener('pointermove', e => { if (!hold) return; const n = hold.at + (hold.x - e.clientX) / box.clientWidth * 2.6; speed = (n - extra) * .5; extra = n; if (calm) frame(0, -.06 + extra); });
  const drop = () => { hold = null; box.classList.remove('held'); }; cv.addEventListener('pointerup', drop); cv.addEventListener('pointercancel', drop); cv.addEventListener('click', e => e.stopPropagation());
  return { frame };
}

/* ---------- 二、可以轉的東西：拖著轉，點一下翻面 ---------- */
function spin(el, name) {
  let ry = 30, rx = 7, vy = 0, hold = null, goal = null, moved = 0, idle = !calm, t0 = performance.now();
  const put = () => { el.style.setProperty('--ry', ry + 'deg'); el.style.setProperty('--rx', rx + 'deg'); const r = ry * Math.PI / 180; el.style.setProperty('--lit', (.5 + .5 * Math.sin(r - .2)).toFixed(3)); el.style.setProperty('--sh', (-Math.sin(r) * 14).toFixed(1) + 'px'); };
  const flip = () => { idle = false; goal = Math.round((ry - 30) / 180) * 180 + 30 + 180; if (calm) { ry = goal; goal = null; put(); } };
  const loop = now => { if (!el.isConnected) return; requestAnimationFrame(loop);
    if (hold) return; if (goal !== null) { ry += (goal - ry) * .13; if (Math.abs(goal - ry) < .3) { ry = goal; goal = null; } } else if (Math.abs(vy) > .05) { ry += vy; vy *= .94; } else if (idle) { ry = 30 + Math.sin((now - t0) / 1500) * 14; } put(); };
  el.tabIndex = 0; el.setAttribute('role', 'button'); el.setAttribute('aria-label', name + '，可以轉動，按 Enter 翻面');
  el.addEventListener('pointerdown', e => { hold = { x: e.clientX, y: e.clientY, ry, rx }; moved = 0; vy = 0; goal = null; idle = false; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', e => { if (!hold) return; const n = hold.ry + (e.clientX - hold.x) * .7; moved = Math.max(moved, Math.abs(e.clientX - hold.x), Math.abs(e.clientY - hold.y)); vy = (n - ry) * .6; ry = n; if (e.pointerType === 'mouse') rx = Math.max(-35, Math.min(35, hold.rx - (e.clientY - hold.y) * .4)); put(); });
  el.addEventListener('pointerup', () => { hold = null; if (moved < 6) flip(); }); el.addEventListener('pointercancel', () => hold = null);
  el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
  put(); if (!calm) requestAnimationFrame(loop); return el;
}
const node = (cls, html) => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; return d; };
function cd(w, src, esc) {
  const row = (k, v) => v ? `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>` : '', px = w.img.startsWith('px/') ? ' px' : '', spine = esc(w.title.replace(/[《》]/g, '')) + '　' + esc(w.co);
  return spin(node('solid cd', `<div class="turnbox"><div class="face front${px}"><img src="${src(w.img)}" alt="" draggable="false"></div><div class="face rear"><b>${esc(w.title)}</b><dl>${row('演唱', w.co)}${row('作詞', w.lyric)}${row('作曲', w.music)}${row('專輯', w.album)}</dl><i>${esc(w.year)}</i></div><div class="face l"><span>${spine}</span></div><div class="face r"><span>${spine}</span></div><div class="face t"></div><div class="face b"></div></div>`), w.title + '的立體唱片盒');
}
function medal() {
  const N = 12; return spin(node('solid medal', `<div class="turnbox">${Array.from({ length: N }, (_, i) => `<i class="cut" style="--i:${i}"></i>`).join('')}<img class="face front" src="${A}medal-cut.png" alt="" draggable="false"><div class="face rear"><span>1998<br>100 公尺蛙式<br>亞軍</span></div></div>`), '1998 BC 省賽獎牌');
}
/* ---------- 三、積木版 Den：拖著他就會變成立體，放手轉回正面 ---------- */
function den(btn) {
  let M = null, wait = null, yaw = 0, vy = 0, hold = null, moved = 0, live = false, rest = 0;
  const cv = document.createElement('canvas'), Wd = cv.width = 312, Ht = cv.height = 316, g = cv.getContext('2d'), img = g.createImageData(Wd, Ht); btn.append(cv);
  const load = () => wait ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'den3d.js?v=3af05ff6'; s.onload = () => {
    const D = window.DEN3D, v = new Uint8Array(D.w * D.d * D.h); let i = 0; for (const [, c, n] of D.v.matchAll(/([A-Za-z])(\d*)/g)) { const k = c < 'a' ? c.charCodeAt(0) - 65 : c.charCodeAt(0) - 71; v.fill(k, i, i += +n || 1); }
    ok(M = { w: D.w, d: D.d, h: D.h, cy: D.cy, v, pal: [null, ...D.pal.map(rgb)] }); }; s.onerror = no; document.head.append(s); });
  function draw() {
    const S = 4, P = .16, cp = Math.cos(P), sp = Math.sin(P), c = Math.cos(yaw), n = Math.sin(yaw), px = img.data, { w, d, h, v, pal } = M, cx = 18.25, cy = M.cy, dim = [w, d, h]; px.fill(0);
    /* 正面朝 -y，鏡頭在 -y 往 +y 看 */
    const f = [-n * cp, c * cp, -sp], step = f.map(q => q > 0 ? 1 : -1), inv = f.map(q => 1 / Math.max(1e-9, Math.abs(q))), lit = [0, 1].map(q => { const s = -step[q], sx = q ? -n * s : c * s, sy = q ? c * s : n * s; return .9 + .13 * Math.max(0, -sy * .8 - sx * .35); }), e = [0, 0, 0], nt = [0, 0, 0], o = [0, 0, 0];
    for (let Y = 0; Y < Ht; Y++) for (let X = 0; X < Wd; X++) {
      const a = (X + .5 - Wd / 2) / S, b = (Ht - 4 - Y) / S; o[0] = cx + c * a - n * sp * b - f[0] * 90; o[1] = cy + n * a + c * sp * b - f[1] * 90; o[2] = b * cp - f[2] * 90;
      let t0 = -1e9, t1 = 1e9, ax = 2; for (let q = 0; q < 3; q++) { const k = Math.abs(f[q]) < 1e-9 ? 1e-9 : f[q], A = -o[q] / k, B = (dim[q] - o[q]) / k, lo = A < B ? A : B, up = A < B ? B : A; if (lo > t0) { t0 = lo; ax = q; } if (up < t1) t1 = up; } if (t0 >= t1) continue;
      for (let q = 0; q < 3; q++) { e[q] = Math.max(0, Math.min(dim[q] - 1, Math.floor(o[q] + f[q] * (t0 + 1e-4)))); nt[q] = Math.abs(f[q]) < 1e-9 ? 1e9 : ((f[q] > 0 ? e[q] + 1 : e[q]) - o[q]) / f[q]; }
      let t = t0; for (;;) {
        const k = v[e[0] + w * (e[1] + d * e[2])];
        if (k) { const C = pal[k], u = ax === 0 ? o[1] + f[1] * t - e[1] : o[0] + f[0] * t - e[0], r = ax === 2 ? o[1] + f[1] * t - e[1] : o[2] + f[2] * t - e[2], m = (ax === 2 ? 1.07 : lit[ax]) * (u < .2 || r < .2 ? .92 : 1), j = (Y * Wd + X) * 4; px[j] = C[0] * m; px[j + 1] = C[1] * m; px[j + 2] = C[2] * m; px[j + 3] = 255; break; }
        ax = nt[0] < nt[1] ? (nt[0] < nt[2] ? 0 : 2) : nt[1] < nt[2] ? 1 : 2; t = nt[ax]; e[ax] += step[ax]; if (e[ax] < 0 || e[ax] >= dim[ax]) break; nt[ax] += inv[ax];
      }
    }
    g.putImageData(img, 0, 0);
  }
  const end = () => { live = false; yaw = vy = 0; btn.classList.remove('solidden'); };
  const loop = now => { if (!live) return; requestAnimationFrame(loop);
    if (!hold) { if (Math.abs(vy) > .004) { yaw += vy; vy *= .95; rest = now; } else if (now - rest > 1100) { const home = Math.round(yaw / (Math.PI * 2)) * Math.PI * 2; yaw += (home - yaw) * .12; if (Math.abs(home - yaw) < .02) return end(); } } draw(); };
  const start = () => load().then(() => { if (live) return; live = true; rest = performance.now(); draw(); btn.classList.add('solidden'); requestAnimationFrame(loop); });
  btn.addEventListener('pointerenter', load, { once: true });
  btn.addEventListener('pointerdown', e => { hold = { x: e.clientX, yaw }; moved = 0; vy = 0; load(); });
  addEventListener('pointermove', e => { if (!hold) return; moved = Math.max(moved, Math.abs(e.clientX - hold.x)); if (moved < 6) return; if (!live) { start(); btn.setPointerCapture?.(e.pointerId); } const q = hold.yaw + (e.clientX - hold.x) / btn.clientWidth * 3.6; vy = (q - yaw) * .5; yaw = q; });
  const drop = () => { hold = null; rest = performance.now(); }; addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  btn.addEventListener('click', e => { if (moved >= 6) { e.stopImmediatePropagation(); e.preventDefault(); moved = 0; } }, true);
  btn.addEventListener('dragstart', e => e.preventDefault());
  return { turn(q) { return load().then(() => { yaw = q; draw(); btn.classList.add('solidden'); }); }, end };
}
return { island, cd, medal, den };
})();
