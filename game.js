'use strict';
const app = document.getElementById('app');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- Dữ liệu màn chơi ---------- */
const LEVELS = [
  { n: 1, name: 'Tiệc trà', icon: '🍰', bg: 'tea', tag: 'flower', want: '🌸👗', reward: ['c2'],
    ask: 'Hôm nay mình đi tiệc trà. Bạn chọn váy hoa giúp mình nhé!', hint: 'Đẹp quá! Lần sau thử thêm thật nhiều hoa nhé!' },
  { n: 2, name: 'Dã ngoại', icon: '🧺', bg: 'forest', tag: 'neat', want: '👗👒', acc: 'hat', reward: ['s5'],
    ask: 'Mình đi dã ngoại nào! Chọn đồ gọn gàng và một chiếc mũ nhé!', hint: 'Xinh quá! Lần sau thử váy ngắn và đội mũ nhé!' },
  { n: 3, name: 'Ngày Tết', icon: '🧧', bg: 'tet', tag: 'tet', want: '🌸🧧', reward: ['x3', 'c4'],
    ask: 'Tết đến rồi! Bạn chọn áo dài cho mình đi chúc Tết nhé!', hint: 'Đẹp quá! Lần sau thử áo dài với nón lá nhé!' },
  { n: 4, name: 'Xứ tuyết', icon: '❄️', bg: 'snow', tag: 'warm', want: '🧥🧣', reward: ['x4'],
    ask: 'Ôi, lạnh quá! Bạn tìm đồ ấm cho mình nhé!', hint: 'Đẹp quá! Lần sau thử áo ấm và khăn len nhé!' },
  { n: 5, name: 'Biển xanh', icon: '🐠', bg: 'sea', tag: 'sea', want: '💙🐚', reward: ['c6'],
    ask: 'Mình đi thăm cung điện dưới biển. Chọn đồ màu biển nhé!', hint: 'Đẹp quá! Lần sau thử váy màu xanh và vỏ sò nhé!' },
  { n: 6, name: 'Lễ hội Ánh Sao', icon: '🌟', bg: 'ball', tag: null, want: '💖✨', reward: ['d11'],
    ask: 'Lễ hội Ánh Sao đến rồi! Bạn chọn bộ đồ bạn thích nhất nhé!', hint: '' },
  { n: 7, name: 'Đi học', icon: '🏫', bg: 'school', tag: 'school', want: '👕🎒', reward: ['x7'],
    ask: 'Hôm nay mình đi học! Bạn chọn đồng phục và giày gọn gàng nhé!', hint: 'Đẹp quá! Lần sau thử bộ đồng phục nhé!' },
  { n: 8, name: 'Trung thu', icon: '🏮', bg: 'moon', tag: 'moon', want: '🌕🏮', reward: ['x5'],
    ask: 'Trung thu đến rồi! Bạn chọn đồ rước đèn cho mình nhé!', hint: 'Đẹp quá! Lần sau thử bộ hoa sen và đồ ngày Tết nhé!' },
  { n: 9, name: 'Sinh nhật', icon: '🎂', bg: 'party', tag: 'party', want: '🍓🎉', reward: ['x6'],
    ask: 'Hôm nay là sinh nhật mình! Bạn chọn váy bánh kem và mũ tiệc nhé!', hint: 'Đẹp quá! Lần sau thử váy bánh kem nhé!' },
  { n: 10, name: 'Giáng sinh', icon: '🎄', bg: 'noel', tag: 'noel', want: '🎅❤️', reward: ['c10'],
    ask: 'Giáng sinh vui vẻ! Bạn chọn đồ đỏ thật ấm cho mình nhé!', hint: 'Đẹp quá! Lần sau thử váy đỏ viền lông nhé!' },
  { n: 11, name: 'Ngày mưa', icon: '🌧️', bg: 'rain', tag: 'rain', want: '🧥☔', reward: ['x8'],
    ask: 'Trời mưa rồi! Bạn chọn áo mưa và ủng cho mình nhé!', hint: 'Đẹp quá! Lần sau thử áo mưa vàng nhé!' },
  { n: 12, name: 'Biểu diễn múa', icon: '🩰', bg: 'theatre', tag: 'dance', want: '🩰✨', reward: ['c12', 'd21'],
    ask: 'Đến giờ biểu diễn rồi! Bạn chọn váy múa và giày múa nhé!', hint: 'Đẹp quá! Lần sau thử váy múa hồng nhé!' },
];
const TABS = [['hair', '💇‍♀️', 'Tóc'], ['dress', '👗', 'Váy'], ['shoes', '👟', 'Giày'], ['hat', '👑', 'Mũ'], ['jewel', '💎', 'Vòng'], ['extra', '🧚', 'Phép'], ['paint', '🦋', 'Vẽ mặt'], ['skin', '🙂', 'Da']];
const PRAISE = ['Đẹp quá!', 'Xinh ghê!', 'Tuyệt vời!', 'Mình thích lắm!', 'Lấp lánh quá!'];

/* ---------- Lưu tiến trình ---------- */
const KEY = 'tudocongchua';
const newOutfit = () => ({ skin: 0, hair: 'h1', hairC: 1, dress: null, dressC: null, shoes: null, hat: null, jewel: null, extra: null, paint: null });
const fresh = () => ({ stars: {}, album: [], free: newOutfit(), look: { skin: 0, hair: 'h1', hairC: 1 }, sao: null, buy: {}, mine: [], cat: {}, pal: {}, set: { music: true, sfx: true, voice: true, motion: true } });
let S = fresh();
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* dữ liệu hỏng: chơi lại từ đầu */ }
S.set = { ...fresh().set, ...S.set };
const still = () => document.body.classList.toggle('still', !S.set.motion);
still();
if (S.sao === null) S.sao = Object.values(S.stars).reduce((a, b) => a + b, 0);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch (e) { return false; } };
const owned = it => !it.reward || !!S.stars[it.reward];
const openLevel = n => n === 1 || !!S.stars[n - 1];

/* ---------- Âm thanh ---------- */
let ac, musicTimer, step = 0;
function wake() {
  if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; ac = new C(); }
  if (ac.state !== 'running') ac.resume().catch(() => {});
  if (S.set.music && !musicTimer) startMusic();
}
function tone(f, at = 0, len = .25, vol = .12, type = 'sine') {
  if (!ac) return;
  const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.value = f;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + len);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len + .05);
}
const SFX = {
  tap: () => tone(660, 0, .12, .1), wear: () => [784, 988, 1319].forEach((f, i) => tone(f, i * .07, .3, .1)),
  off: () => tone(392, 0, .18, .1), no: () => { tone(330, 0, .16, .1); tone(294, .12, .2, .1); },
  win: () => [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => tone(f, i * .11, .5, .12, 'triangle')),
  gift: () => [1047, 1319, 1568, 2093].forEach((f, i) => tone(f, i * .08, .5, .09)), snap: () => { tone(1800, 0, .05, .1, 'square'); tone(1200, .07, .06, .1, 'square'); },
};
const sfx = k => S.set.sfx && SFX[k]();
const TUNE = [523, 0, 659, 784, 0, 659, 587, 0, 523, 0, 587, 659, 0, 440, 392, 0, 440, 0, 523, 659, 0, 587, 523, 0, 587, 0, 440, 392, 0, 440, 523, 0];
const BASS = [131, 165, 110, 98, 110, 131, 147, 131];
function startMusic() {
  musicTimer = setInterval(() => {
    if (!ac || ac.state !== 'running') return;
    const f = TUNE[step % 32];
    if (f) tone(f, 0, .7, .035, 'triangle');
    if (step % 4 === 0) tone(BASS[(step / 4) % 8] * 2, 0, 1.2, .03);
    step++;
  }, 300);
}
function stopMusic() { clearInterval(musicTimer); musicTimer = 0; }
document.addEventListener('pointerup', wake);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { stopMusic(); window.speechSynthesis?.cancel(); ac?.suspend(); } else if (ac) wake();
});
function say(t) { // chỉ đọc khi máy có giọng tiếng Việt (iPhone có sẵn)
  const sy = window.speechSynthesis;
  if (!sy || !S.set.voice) return;
  const v = sy.getVoices().find(x => /^vi/i.test(x.lang));
  sy.cancel();
  if (!v) return;
  const u = new SpeechSynthesisUtterance(t);
  u.voice = v; u.lang = v.lang; u.rate = .95; u.pitch = 1.25;
  sy.speak(u);
}
window.speechSynthesis?.getVoices();

/* ---------- Khung chung ---------- */
let token = 0; // đổi màn hình thì hủy các hẹn giờ cũ
function show(html, cls) { token++; clearGhost(); app.className = cls; app.innerHTML = html; }
const later = (f, ms) => { const t = token; setTimeout(() => t === token && f(), ms); };
const btn = (id, icon, label, cls = '') => `<button id="${id}" class="rb ${cls}" aria-label="${label}">${icon}</button>`;
const starRow = n => `<span class="stars">${[1, 2, 3].map(i => `<i class="${i <= n ? 'on' : ''}">★</i>`).join('')}</span>`;
const on = (sel, f) => $$(sel).forEach(b => b.addEventListener('click', e => { sfx('tap'); f(b, e); }));
function modal(html) {
  const m = document.createElement('div');
  m.className = 'modal'; m.innerHTML = `<div class="card">${html}</div>`;
  app.append(m);
  return m;
}
function popW(w) { w.classList.remove('pop'); void w.offsetWidth; w.classList.add('pop'); }
function confetti() {
  const box = document.createElement('div'); box.className = 'confetti';
  const cs = ['#ff6fa5', '#ffd84d', '#6fc3ff', '#7ddc9a', '#c9a2ff'];
  box.innerHTML = Array.from({ length: 46 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${cs[i % 5]};animation-delay:${Math.random() * 1.8}s;animation-duration:${2.2 + Math.random() * 1.8}s"></i>`).join('');
  app.append(box);
}

/* ---------- Trang chủ ---------- */
function home() {
  const o = { ...newOutfit(), ...S.look, dress: S.stars[6] ? 'd11' : 'd2', shoes: 's2', hat: 'c1' };
  show(`${scene('room')}<h1 class="logo"><span>Tủ Đồ</span><b>Công Chúa</b></h1>
    ${btn('cfg', '⚙️', 'Cài đặt cho phụ huynh', 'tr')}
    <div class="hero">${princess(o)}${cat()}</div>
    <div class="menu"><div class="row"><button id="play" class="big pink">▶ Chơi</button><button id="grp" class="big gold">👭 Bạn bè</button></div>
    <div class="six">${[['free', '👗', 'Tự do'], ['gam', '🎮', 'Trò chơi'], ['des', '🎨', 'Thiết kế'], ['mbg', '🐱', 'Mèo Bông'], ['shp', '🛍️', 'Tiệm'], ['alb', '📷', 'Album']].map(b => `<button id="${b[0]}"><i>${b[1]}</i>${b[2]}</button>`).join('')}</div></div>`, 'home');
  on('#play', map); on('#grp', group); on('#free', () => dress(null)); on('#alb', album); on('#cfg', gate);
  on('#gam', games); on('#des', designer); on('#mbg', catRoom); on('#shp', shop);
  $('.hero').addEventListener('click', e => { const r = $('.hero').getBoundingClientRect(), k = $('.hero .pr'); k.classList.add('happy'); popW(k.parentNode); sparkle($('.hero'), e.clientX - r.left, e.clientY - r.top); sfx('wear'); say('Chào bạn! Mình chơi nhé!'); later(() => k.classList.remove('happy'), 900); });
}

/* ---------- Bản đồ ---------- */
function map() {
  show(`${scene('tea')}<header>${btn('back', '🏠', 'Trang chủ')}<h2>Bản đồ lễ hội</h2><span class="total">⭐ <b>${S.sao}</b></span></header>
    <div class="map"><button class="lvr"><i>🎲</i><span><b>Lời nhờ bất ngờ</b>Mỗi lần một yêu cầu khác nhau</span></button>${LEVELS.map(l => `<button class="lv ${openLevel(l.n) ? '' : 'lock'}" data-n="${l.n}"><span class="pic">${scene(l.bg, true)}<em>${openLevel(l.n) ? l.icon : '🔒'}</em></span><b>${l.n}. ${l.name}</b>${starRow(S.stars[l.n] || 0)}</button>`).join('')}</div>`, 'mapscr');
  on('#back', home);
  on('.lvr', () => dress(surprise()));
  on('.lv', b => {
    const l = LEVELS[b.dataset.n - 1];
    if (openLevel(l.n)) return dress(l);
    shake(b); sfx('no'); say('Bạn chơi màn trước đã nhé!');
  });
}
function shake(b) { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); }

/* ---------- Phòng thay đồ ---------- */
let L, O, tab, hinting, bgi, drawn = 0;
const FREE_BG = ['room', 'tea', 'forest', 'tet', 'snow', 'sea', 'ball', 'school', 'moon', 'party', 'noel', 'rain', 'theatre'];
const has = (id, tag) => !!id && (byId[id].tags || []).includes(tag);
const dressOk = l => has(O.dress, l.tag) || (l.tag === 'sea' && !!O.dress && BLUE.includes(O.dressC?.split('|')[0]));
const accOk = l => l.acc ? has(O[l.acc], l.tag) : ['shoes', 'hat', 'jewel', 'extra'].some(s => has(O[s], l.tag));

/* Bạn bè có bộ đồ riêng, lần đầu gặp đã mặc sẵn */
const PAL0 = { 1: { dress: 'd15', shoes: 's1', hat: 'c7' }, 2: { dress: 'd20', shoes: 's1' } };
const wearing = i => i ? { ...newOutfit(), ...(S.pal[i] || PAL0[i]), who: i } : { ...newOutfit(), ...S.free };
const keepWear = o => { if (o.who) S.pal[o.who] = o; else S.free = o; };

function dress(level, who = 0, from) { // from = 'group' thì quay về màn Bạn bè; số = giữ cảnh nền đang chọn
  L = level; hinting = false; tab = 'dress'; bgi = typeof from === 'number' ? from : 0;
  const group1 = from === 'group';
  O = !L ? wearing(who) : L.who ? { ...newOutfit(), who: L.who } : { ...newOutfit(), ...S.look };
  show(`<div class="stage">${scene(L ? L.bg : FREE_BG[bgi])}
      <header>${btn('back', '⬅️', 'Quay lại')}${L ? `<button id="bub" class="bubble ${L.rules ? 'tall' : ''}"><span>${L.ask}</span><b>${L.rules ? L.rules.map(r => `<i class="chip">${r.icon}</i>`).join('') : L.want}</b></button>` : `<h2>${O.who || group1 ? WHO[who].name : 'Tự do'}</h2>`}
      ${L ? `<button id="hint" class="hint" aria-label="Mèo Bông gợi ý">${cat()}</button>` : btn('bgb', '🖼️', 'Đổi cảnh')}</header>
      <div class="who"></div><div class="sw"></div>${L || group1 ? '' : `<div class="pals">${WHO.map((w, i) => `<button data-w="${i}" class="${i === who ? 'on' : ''}" aria-label="Thay đồ cho ${w.name}">${face(i)}</button>`).join('')}</div>`}
      <div class="left">${btn('clr', '🔄', 'Mặc lại từ đầu')}</div>
      <button id="done" class="done" aria-label="${L || group1 ? 'Xong' : 'Chụp ảnh'}">${L || group1 ? '✔' : '📷'}<small>${L || group1 ? 'Xong' : 'Chụp'}</small></button></div>
    <div class="panel"><nav>${TABS.filter(t => !O.who || (t[0] !== 'hair' && t[0] !== 'skin')).map(t => `<button data-t="${t[0]}" aria-label="${t[2]}"><span>${t[1]}</span><small>${t[2]}</small></button>`).join('')}</nav><div class="tray"></div></div>`, 'dress');
  $('.tray').addEventListener('wheel', e => { if (!e.deltaX) e.currentTarget.scrollLeft += e.deltaY; }, { passive: true });
  on('#back', () => L ? map() : group1 ? group() : home());
  on('.pals button', b => +b.dataset.w !== who && dress(null, +b.dataset.w, bgi));
  on('#clr', () => { O = { ...newOutfit(), ...(O.who ? { who: O.who } : { skin: O.skin, hair: O.hair, hairC: O.hairC }) }; changed(); });
  on('nav button', b => { tab = b.dataset.t; tray(); });
  on('#done', () => L ? finish() : group1 ? group() : snap());
  if (L) {
    on('#bub', () => say(L.ask));
    on('#hint', () => {
      hinting = true;
      const r = L.rules?.find(r => !r.ok(O));
      if (L.rules) { if (r) tab = r.slot; say(r ? 'Bạn thử món có ngôi sao nhé!' : 'Đủ hết rồi! Bấm Xong nhé!'); return tray(); }
      if (L.tag) tab = !dressOk(L) ? 'dress' : !accOk(L) ? (L.acc || ['hat', 'jewel', 'shoes'].find(s => ITEMS.some(i => i.slot === s && owned(i) && has(i.id, L.tag)))) : tab;
      say(L.tag ? 'Bạn thử món có ngôi sao nhé!' : 'Bạn thích gì cứ chọn nhé!'); tray();
    });
    later(() => say(L.ask), 400);
  } else on('#bgb', () => { bgi = (bgi + 1) % FREE_BG.length; $('.stage .bg').outerHTML = scene(FREE_BG[bgi]); });
  $('.stage').addEventListener('click', e => { if (e.target.closest('button')) return; const w = $('.who'), r = w.getBoundingClientRect(), k = $('.pr', w); popW(w); sparkle(w, e.clientX - r.left, e.clientY - r.top, 8, ['💖', '✨', '🌸']); sfx('wear'); if (O.dress) say(pickOf(PRAISE)); k?.classList.add('happy'); later(() => k?.classList.remove('happy'), 900); });
  draw(); tray();
}
function draw(pop) {
  const t = token, n = ++drawn, html = princess(O);
  ready(O).then(() => { // tải xong ảnh mới thay hình để không bị nháy
    if (t !== token || n !== drawn) return;
    $('.who').innerHTML = html.replace(/<image data-k="([^"]+)" (href="[^"]*")? /g, (m, k) => `<image data-k="${k}" href="${done.get(k) || ''}" `);
    if (pop) popW($('.who'));
  });
  const now = O.dressC?.split('|')[0];
  const col = tab === 'hair' ? hairColors() : tab === 'dress' && byId[O.dress]?.tint ? dressColors().map(c => [c, c]) : [];
  $('.sw').innerHTML = col.map(([c, v], i) => `<button style="background:${c}" class="${(tab === 'hair' ? O.hairC : now) === v ? 'on' : ''}" data-i="${i}" aria-label="Màu ${i + 1}"></button>`).join('');
  $('.sw').classList.toggle('many', col.length > 6);
  on('.sw button', b => { const v = col[+b.dataset.i][1]; if (tab === 'hair') O.hairC = v; else O.dressC = now === v ? null : v; changed(); if (tab === 'hair') tray(true); });
}
function changed() {
  if (!O.who) S.look = { skin: O.skin, hair: O.hair, hairC: O.hairC };
  if (!L) keepWear(O);
  save(); draw(true); mark();
}
function mark() {
  $$('.tray button').forEach(b => b.classList.toggle('on', b.dataset.m ? O.dress === S.mine[b.dataset.m].d && O.dressC === S.mine[b.dataset.m].c : tab === 'skin' ? O.skin === +b.dataset.s : tab === 'paint' ? O.paint === b.dataset.p : O[tab] === b.dataset.id && !(tab === 'dress' && O.dressC?.includes('|'))));
  if (L?.rules) $$('.chip').forEach((c, i) => c.classList.toggle('ok', L.rules[i].ok(O)));
}
const isTip = i => { if (!hinting || !L || !owned(i)) return false; const r = L.rules?.find(r => r.slot === i.slot); return L.rules ? !!r && !r.ok(O) && r.tip(i) : !!L.tag && has(i.id, L.tag); };
function tray(keep) {
  const T = $('.tray'), x = T.scrollLeft;
  $$('nav button').forEach(b => b.classList.toggle('on', b.dataset.t === tab));
  T.innerHTML = tab === 'skin'
    ? SKINS.map((c, i) => `<button class="it" data-s="${i}" aria-label="Màu da ${i + 1}"><span class="skin" style="background:${c}"></span></button>`).join('')
    : tab === 'paint' ? Object.entries(PAINT).map(([k, [n, d]]) => `<button class="it" data-p="${k}" aria-label="${n}"><svg viewBox="${k === 'p5' ? '440 480 272 140' : '-34 -34 68 68'}">${k === 'p5' ? facePaint({ paint: k }) : d}</svg></button>`).join('')
    : (tab === 'dress' ? S.mine.map((m, i) => `<button class="it mine" data-m="${i}" aria-label="Váy bé thiết kế ${i + 1}">${mineThumb(m)}</button>`).join('') : '') + ITEMS.filter(i => i.slot === tab).map(i => `<button class="it ${owned(i) ? '' : 'lock'} ${isTip(i) ? 'tip' : ''}" data-id="${i.id}" aria-label="${i.name}">${thumb(i, O)}${owned(i) ? '' : `<em>🎁 ${i.reward}</em>`}</button>`).join('');
  T.scrollLeft = keep ? x : 0;
  if (tab === 'skin') on('.tray button', b => { O.skin = +b.dataset.s; changed(); });
  else if (tab === 'paint') on('.tray button', b => { O.paint = O.paint === b.dataset.p ? null : b.dataset.p; changed(); if (O.paint) glitter('paint'); });
  else {
    $$('.tray button[data-id]').forEach(bindItem);
    on('.tray .mine', b => { const m = S.mine[b.dataset.m]; if (O.dress === m.d && O.dressC === m.c) O.dress = O.dressC = null; else { O.dress = m.d; O.dressC = m.c; glitter('dress'); } changed(); });
  }
  mark(); draw();
  if (hinting && !keep) $('.tray .tip')?.scrollIntoView({ inline: 'center', block: 'nearest' });
}
const SPOT = { hair: .16, hat: .1, paint: .3, jewel: .38, extra: .5, dress: .56, shoes: .92 };
const glitter = slot => { const w = $('.who'); sparkle(w, w.clientWidth / 2, w.clientHeight * SPOT[slot], 10); };
function pick(it, b, force) {
  if (!owned(it)) {
    shake(b); sfx('no'); say(`Chơi xong màn ${LEVELS[it.reward - 1].name} để nhận món này nhé!`);
    return;
  }
  if (O[it.slot] === it.id) {
    if (force || it.slot === 'hair') return;
    O[it.slot] = null; sfx('off');
  } else { O[it.slot] = it.id; if (it.slot === 'dress') O.dressC = null; sfx('wear'); glitter(it.slot); if (Math.random() < .3) say(PRAISE[Math.random() * PRAISE.length | 0]); }
  changed();
}
/* Chạm để mặc hoặc kéo món đồ lên người công chúa */
let ghost;
function clearGhost() { ghost?.remove(); ghost = null; }
function bindItem(b) {
  const it = byId[b.dataset.id];
  let s = null, dragged = false;
  b.addEventListener('pointerdown', e => { s = { x: e.clientX, y: e.clientY, id: e.pointerId }; dragged = false; b.setPointerCapture(e.pointerId); });
  b.addEventListener('pointermove', e => {
    if (!s || e.pointerId !== s.id || !owned(it)) return;
    if (!ghost && !dragged && Math.hypot(e.clientX - s.x, e.clientY - s.y) > 14) {
      dragged = true;
      ghost = document.createElement('div'); ghost.className = 'ghost'; ghost.innerHTML = thumb(it, O); document.body.append(ghost);
    }
    if (ghost) ghost.style.transform = `translate(${e.clientX - 60}px,${e.clientY - 80}px)`;
  });
  b.addEventListener('pointerup', e => {
    if (ghost) {
      const r = $('.stage').getBoundingClientRect();
      clearGhost();
      if (e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom) pick(it, b, true);
    }
    s = null;
  });
  b.addEventListener('pointercancel', () => { clearGhost(); s = null; });
  b.addEventListener('dragstart', e => e.preventDefault());
  b.addEventListener('click', () => { if (dragged) { dragged = false; return; } pick(it, b); });
}

/* ---------- Trình diễn ---------- */
function finish() {
  if (!O.dress) { tab = 'dress'; tray(); sfx('no'); say('Bạn chọn váy cho mình đã nhé!'); shake($('nav button[data-t=dress]')); return; }
  const n = L.rules ? Math.max(1, L.rules.filter(r => r.ok(O)).length) : !L.tag || (dressOk(L) && accOk(L)) ? 3 : 2;
  const first = L.n && !S.stars[L.n], level = L, outfit = { ...O };
  if (L.n) S.stars[L.n] = Math.max(n, S.stars[L.n] || 0);
  earn(n);
  show(`${scene(L.bg)}<div class="curtain"><i></i><i></i></div><div class="who twirl">${princess(O)}</div>${cat()}
    <div class="result"><div class="bigstars">${[1, 2, 3].map(i => `<i class="${i <= n ? 'on' : ''}" style="animation-delay:${1.6 + i * .35}s">★</i>`).join('')}</div>
    <p>${n === 3 ? 'Tuyệt vời! Cảm ơn bạn nhé!' : level.hint}</p><div class="row"></div></div>`, 'showtime');
  const row = $('.row');
  const buttons = () => {
    row.innerHTML = `<button id="photo" class="big gold">📷</button><button id="again" class="big blue">👗</button><button id="next" class="big pink">▶</button>`;
    ['Lưu vào album', 'Chơi lại màn này', 'Tiếp tục'].forEach((t, i) => row.children[i].setAttribute('aria-label', t));
    on('#photo', b => { if (addPhoto(outfit, level.bg)) { b.textContent = '✅'; b.disabled = true; } });
    on('#again', () => dress(level)); on('#next', () => level.n ? map() : dress(surprise()));
  };
  later(() => { $('.who .pr')?.classList.add('happy'); later(() => $('.who .pr')?.classList.remove('happy'), 1600); const w = $('.who'); sparkle(w, w.clientWidth / 2, w.clientHeight * .45, 18); sfx('win'); confetti(); say(n === 3 ? 'Tuyệt vời! Cảm ơn bạn nhé!' : level.hint); }, 1500);
  later(() => {
    if (!first) return buttons();
    row.innerHTML = `<button id="gift" class="gift" aria-label="Mở quà">🎁</button>`;
    on('#gift', () => {
      const m = modal(`<h3>Quà tặng bạn!</h3><div class="gifts">${level.reward.map(id => `<div>${thumb(byId[id], O)}<b>${byId[id].name}</b></div>`).join('')}</div><button class="big pink ok">Thích quá!</button>`);
      sfx('gift'); say('Quà tặng bạn: ' + level.reward.map(id => byId[id].name).join(' và '));
      $('.ok', m).onclick = () => { sfx('tap'); m.remove(); buttons(); };
    });
  }, 3200);
}

/* ---------- Album ---------- */
function addPhoto(o, bg) { // o là một bộ đồ, hoặc ba bộ nếu chụp chung
  sfx('snap');
  const f = document.createElement('div'); f.className = 'flash'; app.append(f); setTimeout(() => f.remove(), 500);
  const old = S.album;
  S.album = [{ ...(Array.isArray(o) ? { g: o.map(x => ({ ...x })) } : { o: { ...o } }), bg }, ...old].slice(0, 30);
  if (save()) return true;
  S.album = old; return false;
}
function snap() {
  if (!addPhoto(O, FREE_BG[bgi])) return;
  const d = $('#done'); d.classList.add('ok'); say('Đã lưu vào album!'); later(() => d.classList.remove('ok'), 900);
}
const people = (p, small) => p.g ? trio(p.g, small) : princess(p.o, small);
const photo = (p, small) => scene(p.bg, small) + people(p, small) + deco(p);
function album() {
  show(`<header>${btn('back', '🏠', 'Trang chủ')}<h2>Album của bé</h2><span></span></header>
    <div class="album">${S.album.map((p, i) => `<button class="ph" data-i="${i}" aria-label="Ảnh ${i + 1}">${photo(p, true)}</button>`).join('') || `<div class="empty">${cat()}<p>Chưa có ảnh nào.<br>Bấm 📷 khi công chúa đã mặc đẹp nhé!</p></div>`}</div>`, 'albscr');
  on('#back', home);
  on('.ph', b => {
    const i = +b.dataset.i;
    const m = modal(`<div class="ph full">${photo(S.album[i])}</div><div class="row"><button class="big blue del" aria-label="Xóa ảnh">🗑️</button><button class="big gold dec">🎨 Trang trí</button><button class="big pink ok" aria-label="Đóng">✔</button></div>`);
    $('.ok', m).onclick = () => m.remove(); $('.dec', m).onclick = () => { sfx('tap'); decorate(i); };
    $('.del', m).onclick = e => { // bấm hai lần mới xóa
      const d = e.currentTarget;
      if (!d.dataset.sure) { d.dataset.sure = 1; d.textContent = 'Xóa?'; return; }
      S.album.splice(i, 1); save(); album();
    };
  });
}

/* ---------- Khóa phụ huynh và cài đặt ---------- */
function gate() {
  const a = 3 + (Math.random() * 6 | 0), b = 4 + (Math.random() * 5 | 0);
  const m = modal(`<h3>Dành cho phụ huynh</h3><p>${a} × ${b} = ?</p><input inputmode="numeric" maxlength="3" autocomplete="off" aria-label="Kết quả"><div class="row"><button class="big blue no">Đóng</button><button class="big pink ok">Vào</button></div>`);
  const go = () => { if (+$('input', m).value === a * b) { m.remove(); settings(); } else { $('input', m).value = ''; shake($('.card', m)); } };
  $('.no', m).onclick = () => m.remove(); $('.ok', m).onclick = go;
  $('input', m).onkeydown = e => e.key === 'Enter' && go();
}
function settings() {
  const row = (k, t) => `<label><span>${t}</span><input type="checkbox" data-k="${k}" ${S.set[k] ? 'checked' : ''}></label>`;
  const m = modal(`<h3>Cài đặt</h3>${row('music', '🎵 Nhạc nền')}${row('sfx', '🔔 Hiệu ứng')}${row('voice', '💬 Giọng đọc')}${row('motion', '🎬 Hình chuyển động')}<button class="rst">Xóa tiến trình, chơi lại từ đầu</button><button class="big pink ok">Xong</button>`);
  $$('input', m).forEach(i => i.onchange = () => {
    S.set[i.dataset.k] = i.checked; save();
    still(); if (i.dataset.k === 'music') { stopMusic(); wake(); }
    if (i.dataset.k === 'voice' && !i.checked) window.speechSynthesis?.cancel();
  });
  $('.rst', m).onclick = e => {
    const d = e.currentTarget;
    if (!d.dataset.sure) { d.dataset.sure = 1; d.textContent = 'Bấm lần nữa để xóa hết sao và album'; return; }
    S = { ...fresh(), set: S.set }; save(); home();
  };
  $('.ok', m).onclick = () => m.remove();
}

document.addEventListener('gesturestart', e => e.preventDefault());
document.addEventListener('contextmenu', e => e.preventDefault());
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
home();
