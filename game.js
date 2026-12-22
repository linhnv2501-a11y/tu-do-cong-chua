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
];
const TABS = [['hair', '💇‍♀️', 'Tóc'], ['dress', '👗', 'Váy'], ['shoes', '👟', 'Giày'], ['hat', '👑', 'Mũ'], ['jewel', '💎', 'Vòng'], ['extra', '🧚', 'Phép'], ['skin', '🙂', 'Màu da']];
const PRAISE = ['Đẹp quá!', 'Xinh ghê!', 'Tuyệt vời!', 'Mình thích lắm!', 'Lấp lánh quá!'];

/* ---------- Lưu tiến trình ---------- */
const KEY = 'tudocongchua';
const newOutfit = () => ({ skin: 0, hair: 'h1', hairC: 1, dress: null, dressC: null, shoes: null, hat: null, jewel: null, extra: null });
const fresh = () => ({ stars: {}, album: [], free: newOutfit(), look: { skin: 0, hair: 'h1', hairC: 1 }, set: { music: true, sfx: true, voice: true } });
let S = fresh();
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* dữ liệu hỏng: chơi lại từ đầu */ }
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
    <div class="hero">${princess(o)}${CAT}</div>
    <div class="menu"><button id="play" class="big pink">▶ Chơi</button>
    <div><button id="free" class="big blue">👗 Tự do</button><button id="alb" class="big gold">📷 Album</button></div></div>`, 'home');
  on('#play', map); on('#free', () => dress(null)); on('#alb', album); on('#cfg', gate);
}

/* ---------- Bản đồ ---------- */
function map() {
  show(`${scene('tea')}<header>${btn('back', '🏠', 'Trang chủ')}<h2>Bản đồ lễ hội</h2><span class="total">⭐ ${Object.values(S.stars).reduce((a, b) => a + b, 0)}</span></header>
    <div class="map">${LEVELS.map(l => `<button class="lv ${openLevel(l.n) ? '' : 'lock'}" data-n="${l.n}"><span class="pic">${scene(l.bg, true)}<em>${openLevel(l.n) ? l.icon : '🔒'}</em></span><b>${l.n}. ${l.name}</b>${starRow(S.stars[l.n] || 0)}</button>`).join('')}</div>`, 'mapscr');
  on('#back', home);
  on('.lv', b => {
    const l = LEVELS[b.dataset.n - 1];
    if (openLevel(l.n)) return dress(l);
    shake(b); sfx('no'); say('Bạn chơi màn trước đã nhé!');
  });
}
function shake(b) { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); }

/* ---------- Phòng thay đồ ---------- */
let L, O, tab, hinting, bgi, drawn = 0;
const FREE_BG = ['room', 'tea', 'forest', 'tet', 'snow', 'sea', 'ball'];
const has = (id, tag) => !!id && (byId[id].tags || []).includes(tag);
const dressOk = l => has(O.dress, l.tag) || (l.tag === 'sea' && !!O.dress && BLUE.includes(O.dressC));
const accOk = l => l.acc ? has(O[l.acc], l.tag) : ['shoes', 'hat', 'jewel', 'extra'].some(s => has(O[s], l.tag));

function dress(level) {
  L = level; hinting = false; tab = 'dress'; bgi = 0;
  O = L ? { ...newOutfit(), ...S.look } : { ...newOutfit(), ...S.free };
  show(`<div class="stage">${scene(L ? L.bg : 'room')}
      <header>${btn('back', '⬅️', 'Quay lại')}${L ? `<button id="bub" class="bubble"><span>${L.ask}</span><b>${L.want}</b></button>` : '<h2>Tự do</h2>'}
      ${L ? `<button id="hint" class="hint" aria-label="Mèo Bông gợi ý">${CAT}</button>` : btn('bgb', '🖼️', 'Đổi cảnh')}</header>
      <div class="who"></div><div class="sw"></div>
      <div class="left">${btn('clr', '🔄', 'Mặc lại từ đầu')}</div>
      <button id="done" class="done" aria-label="${L ? 'Xong' : 'Chụp ảnh'}">${L ? '✔' : '📷'}<small>${L ? 'Xong' : 'Chụp'}</small></button></div>
    <div class="panel"><nav>${TABS.map(t => `<button data-t="${t[0]}" aria-label="${t[2]}"><span>${t[1]}</span><small>${t[2]}</small></button>`).join('')}</nav><div class="tray"></div></div>`, 'dress');
  $('.tray').addEventListener('wheel', e => { if (!e.deltaX) e.currentTarget.scrollLeft += e.deltaY; }, { passive: true });
  on('#back', () => L ? map() : home());
  on('#clr', () => { O = { ...newOutfit(), skin: O.skin, hair: O.hair, hairC: O.hairC }; changed(); });
  on('nav button', b => { tab = b.dataset.t; tray(); });
  on('#done', () => L ? finish() : snap());
  if (L) {
    on('#bub', () => say(L.ask));
    on('#hint', () => {
      hinting = true;
      if (L.tag) tab = !dressOk(L) ? 'dress' : !accOk(L) ? (L.acc || ['hat', 'jewel', 'shoes'].find(s => ITEMS.some(i => i.slot === s && owned(i) && has(i.id, L.tag)))) : tab;
      say(L.tag ? 'Bạn thử món có ngôi sao nhé!' : 'Bạn thích gì cứ chọn nhé!'); tray();
    });
    later(() => say(L.ask), 400);
  } else on('#bgb', () => { bgi = (bgi + 1) % FREE_BG.length; $('.stage .bg').outerHTML = scene(FREE_BG[bgi]); });
  draw(); tray();
}
function draw(pop) {
  const t = token, n = ++drawn, html = princess(O);
  ready(O).then(() => { // tải xong ảnh mới thay hình để không bị nháy
    if (t !== token || n !== drawn) return;
    $('.who').innerHTML = html.replace(/<image data-k="([^"]+)" (href="[^"]*")? /g, (m, k) => `<image data-k="${k}" href="${done.get(k) || ''}" `);
    if (pop) $('.who svg').classList.add('pop');
  });
  const col = tab === 'hair' ? HAIR_C : tab === 'dress' && byId[O.dress]?.tint ? DRESS_C : [];
  $('.sw').innerHTML = col.map((c, i) => `<button style="background:${c}" class="${(tab === 'hair' ? O.hairC === i : O.dressC === c) ? 'on' : ''}" data-i="${i}" aria-label="Màu ${i + 1}"></button>`).join('');
  on('.sw button', b => { const i = +b.dataset.i; if (tab === 'hair') O.hairC = i; else O.dressC = O.dressC === DRESS_C[i] ? null : DRESS_C[i]; changed(); if (tab === 'hair') tray(true); });
}
function changed() {
  S.look = { skin: O.skin, hair: O.hair, hairC: O.hairC };
  if (!L) S.free = O;
  save(); draw(true); mark();
}
function mark() {
  $$('.tray button').forEach(b => b.classList.toggle('on', tab === 'skin' ? O.skin === +b.dataset.s : O[tab] === b.dataset.id));
}
function tray(keep) {
  const T = $('.tray'), x = T.scrollLeft;
  $$('nav button').forEach(b => b.classList.toggle('on', b.dataset.t === tab));
  T.innerHTML = tab === 'skin'
    ? SKINS.map((c, i) => `<button class="it" data-s="${i}" aria-label="Màu da ${i + 1}"><span class="skin" style="background:${c}"></span></button>`).join('')
    : ITEMS.filter(i => i.slot === tab).map(i => `<button class="it ${owned(i) ? '' : 'lock'} ${hinting && owned(i) && L && L.tag && has(i.id, L.tag) ? 'tip' : ''}" data-id="${i.id}" aria-label="${i.name}">${thumb(i, O)}${owned(i) ? '' : `<em>🎁 ${i.reward}</em>`}</button>`).join('');
  T.scrollLeft = keep ? x : 0;
  if (tab === 'skin') on('.tray button', b => { O.skin = +b.dataset.s; changed(); });
  else $$('.tray button').forEach(bindItem);
  mark(); draw();
  if (hinting && !keep) $('.tray .tip')?.scrollIntoView({ inline: 'center', block: 'nearest' });
}
function pick(it, b, force) {
  if (!owned(it)) {
    shake(b); sfx('no'); say(`Chơi xong màn ${LEVELS[it.reward - 1].name} để nhận món này nhé!`);
    return;
  }
  if (O[it.slot] === it.id) {
    if (force || it.slot === 'hair') return;
    O[it.slot] = null; sfx('off');
  } else { O[it.slot] = it.id; if (it.slot === 'dress') O.dressC = null; sfx('wear'); if (Math.random() < .3) say(PRAISE[Math.random() * PRAISE.length | 0]); }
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
  const n = !L.tag || (dressOk(L) && accOk(L)) ? 3 : 2;
  const first = !S.stars[L.n], level = L, outfit = { ...O };
  S.stars[L.n] = Math.max(n, S.stars[L.n] || 0); save();
  show(`${scene(L.bg)}<div class="curtain"><i></i><i></i></div><div class="who twirl">${princess(O)}</div>${CAT}
    <div class="result"><div class="bigstars">${[1, 2, 3].map(i => `<i class="${i <= n ? 'on' : ''}" style="animation-delay:${1.6 + i * .35}s">★</i>`).join('')}</div>
    <p>${n === 3 ? 'Tuyệt vời! Cảm ơn bạn nhé!' : level.hint}</p><div class="row"></div></div>`, 'showtime');
  const row = $('.row');
  const buttons = () => {
    row.innerHTML = `<button id="photo" class="big gold">📷</button><button id="again" class="big blue">👗</button><button id="next" class="big pink">▶</button>`;
    ['Lưu vào album', 'Chơi lại màn này', 'Tiếp tục'].forEach((t, i) => row.children[i].setAttribute('aria-label', t));
    on('#photo', b => { if (addPhoto(outfit, level.bg)) { b.textContent = '✅'; b.disabled = true; } });
    on('#again', () => dress(level)); on('#next', map);
  };
  later(() => { sfx('win'); confetti(); say(n === 3 ? 'Tuyệt vời! Cảm ơn bạn nhé!' : level.hint); }, 1500);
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
function addPhoto(o, bg) {
  sfx('snap');
  const f = document.createElement('div'); f.className = 'flash'; app.append(f); setTimeout(() => f.remove(), 500);
  const old = S.album;
  S.album = [{ o: { ...o }, bg }, ...old].slice(0, 30);
  if (save()) return true;
  S.album = old; return false;
}
function snap() {
  if (!addPhoto(O, FREE_BG[bgi])) return;
  const d = $('#done'); d.classList.add('ok'); say('Đã lưu vào album!'); later(() => d.classList.remove('ok'), 900);
}
const photo = (p, small) => scene(p.bg, small) + princess(p.o, small);
function album() {
  show(`<header>${btn('back', '🏠', 'Trang chủ')}<h2>Album của bé</h2><span></span></header>
    <div class="album">${S.album.map((p, i) => `<button class="ph" data-i="${i}" aria-label="Ảnh ${i + 1}">${photo(p, true)}</button>`).join('') || `<div class="empty">${CAT}<p>Chưa có ảnh nào.<br>Bấm 📷 khi công chúa đã mặc đẹp nhé!</p></div>`}</div>`, 'albscr');
  on('#back', home);
  on('.ph', b => {
    const i = +b.dataset.i;
    const m = modal(`<div class="ph full">${photo(S.album[i])}</div><div class="row"><button class="big blue del" aria-label="Xóa ảnh">🗑️</button><button class="big pink ok" aria-label="Đóng">✔</button></div>`);
    $('.ok', m).onclick = () => m.remove();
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
  const m = modal(`<h3>Cài đặt</h3>${row('music', '🎵 Nhạc nền')}${row('sfx', '🔔 Hiệu ứng')}${row('voice', '💬 Giọng đọc')}<button class="rst">Xóa tiến trình, chơi lại từ đầu</button><button class="big pink ok">Xong</button>`);
  $$('input', m).forEach(i => i.onchange = () => {
    S.set[i.dataset.k] = i.checked; save();
    if (i.dataset.k === 'music') { stopMusic(); wake(); }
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
