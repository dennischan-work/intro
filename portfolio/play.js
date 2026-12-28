/* 互動玩法。主程式在 index.html，透過 window.DEN 接進來。
   一、選「想找什麼人」→ 導覽路線   二、場景機關（燈籠、起跑門、舞台、泳池）
   三、唱片機《WIND》               四、自己走（方向鍵或搖桿操控 Den） */
{
const D = window.DEN, $ = s => document.querySelector(s), body = document.body, stage = $('#stage'), A = 'assets/px/';
const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; e.innerHTML = html; return e; };
const keep = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch {} };
const wait = ms => new Promise(r => setTimeout(r, ms)), rnd = (a, b) => a + Math.random() * (b - a);

/* ---------- 音效：只有玩機關時才出聲，可在作品清單關掉 ---------- */
let mute = !!keep('den-mute'), ac;
const ctx = () => { try { ac ||= new AudioContext(); ac.resume(); } catch {} return ac; };
function tone(f, len = .15, at = 0, type = 'square', vol = .05) {
  if (mute || !ctx()) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
  o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len);
}
function noise(len, f, vol, swell = 0) {
  if (mute || !ctx()) return; const n = ac.createBuffer(1, ac.sampleRate * len, ac.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime; s.buffer = n; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = .7;
  g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + .05 + swell); g.gain.exponentialRampToValueAtTime(.0001, t + len); s.connect(b).connect(g).connect(ac.destination); s.start();
}

/* ---------- 一、導覽路線（網址加 #video、#brand、#music 可以直接從那條路線開始） ---------- */
const PATHS = {
  video: { name: '影音製作', ids: ['lantern', 'marathon', 'blood', 'oncehuman', 'nfs'], hi: '影音製作，5 件代表作。', end: '影音製作就介紹到這裡。' },
  brand: { name: '品牌行銷', ids: ['baonifa', 'nfs', 'naraka', 'lion', 'hayung', 'easian'], hi: '品牌行銷，6 件品牌合作。', end: '品牌行銷就介紹到這裡。' },
  music: { name: '音樂創作', ids: ['song-2014', 'song-2012', 'song-2011', 'song-2010', 'song-2008', 'song-2006', 'song-2004'], hi: '音樂創作，7 首代表作。', end: '音樂創作就介紹到這裡。' }
};
const say = $('#say'), pick = $('#pick'), chip = $('#path');
const options = home => {
  pick.innerHTML = home
    ? Object.entries(PATHS).map(([k, p]) => `<button type="button" data-path="${k}">${p.name}</button>`).join('') + '<button type="button" data-free>隨便逛逛</button><button class="q" type="button" data-walk>自己操控 Den</button>'
    : '<a href="mailto:dennischan.works@gmail.com">寫信給我</a><button type="button" data-more>看其他方向</button><button class="q" type="button" data-free>自己逛逛</button>';
  say.classList.add('ask');
};
D.arrived = id => { if (id === 'hi') options(true); else say.classList.remove('ask'); };
D.step = left => {
  const p = D.path; chip.hidden = !p; if (!p) return;
  chip.innerHTML = `${p.name} ${Math.max(1, p.ids.length - left)}／${p.ids.length} <i>✕</i>`; chip.setAttribute('aria-label', `結束「${p.name}」導覽`);
};
async function start(k) {
  const p = D.path = PATHS[k]; if ($('#guide').classList.contains('off')) D.hush(false);
  say.classList.remove('ask'); $('#say .who b').textContent = p.name; $('#say [data-see]').hidden = true; D.tell(p.hi); D.step(p.ids.length);
  await wait(D.calm ? 600 : 1700); if (D.path !== p) return;
  const w = D.W.find(w => w.id === p.ids[0]); scrollTo({ top: D.goal(w), behavior: D.calm ? 'instant' : 'smooth' });
}
const stop = () => { D.path = null; D.hud(); };
D.finish = () => {
  if ($('#guide').classList.contains('off')) D.hush(false);
  const p = D.path; stop(); clearTimeout(D.t); $('#say .who b').textContent = p.name; D.tell(p.end + '想聊聊合作，寫信到 dennischan.works@gmail.com。'); options(false);
};
chip.onclick = stop;
pick.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.path) start(b.dataset.path);
  else if ('walk' in b.dataset) walk(true);
  else if ('more' in b.dataset) { $('#say .who b').textContent = ''; D.tell('想看哪方面的作品？'); options(true); }
  else { say.classList.remove('ask'); if (scrollY < innerHeight) D.hop(); else D.again(); }
});

/* ---------- 二、場景機關：座標和背景圖一致，單位是背景的像素 ---------- */
const T = {
  d: { lantern: [108, 344, 68, 98], start: [264, 594, 96, 58], stage: [250, 5054, 34, 63], swim: [266, 7564, 112, 38],
    rows: [[0, 384, 66, 40], [218, 384, 66, 40]], goats: [[56, 424, 44, 40], [184, 424, 44, 40]], stalls: [[8, 474, 146, 40]], ground: [2, 408, 280, 92],
    road: [[186, 440], [288, 600], [312, 650], [312, 690], [280, 742]], gate: [312, 612], show: [187, 5007, 5146] },
  m: { lantern: [86, 366, 68, 98], start: [78, 679, 88, 58], stage: [186, 6944, 34, 63], swim: [64, 10048, 112, 38],
    rows: [[-6, 406, 58, 40], [188, 406, 58, 40]], goats: [[38, 446, 44, 40], [158, 446, 44, 40]], stalls: [[0, 602, 240, 44]], ground: [6, 430, 228, 92],
    road: [[108, 470], [110, 700], [112, 735], [108, 790], [98, 900]], gate: [122, 700], show: [120, 6905, 7036] }
};
const TOYS = {
  lantern: { tip: '點燈', name: '點亮燈會的燈籠', run: lights },
  start: { tip: '起跑', name: '讓跑者起跑', run: race },
  stage: { tip: '開燈', name: '打開 Battlestage 的舞台燈', img: 'mic', run: show },
  swim: { tip: '比一場', name: '泳池小遊戲：100 公尺蛙式', in: 1, run: () => swim() }
};
const box = p => `--x:${p[0]};--y:${p[1]};--wd:${p[2]};--ht:${p[3]}`;
D.draw = () => {
  stage.querySelectorAll('.toy,.lit,.run,.beam,.stick').forEach(e => e.remove());
  for (const [k, t] of Object.entries(TOYS)) {
    const b = el('button', 'toy' + (t.in ? ' in' : ''), (t.img ? `<img src="${A + t.img}.png" alt="">` : '') + `<span class="tip">${t.tip}</span>`);
    b.type = 'button'; b.dataset.toy = k; b.style.cssText = box(T[D.mode][k]); b.setAttribute('aria-label', t.name); b.onclick = () => t.run(b); stage.append(b);
  }
};
const talk = t => { if (D.walking) note(t); else if (!$('#guide').classList.contains('off')) { say.classList.remove('ask'); D.tell(t); } };
const fly = (e, frames, opt) => { const a = e.animate(frames, opt); a.onfinish = () => e.remove(); return a; };

async function lights(b) {                                    // 主燈先亮，兩側燈串、花燈、攤位跟著亮，最後整個廣場
  if (b.classList.contains('busy')) return; const t = T[D.mode], old = stage.querySelectorAll('.lit');
  if (old.length) { old.forEach(e => e.remove()); b.querySelector('.tip').textContent = '點燈'; tone(220, .2); return; }
  b.classList.add('busy'); let n = 0; const [x, y, w, h] = t.lantern, scale = [392, 494, 587, 659, 784, 988];
  for (const p of [[x - 16, y - 12, w + 32, h + 20], ...t.rows, ...t.goats, ...t.stalls, t.ground]) {
    const e = el('i', 'lit'); e.style.cssText = box(p) + `;background-image:url(assets/world-${D.mode}.png)`; stage.append(e);
    e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350, easing: 'steps(4)' }); tone(scale[Math.min(n++, 5)], .5, 0, 'triangle', .12); await wait(n === 1 ? 650 : 260);
  }
  b.classList.remove('busy'); b.querySelector('.tip').textContent = '熄燈'; D.burst(x + w / 2, y + 40, 24, true); talk('2027 台灣燈會影音提案，已得標。');
}

async function race(b) {                                      // 號碼布一塊接一塊衝過起跑門
  if (b.classList.contains('busy')) return; b.classList.add('busy'); const t = T[D.mode], road = t.road;
  talk('2026 臺北馬拉松年度影音，起跑！'); tone(440, .15); tone(440, .15, .4); tone(880, .5, .8); await wait(800); D.burst(...t.gate, 27, true); noise(2.6, 1400, .05, .3);
  for (let i = 0; i < 12; i++) {
    const e = el('i', 'run'), off = rnd(-11, 11), u = D.u; e.style.setProperty('--k', i % 5); stage.append(e);
    fly(e, road.map(([x, y], k) => ({ transform: `translate(${Math.round(x + off - 10) * u}px,${Math.round(y - 20) * u}px) scale(${.8 + k * .09})`, opacity: k === road.length - 1 ? 0 : 1, offset: (y - road[0][1]) / (road.at(-1)[1] - road[0][1]) })), { duration: rnd(2300, 3600), easing: 'linear' });
    await wait(rnd(90, 230));
  }
  await wait(2600); b.classList.remove('busy');
}

async function show(b) {                                      // 聚光燈掃過海報、螢光棒、歡呼聲
  if (b.classList.contains('busy')) return; b.classList.add('busy'); const [cx, top, floor] = T[D.mode].show, C = ['#ff5f8a', '#5fe0f0', '#ffe27a', '#c88aff'], long = 7000;
  talk('Battlestage 決賽現場，由我統籌執行。'); noise(3.4, 1100, .16, .5); noise(3, 2300, .08, .7); [523, 659, 784, 1047].forEach((f, i) => tone(f, .25, i * .11, 'square', .04));
  C.forEach((c, i) => { const e = el('i', 'beam'), s = i % 2 ? 1 : -1; e.style.cssText = `--c:${c};left:${(cx - 45 + (i - 1.5) * 34) * D.u}px;top:${top * D.u}px`; stage.append(e);
    if (D.calm) setTimeout(() => e.remove(), long); else { e.animate([{ rotate: `${s * 24}deg` }, { rotate: `${-s * 20}deg` }], { duration: 1100 + i * 170, direction: 'alternate', iterations: 9, easing: 'ease-in-out' }); fly(e, [{ opacity: 0 }, { opacity: .55, offset: .06 }, { opacity: .55, offset: .9 }, { opacity: 0 }], { duration: long }); } });
  const wide = D.mode === 'd' ? 190 : 150;
  for (let i = 0; i < 17; i++) { const e = el('i', 'stick'); e.style.cssText = `--c:${C[i % 4]};left:${(cx - wide / 2 + i * wide / 16) * D.u}px;top:${(floor + (i % 3) * 5) * D.u}px`; stage.append(e);
    if (D.calm) setTimeout(() => e.remove(), long); else { e.animate([{ rotate: '-24deg' }, { rotate: '24deg' }], { duration: 420, direction: 'alternate', iterations: 18, delay: i % 2 * 90, easing: 'steps(5)' }); fly(e, [{ translate: `0 ${40 * D.u}px`, opacity: 0 }, { translate: '0 0', opacity: 1, offset: .07 }, { translate: '0 0', opacity: 1, offset: .92 }, { translate: `0 ${40 * D.u}px`, opacity: 0 }], { duration: long }); } }
  for (let i = 0; i < 6; i++) { D.burst(cx + rnd(-70, 70), top + rnd(10, 70), 24, true); await wait(700); }
  await wait(2800); b.classList.remove('busy');
}

/* ---------- 三、唱片機：Dennis 的新創作《WIND》，從頭到尾跟在 Den 旁邊 ----------
   把唱片拖到唱盤上（或點一下）就播放 assets/music/wind.mp3，拿走就停；播放時可以調音量。放不出聲音時改開 YouTube。 */
const WIND = { file: 'assets/music/wind.mp3', mv: 'https://youtu.be/uV7n6Xxnyc0' }, G = D.G, pill = $('#song'), audio = new Audio();
audio.preload = 'none'; audio.loop = true;
const dj = el('div', '', `<span class="table"><img class="base" src="${A}deck.png" alt=""></span><img class="cart" src="${A}cart.png" alt=""><button class="rec" type="button"><img src="${A}vinyl.png" alt="" draggable="false"></button><img class="arm" src="${A}arm.png" alt=""><span class="tip"></span>
  <div class="amp"><a target="_blank" rel="noopener" href="${WIND.mv}">看 MV</a><label>音量<input type="range" min="0" max="100" step="5" aria-label="音樂音量"></label></div><i class="nt">♪</i><i class="nt">♫</i><i class="nt">♪</i>`);
const rec = dj.querySelector('.rec'), plate = dj.querySelector('.table'), tip = dj.querySelector('.tip'), dial = dj.querySelector('input');
dj.id = 'dj'; G.prepend(dj);
let gain = null;                                              // iPhone 不讓網頁直接改音量，要改走 Web Audio
const loud = v => { audio.volume = v; if (Math.abs(audio.volume - v) > .01 && !gain && audio.src && ctx()) { try { gain = ac.createGain(); ac.createMediaElementSource(audio).connect(gain).connect(ac.destination); } catch { gain = null; } } if (gain) gain.gain.value = v; };
const level = () => { const v = +dial.value; dial.style.setProperty('--v', v + '%'); loud((v / 100) ** 1.5); keep('den-vol', v); };
dial.value = keep('den-vol') ?? 80; dial.oninput = level; level();
function face() {
  const on = !audio.paused, t = on ? '拿起唱片，停止《WIND》' : '放上唱片，播放我的新歌《WIND》'; dj.classList.toggle('on', on); rec.setAttribute('aria-label', t); rec.setAttribute('aria-pressed', on);
  tip.textContent = '把唱片放上去'; pill.textContent = on ? '❚❚ WIND' : '▶ 聽我的歌'; pill.setAttribute('aria-label', t); pill.hidden = false;
}
async function play() {
  if (!audio.paused) { noise(.25, 1800, .04); return audio.pause(); }
  if (!audio.src) audio.src = WIND.file; noise(.5, 3000, .03); level();
  try { await audio.play(); if (!play.told) { play.told = 1; if (!say.classList.contains('ask')) talk('《WIND》，我的純音樂新創作。把唱片拿起來就會停。'); } }
  catch (e) { if (e.name !== 'AbortError') { dj.classList.add('mute'); tip.textContent = '請按「看 MV」聽'; } }
}
addEventListener('tvon', () => audio.pause());
G.querySelector('.amp a').onclick = e => { if (!D.inline) return; e.preventDefault(); D.tune({ yt: WIND.mv.slice(-11), label: '《WIND》MV' }); };
pill.onclick = play; audio.onplay = audio.onpause = face; face();
let held = null;                                              // 拖唱片：放到唱盤上＝播放，拿離唱盤＝停止
const onto = () => { const a = rec.getBoundingClientRect(), b = plate.getBoundingClientRect(), x = a.left + a.width / 2, y = a.top + a.height / 2; return x > b.left - 8 && x < b.right + 8 && y > b.top - 4 && y < b.bottom + 14; };
rec.onpointerdown = e => { if (e.button) return; held = { x: e.clientX, y: e.clientY, far: false }; rec.setPointerCapture(e.pointerId); };
rec.onpointermove = e => {
  if (!held) return; const x = e.clientX - held.x, y = e.clientY - held.y; if (Math.hypot(x, y) > 6) held.far = true; if (!held.far) return;
  dj.classList.add('lift'); rec.style.setProperty('--dx', x + 'px'); rec.style.setProperty('--dy', y + 'px'); dj.classList.toggle("over", onto());
};
rec.onpointerup = rec.onpointercancel = e => {
  if (!held) return; const { far } = held, on = !audio.paused, want = !far ? !on : onto(); held = null;
  dj.classList.remove('lift', 'over'); rec.style.removeProperty('--dx'); rec.style.removeProperty('--dy'); if (e.type === 'pointerup' && want !== on) play();
};
rec.onclick = e => { if (!e.detail) play(); };                // 鍵盤操作
D.follow = (x, t) => {                                        // Den 走到哪，唱機就推到哪；站在他沒有指的那一邊
  const w = dj.offsetWidth, dw = D.den.offsetWidth, gw = G.clientWidth, mid = x + dw / 2, room = Math.max(0, (innerWidth - gw) / 2 - 8), R = mid + dw * .23, L = mid - dw * .23 - w;
  const okR = R + w <= gw + room, okL = L >= -room, left = +D.den.dataset.row === 5; dj.style.setProperty('--go', t + 's'); dj.style.setProperty('--at', Math.round((left ? okL || !okR : !okR) ? L : R) + 'px');
};
D.follow(...(D.stood || [0, 0]));
const quiet = () => dj.classList.toggle('calm', scrollY > innerHeight * .8); addEventListener('scroll', quiet, { passive: true }); quiet();   // 離開首頁後收起提示，不擋作品

/* ---------- 四、泳池小遊戲：看準節奏划水，跟 1998 年的 Dennis 比 100 公尺 ---------- */
const pool = el('dialog', '', `<div class="bar"><h2>100 公尺蛙式</h2><button type="button" data-x>關閉</button></div><div class="sea"><canvas></canvas><div class="card"></div></div>
  <div class="way"><i data-n="你" style="--c:#f7d04a"></i><i data-n="1998 年的 Dennis" style="--c:#ff8a6a"></i></div><div class="beat"><b></b><i></i><span></span></div><button class="hit" type="button">划水</button>`);
pool.id = 'swim'; pool.setAttribute('aria-label', '泳池小遊戲'); body.append(pool);
const cv = pool.querySelector('canvas'), g = cv.getContext('2d'), card = pool.querySelector('.card'), [me, he] = pool.querySelectorAll('.way i'), needle = pool.querySelector('.beat i'), word = pool.querySelector('.beat span'), man = new Image(); man.src = A + 'swimmer.png';
let S = null, raf = 0;
const BEAT = 1.1, PM = 9;                                     // 節奏條一輪 1.1 秒；1 公尺＝9 格像素
const power = t => t < .3 ? .12 : t < .5 ? .45 : t < .58 ? .75 : t <= .84 ? 1 : t < 1.1 ? .75 : .6;
function swim() {
  const w = Math.min(960, innerWidth - (innerWidth > 600 ? 40 : 0)); cv.width = Math.round(w / (w > 600 ? 3 : 2)); cv.height = Math.round(Math.min(cv.width * (w > 600 ? .5 : .72), innerHeight * .42 / (w > 600 ? 3 : 2))); 
  S = { on: 0, x: 0, v: 0, y: 0, t: 0, last: 9, f: 0, foam: [] }; paint();
  card.hidden = false; card.innerHTML = '<p>跟 1998 年的 Dennis 比一場。<br>白線走到黃色區塊時再划水，亂按會沒力。</p><div><button type="button" data-go>下水</button></div>'; pool.showModal(); card.querySelector('button').focus();
}
async function count() {
  S = { on: 0, x: 0, v: 0, y: 0, t: 0, last: 9, f: 0, foam: [] }; const s = S; card.hidden = false;
  for (const n of [3, 2, 1]) { card.innerHTML = `<span class="big">${n}</span>`; tone(440, .12); paint(); await wait(620); if (S !== s || !pool.open) return; }
  tone(880, .4); card.hidden = true; pool.querySelector('.hit').focus(); s.on = 1; s.x = 0; s.v = 4; s.last = 0; s.clock = performance.now(); word.textContent = ''; cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
}
function stroke() {
  if (!S?.on) return; const p = power(S.last); S.v += 4.1 * p; word.textContent = p === 1 ? '漂亮' : S.last < .58 ? '太快' : '慢了一點'; if (p === 1) tone(660, .08, 0, 'triangle', .08);
  noise(.22, 900 + p * 500, .05 * p + .01); S.last = 0; for (let i = 0; i < 5 * p; i++) S.foam.push([S.x * PM + rnd(-22, 8), rnd(-9, 9), 1]);
}
const pace = t => (100 / 22) * t + Math.sin(t * 9) * .12;       // 1998 年的 Dennis：穩定的 22 拍（遊戲設定，不是真實成績）
function loop(now) {
  if (!S.on || !pool.open) return; const dt = Math.min(.05, (now - S.clock) / 1000); S.clock = now; S.t += dt; S.last += dt;
  S.v *= Math.exp(-1.1 * dt); S.x = Math.min(100, S.x + S.v * dt); S.y = Math.min(100, Math.max(0, pace(S.t))); if (S.y >= 100 && !S.lost) S.lost = S.t;
  S.foam = S.foam.filter(f => (f[2] -= dt * 1.4) > 0); paint();
  if (S.x >= 100) return over2(); raf = requestAnimationFrame(loop);
}
function over2() {
  S.on = 0; const win = !S.lost; noise(2.4, 1200, .14, .3); (win ? [523, 659, 784, 1047] : [523, 494, 523]).forEach((f, i) => tone(f, .3, i * .14));
  card.hidden = false; card.innerHTML = `<i class="medal${win ? '' : ' s'}"></i><p>${win ? '你贏了，金牌給你。<br>1998 年，我拿的是銀牌。' : '你拿到銀牌，<br>跟 1998 年的我一樣。'}</p><div><button type="button" data-go>再比一次</button><button type="button" data-x>回到作品集</button></div>`; card.querySelector('button').focus();
}
function paint() {
  const W = cv.width, H = cv.height, cam = Math.round(Math.max(-W * .16, Math.min(100 * PM + 40 - W, S.x * PM - W * .42))), L = Math.round(H / 3), R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  R(0, 0, W, H, '#2f9fc6'); for (let i = -1; i < 3; i++) R(0, L * (i + 1) - 1, W, 3, '#1f6f9c');
  for (let i = 0; i < W * H / 420; i++) { const a = (i * 7919) % (W + 60), x = ((a - cam * (.8 + i % 3 * .1)) % (W + 60) + W + 60) % (W + 60) - 30; R(x, (i * 5197) % H, 6 + i % 9, 1, ['#6cc8de', '#a8e6ee', '#2583ad'][i % 3]); }
  for (const y of [Math.round(L * .5), Math.round(L * 1.5), Math.round(L * 2.5)]) for (let x = -(((cam % 24) + 24) % 24); x < W; x += 12) { const k = Math.round((x + cam) / 12) & 1; R(x, y - 2, 10, 4, k ? '#e2452d' : '#fffaf0'); R(x, y + 2, 10, 1, '#1f6f9c'); }
  for (const [m, n] of [[0, ''], [25, '25'], [50, '50'], [75, '75'], [100, '']]) { const x = m * PM - cam; if (x < -40 || x > W + 20) continue; if (n) { R(x, 0, 1, H, '#8fd0dc'); } else { const q = m ? x + 16 : x - 60; R(q, 0, 44, H, '#e9e2cc'); R(m ? q : q + 40, 0, 4, H, '#fffaf0'); for (let y = 0; y < H; y += 12) R(q, y, 44, 1, '#d6cfba'); } }
  for (const [x, y, a] of S.foam) { g.globalAlpha = a; R(x - cam, L + y, 3, 2, '#fff'); } g.globalAlpha = 1;
  const f1 = !S.on ? 0 : S.last < .16 ? 1 : S.last < .32 ? 2 : 0, q = (S.t % .7) / .7, f2 = !S.on ? 0 : q < .24 ? 1 : q < .46 ? 2 : 0;
  g.imageSmoothingEnabled = false; if (man.complete) { g.drawImage(man, f1 * 44, 0, 44, 28, Math.round(S.x * PM - cam - 26), L - 14, 44, 28); g.drawImage(man, f2 * 44, 28, 44, 28, Math.round(S.y * PM - cam - 26), L * 2 - 14, 44, 28); }
  me.style.left = S.x + '%'; he.style.left = S.y + '%'; me.style.setProperty('--p', S.x); he.style.setProperty('--p', S.y); needle.style.left = Math.min(1, S.last / BEAT) * 100 + '%';
}
man.onload = () => S && paint();
pool.addEventListener('click', e => { const b = e.target.closest('button'); if (b?.hasAttribute('data-x') || e.target === pool) pool.close(); else if (b?.hasAttribute('data-go')) count(); });
pool.querySelector('.hit').addEventListener('pointerdown', e => { e.preventDefault(); stroke(); }); cv.addEventListener('pointerdown', stroke);
pool.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && S?.on) { e.preventDefault(); if (!e.repeat) stroke(); } });
pool.addEventListener('close', () => { if (S) S.on = 0; S = null; cancelAnimationFrame(raf); });

/* ---------- 五、自己走 ---------- */
const ctl = el('div', '', '<p></p><button type="button" data-look hidden>看內容</button><button type="button" data-quit>結束</button>'); ctl.id = 'ctl'; ctl.hidden = true;
const pad = el('div', '', '<i></i>'), up = el('button', '', '跳'); pad.id = 'pad'; up.id = 'hop'; up.type = 'button'; body.append(ctl, pad, up);
const coarse = matchMedia('(pointer:coarse)').matches, HOW = coarse ? '拖曳搖桿走路，按「跳」跳起來。走近作品就能打開。' : '方向鍵走路，空白鍵跳。走近作品按 Enter 打開。';
const WET = { d: [[2650, 2838], [7624, 7760]], m: [[3632, 3808], [10108, 10244]] }, keys = new Set();
let den = null, shade, X = 0, Y = 0, jump = 0, jv = 0, run = 0, clock = 0, joy = [0, 0], near = null, cool = {}, hold = 0;
const note = (t, ms = 2600) => { ctl.querySelector('p').textContent = t; hold = performance.now() + ms; };
function walk(on) {
  if (on === D.walking) return; D.walking = on; body.classList.toggle('walk', on); ctl.hidden = !on; $('#list').open && $('#list').close();
  if (!on) { den?.remove(); shade?.remove(); den = null; mark(null); keys.clear(); D.again(); return; }
  if (D.path) stop(); document.activeElement?.blur?.(); den = el('i', 'denny'); shade = el('i', 'shade'); stage.append(shade, den);
  const q = stage.getBoundingClientRect(); X = (innerWidth / 2 - q.left) / D.u; Y = Math.max(300, (scrollY + innerHeight * .55) / D.u); jump = jv = 0; cool = {}; clock = performance.now(); note(HOW, 5000); requestAnimationFrame(tick);
}
function mark(k) { if (near === k) return; near?.classList.remove('near'); near = k; k?.classList.add('near'); ctl.querySelector('[data-look]').hidden = !k; }
function tick(now) {
  if (!D.walking) return; requestAnimationFrame(tick); const dt = Math.min(.05, (now - clock) / 1000); clock = now; if (document.querySelector('dialog[open]')) { keys.clear(); joy = [0, 0]; return; }
  const M = D.MAP[D.mode], u = D.u; let dx = (keys.has('ArrowRight') || keys.has('d') ? 1 : 0) - (keys.has('ArrowLeft') || keys.has('a') ? 1 : 0) + joy[0], dy = (keys.has('ArrowDown') || keys.has('s') ? 1 : 0) - (keys.has('ArrowUp') || keys.has('w') ? 1 : 0) + joy[1];
  const len = Math.hypot(dx, dy); if (len > 1) { dx /= len; dy /= len; } run = len > .1 ? Math.min(1, run + dt * .7) : 0; const sp = (D.mode === 'd' ? 110 : 90) + run * 130;   // 一直走會越跑越快
  const view = stage.getBoundingClientRect(), lo = Math.max(8, -view.left / u + 14), hi = Math.min(M.w - 8, (innerWidth - view.left) / u - 14);
  X = Math.max(lo, Math.min(hi, X + dx * sp * dt)); Y = Math.max(60, Math.min(M.h - 30, Y + dy * sp * dt));
  if (jump > 0 || jv > 0) { jump += jv * dt; jv -= 520 * dt; if (jump <= 0) { jump = jv = 0; tone(150, .06, 0, 'square', .03); } }
  const side = Math.abs(dx) > Math.abs(dy), row = len < .1 ? 0 : side ? 3 : dy > 0 ? 1 : 2, w = den.offsetWidth, h = den.offsetHeight;
  den.style.setProperty('--r', row); den.style.setProperty('--f', row ? (.5 - run * .16) + 's' : '2s'); den.classList.toggle('wet', WET[D.mode].some(([a, b]) => Y > a && Y < b) && !jump);
  den.style.transform = `translate(${Math.round(X * u - w / 2)}px,${Math.round((Y - jump) * u - h)}px) scaleX(${row === 3 && dx > 0 ? -1 : 1})`; shade.style.transform = `translate(${Math.round((X - 11) * u)}px,${Math.round((Y - 4) * u)}px)`; shade.hidden = den.classList.contains('wet');
  const to = Y * u - innerHeight * .56; if (Math.abs(to - scrollY) > .5) scrollTo({ top: scrollY + (to - scrollY) * Math.min(1, dt * 9), behavior: 'instant' });
  let best = null, bd = 26; for (const it of D.W) { const [x, y, wd] = it[D.mode]; if (Math.abs(y - Y) > 260) continue; const k = $('#k-' + it.id), hh = k.offsetHeight / u, d = Math.hypot(Math.max(x - X, 0, X - x - wd), Math.max(y - Y, 0, Y - y - hh)); if (d < bd) { bd = d; best = [k, it]; } }
  mark(best?.[0] || null); if (now > hold) { const t = best ? best[1].say : HOW, p = ctl.querySelector('p'); if (p.textContent !== t) p.textContent = t; }
  for (const k in TOYS) { const [x, y, wd, ht] = T[D.mode][k], hit = X > x - 6 && X < x + wd + 6 && Y > y - 4 && Y < y + ht + 14; if (hit && !cool[k]) { cool[k] = 1; const b = stage.querySelector(`[data-toy=${k}]`); if (k === 'lantern' && stage.querySelector('.lit')) continue; TOYS[k].run(b); } else if (!hit) cool[k] = 0; }
}
const leap = () => { if (!jump && !jv) { jv = 190; jump = .1; tone(330, .12, 0, 'square', .03); tone(500, .1, .06, 'square', .03); } };
const look = () => { if (near) location.hash = near.hash; };
addEventListener('keydown', e => {
  if (!D.walking || document.querySelector('dialog[open]') || e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (/^Arrow|^[wasd]$/.test(k)) keys.add(k); else if (k === ' ') { if (!e.repeat) leap(); } else if (k === 'Enter' && !e.target.closest('button,a')) look(); else if (k === 'Escape') walk(false); else return; e.preventDefault();
}, true);
addEventListener('keyup', e => keys.delete(e.key.length === 1 ? e.key.toLowerCase() : e.key)); addEventListener('blur', () => keys.clear());
for (const t of ['wheel', 'touchmove']) addEventListener(t, e => { if (D.walking && !e.target.closest('dialog')) e.preventDefault(); }, { passive: false });
const steer = e => { const r = pad.getBoundingClientRect(), x = (e.clientX - r.left - 62) / 44, y = (e.clientY - r.top - 62) / 44, l = Math.max(1, Math.hypot(x, y)); joy = [x / l, y / l]; pad.firstChild.style.transform = `translate(${joy[0] * 38}px,${joy[1] * 38}px)`; };
pad.onpointerdown = e => { pad.setPointerCapture(e.pointerId); steer(e); }; pad.onpointermove = e => { if (pad.hasPointerCapture(e.pointerId)) steer(e); };
pad.onpointerup = pad.onpointercancel = () => { joy = [0, 0]; pad.firstChild.style.transform = ''; }; up.onpointerdown = e => { e.preventDefault(); leap(); };
ctl.onclick = e => { const b = e.target.closest('button'); if (b) 'quit' in b.dataset ? walk(false) : look(); };

/* 作品清單上方的兩個開關 */
const bar = $('#list .bar'), go = el('button', '', '自己操控 Den'), snd = el('button', 'sp', ''); go.type = snd.type = 'button'; go.onclick = () => walk(true);
const label = () => snd.textContent = '音效：' + (mute ? '關' : '開'); snd.onclick = e => { e.stopPropagation(); mute = !mute; keep('den-mute', mute ? 1 : ''); label(); tone(660, .1); }; label(); bar.prepend(go, snd);

D.enter = id => { if (!PATHS[id]) return false; history.replaceState(null, '', location.pathname + location.search); start(id); return true; };
D.draw(); D.again(); if (PATHS[location.hash.slice(1)]) D.enter(location.hash.slice(1));
}
