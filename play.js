'use strict';
/* Lời nhờ bất ngờ, trò chơi nhỏ, tiệm Ngôi Sao, dán hình, thiết kế váy, Mèo Bông */
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const low = s => s[0].toLowerCase() + s.slice(1);
const earn = n => { S.sao += n; save(); };
const purse = () => `<span class="total">⭐ <b>${S.sao}</b></span>`;
const top3 = (title, right = purse()) => `<header>${btn('back', '🏠', 'Trang chủ')}<h2>${title}</h2>${right}</header>`;

/* ---------- Tiệm Ngôi Sao ---------- */
const GOODS = [
  { id: 'g1', k: 'dress', v: '#ff9a76', name: 'Váy màu cam đào', price: 6 },
  { id: 'g2', k: 'dress', v: '#7fe0d0', name: 'Váy màu bạc hà', price: 6 },
  { id: 'g3', k: 'dress', v: '#3d57b8', name: 'Váy màu xanh đêm', price: 9 },
  { id: 'g4', k: 'dress', v: '#f4eef6', name: 'Váy màu trắng ngọc', price: 9 },
  { id: 'g5', k: 'hair', v: 6, name: 'Tóc xanh dương', price: 6 },
  { id: 'g6', k: 'hair', v: 7, name: 'Tóc bạc hà', price: 6 },
  { id: 'g7', k: 'hair', v: 8, name: 'Tóc bạch kim', price: 9 },
  { id: 'g8', k: 'frame', v: 'gold', name: 'Khung hoàng gia', price: 5 },
  { id: 'g9', k: 'frame', v: 'sky', name: 'Khung bầu trời', price: 5 },
  { id: 'g10', k: 'pack', v: '🦄🐰🦋🐬🐥🐞', name: 'Hình dán thú cưng', price: 8 },
  { id: 'g11', k: 'pack', v: '🍓🍭🍩🧁🍦🍉', name: 'Hình dán bánh kẹo', price: 8 },
  { id: 'g12', k: 'pack', v: '🏰🎠🎀👑💍🧸', name: 'Hình dán lâu đài', price: 8 },
];
const got = id => !!S.buy[id];
const goodsOf = k => GOODS.filter(g => g.k === k && got(g.id)).map(g => g.v);
const dressColors = () => [...DRESS_C, ...goodsOf('dress')];
const hairColors = () => HAIR_C.map((c, i) => [c, i]).filter(([, i]) => i < 6 || goodsOf('hair').includes(i));
function goodPic(g) {
  if (g.k === 'dress') return `<svg viewBox="0 0 785 740">${im(art('d1', { dressC: g.v }, true, 'dress'), 0, 0, 785, 740)}</svg>`;
  if (g.k === 'hair') return thumb(byId.h1, { hairC: g.v, skin: 0 });
  if (g.k === 'frame') return `<svg viewBox="0 0 300 400">${frame(g.v)}</svg>`;
  return `<span class="em3">${[...g.v].slice(0, 6).map(e => `<i>${e}</i>`).join('')}</span>`;
}
function shop() {
  show(`${scene('room')}${top3('Tiệm Ngôi Sao')}<div class="shop">${GOODS.map(g => `<button class="good ${got(g.id) ? 'got' : ''}" data-id="${g.id}">${goodPic(g)}<b>${g.name}</b><em>${got(g.id) ? '✔ Đã có' : `⭐ ${g.price}`}</em></button>`).join('')}</div>`, 'shopscr');
  on('#back', home);
  on('.good', b => {
    const g = GOODS.find(x => x.id === b.dataset.id);
    if (got(g.id)) return say('Món này bạn có rồi!');
    if (S.sao < g.price) { shake(b); sfx('no'); return say(`Còn thiếu ${g.price - S.sao} ngôi sao. Mình chơi thêm nhé!`); }
    const m = modal(`<h3>${g.name}</h3><div class="gifts"><div>${goodPic(g)}</div></div><p class="ask">Đổi ${g.price} ⭐ lấy món này nhé?</p><div class="row"><button class="big blue no">Thôi</button><button class="big pink ok">Đổi</button></div>`);
    say(`Đổi ${g.price} ngôi sao lấy ${low(g.name)} nhé?`);
    $('.no', m).onclick = () => m.remove();
    $('.ok', m).onclick = () => { S.sao -= g.price; S.buy[g.id] = 1; save(); shop(); confetti(); sfx('gift'); say('Món mới của bạn đây!'); };
  });
}

/* ---------- Lời nhờ bất ngờ ---------- */
const COLOR_N = ['màu hồng', 'màu đỏ', 'màu vàng', 'màu xanh lá', 'màu xanh dương', 'màu tím'];
const BASE_C = { d1: 0, d2: 5, d3: 1, d4: 4, d5: 1, d6: 2, d7: 4, d8: 0, d10: 4, d12: 0, d13: 4, d15: 0, d16: 1, d17: 2, d18: 0, d19: 3, d20: 2, d21: 5 };
const KINDS = [['flower', 'váy có thật nhiều hoa', '🌸'], ['tet', 'áo dài', '🧧'], ['warm', 'đồ thật ấm', '🧥'], ['sea', 'váy đi thăm biển', '🐚'], ['ball', 'váy dạ hội', '✨'], ['noel', 'đồ Giáng sinh', '🎄'], ['rain', 'áo mưa', '☔'], ['dance', 'váy múa', '🩰'], ['party', 'váy bánh kem', '🎂'], ['moon', 'đồ rước đèn Trung thu', '🏮']];
const colorOf = o => o.dressC ? DRESS_C.indexOf(o.dressC.split('|')[0]) : BASE_C[o.dress] ?? -1;
const small = it => `<span class="mini">${thumb(it, { hairC: 1, skin: 0 })}</span>`;
function surprise() { // công chúa hoặc một người bạn nhờ
  const who = Math.random() < .5 ? 0 : 1 + (Math.random() * 2 | 0);
  let r1;
  if (Math.random() < .55) {
    const c = Math.random() * 6 | 0;
    r1 = { slot: 'dress', text: `mặc đồ ${COLOR_N[c]}`, icon: `<span class="dot" style="background:${DRESS_C[c]}">👗</span>`, ok: o => !!o.dress && colorOf(o) === c, tip: i => BASE_C[i.id] === c || !!i.tint };
  } else {
    const [t, n, e] = pickOf(KINDS);
    r1 = { slot: 'dress', text: `mặc ${n}`, icon: `<span class="dot">${e}</span>`, ok: o => has(o.dress, t), tip: i => has(i.id, t) };
  }
  const one = (slot, verb) => { const it = pickOf(ITEMS.filter(i => i.slot === slot && owned(i) && i.id !== S.look.hair)); return { slot, text: `${it.id === 'j5' ? 'quàng' : verb} ${low(it.name)}`, icon: small(it), ok: o => o[slot] === it.id, tip: i => i.id === it.id }; };
  const [a, b] = shuffle([['hat', 'đội'], ['shoes', 'đi'], ['jewel', 'đeo'], ['extra', 'thêm']]), r2 = who ? one(...a) : one('hair', 'để'), r3 = one(...b);
  return { n: 0, who, name: 'Lời nhờ bất ngờ', bg: pickOf(FREE_BG), rules: [r1, r2, r3], reward: [], ask: `${who ? `Mình là ${WHO[who].name}. ` : ''}Mình muốn ${r1.text}, ${r2.text} và ${r3.text}!`, hint: 'Đẹp quá! Mình vui lắm!' };
}

/* ---------- Nhóm bạn: thay đồ cho từng bạn, mặc đồng bộ, chụp ảnh chung ---------- */
let gbg = 1;
const anyOf = s => pickOf(ITEMS.filter(i => i.slot === s && owned(i)));
function matching() { // cùng một kiểu váy; váy đổi màu được thì mỗi bạn một màu
  const d = anyOf('dress'), fit = s => { const l = ITEMS.filter(i => i.slot === s && owned(i) && i.tags?.some(t => d.tags.includes(t))); return l.length ? pickOf(l).id : null; };
  const same = { dress: d.id, shoes: fit('shoes') || 's1', hat: fit('hat'), jewel: null, extra: null }, c = shuffle(DRESS_C);
  [0, 1, 2].forEach(i => keepWear({ ...wearing(i), ...same, dressC: d.tint ? c[i] : null }));
}
function mixed() { [0, 1, 2].forEach(i => { const d = anyOf('dress'); keepWear({ ...wearing(i), dress: d.id, dressC: d.tint && Math.random() < .5 ? pickOf(DRESS_C) : null, shoes: anyOf('shoes').id, hat: anyOf('hat').id, jewel: null, extra: Math.random() < .4 ? anyOf('extra').id : null }); }); }
function group() {
  if (!S.free.dress) S.free = { ...newOutfit(), ...S.free, dress: 'd1', shoes: S.free.shoes || 's1' };
  show(`<div class="stage">${scene(FREE_BG[gbg])}<header>${btn('back', '🏠', 'Trang chủ')}<h2>Nhóm bạn</h2>${btn('bgb', '🖼️', 'Đổi cảnh')}</header><div class="gang"></div></div>
    <div class="panel gp"><p>Chạm vào một bạn để thay đồ</p><div class="row"><button class="big blue" id="same" aria-label="Mặc đồng bộ">👯 Đồng bộ</button><button class="big pink" id="mix" aria-label="Mặc ngẫu nhiên">🎲 Đổi đồ</button><button class="big gold" id="shot" aria-label="Chụp ảnh chung">📷</button></div></div>`, 'dress grpscr');
  let n = 0;
  const drawG = pop => {
    const g = [0, 1, 2].map(wearing), k = ++n, t = token; g.forEach(o => layers(o));
    Promise.all(g.map(ready)).then(() => {
      if (k !== n || t !== token) return;
      const box = $('.gang'); box.innerHTML = trio(g, false, 'button'); if (pop) popW(box);
      on('.gang button', b => dress(null, +b.dataset.w, 'group'));
    });
  };
  const all = f => () => { f(); save(); sfx('wear'); drawG(true); const b = $('.gang'); sparkle(b, b.clientWidth / 2, b.clientHeight * .6, 16); };
  on('#back', home); on('#same', all(matching)); on('#mix', all(mixed));
  on('#bgb', () => { gbg = (gbg + 1) % FREE_BG.length; $('.stage .bg').outerHTML = scene(FREE_BG[gbg]); });
  on('#shot', b => { if (!addPhoto([0, 1, 2].map(wearing), FREE_BG[gbg])) return; $$('.gang .pr').forEach(p => p.classList.add('happy')); b.textContent = '✅'; say('Cười lên nào! Đã lưu vào album!'); later(() => { b.textContent = '📷'; $$('.gang .pr').forEach(p => p.classList.remove('happy')); }, 1100); });
  drawG(); later(() => say('Chạm vào một bạn để thay đồ nhé!'), 400);
}

/* ---------- Trò chơi nhỏ ---------- */
function games() {
  const G = [['pairs', '🃏', 'Tìm đôi giống nhau', 'Lật hình, tìm hai món giống nhau'], ['shadow', '👤', 'Đoán bóng', 'Bóng này là của món nào?'], ['recall', '🧠', 'Nhớ bộ đồ', 'Nhìn kỹ rồi mặc lại cho đúng']];
  show(`${scene('forest')}${top3('Trò chơi nhỏ')}<div class="games">${G.map(g => `<button class="gm" data-g="${g[0]}"><i>${g[1]}</i><span><b>${g[2]}</b>${g[3]}</span><em>+3 ⭐</em></button>`).join('')}</div>${cat()}`, 'gamescr');
  on('#back', home); on('.gm', b => ({ pairs, shadow, recall })[b.dataset.g]());
}
function won(again) {
  earn(3); confetti(); sfx('win'); say('Giỏi quá! Tặng bạn ba ngôi sao!');
  const m = modal(`<h3>Giỏi quá!</h3><div class="bigstars">${[1, 2, 3].map(i => `<i class="on" style="animation-delay:${i * .25}s">★</i>`).join('')}</div><p class="ask">+3 ⭐</p><div class="row"><button class="big blue bk" aria-label="Về trò chơi">🏠</button><button class="big pink ok">Chơi nữa</button></div>`);
  $('.bk', m).onclick = games; $('.ok', m).onclick = again;
}
const things = n => shuffle(ITEMS.filter(i => i.slot !== 'hair' && i.id !== 'j3')).slice(0, n);
const gameBack = () => on('#back', games);
function pairs() {
  const deck = shuffle(things(6).flatMap(i => [i, i]));
  let open = [], left = 6;
  show(`${scene('tea')}${top3('Tìm đôi')}<div class="deck">${deck.map((i, k) => `<button class="cardx" data-k="${k}" aria-label="Thẻ ${k + 1}"><span><i>💗</i><u>${thumb(i)}</u></span></button>`).join('')}</div>`, 'gamescr'); gameBack();
  later(() => say('Tìm hai món giống nhau nhé!'), 300);
  $$('.cardx').forEach(b => b.addEventListener('click', () => {
    if (open.length > 1 || b.classList.contains('up')) return;
    b.classList.add('up'); sfx('tap'); open.push(b);
    if (open.length < 2) return;
    const [x, y] = open, same = deck[x.dataset.k].id === deck[y.dataset.k].id;
    later(() => {
      if (same) { [x, y].forEach(e => e.classList.add('ok')); sfx('wear'); say(deck[x.dataset.k].name); if (!--left) later(() => won(pairs), 700); } else [x, y].forEach(e => e.classList.remove('up'));
      open = [];
    }, same ? 450 : 950);
  }));
}
function shadow(round = 1, seen = []) {
  if (typeof round !== 'number') round = 1;
  const it = pickOf(ITEMS.filter(i => ['dress', 'hat', 'extra', 'shoes'].includes(i.slot) && !seen.includes(i.id)));
  const opt = shuffle([it, ...shuffle(ITEMS.filter(i => i.slot === it.slot && i !== it)).slice(0, 2)]);
  show(`${scene('ball')}${top3('Đoán bóng', `<span class="total">${round}/5</span>`)}<div class="shade">${thumb(it)}</div><div class="opts">${opt.map(i => `<button class="it" data-id="${i.id}" aria-label="${i.name}">${thumb(i)}</button>`).join('')}</div>`, 'gamescr'); gameBack();
  later(() => say('Bóng này là của món nào?'), 300);
  let end = false;
  $$('.opts .it').forEach(b => b.addEventListener('click', () => {
    if (end) return;
    if (b.dataset.id !== it.id) { shake(b); sfx('no'); b.classList.add('wrong'); return; }
    end = true; $('.shade').classList.add('lit'); b.classList.add('on'); sfx('wear'); say(it.name);
    later(() => round < 5 ? shadow(round + 1, [...seen, it.id]) : won(shadow), 1500);
  }));
}
function recall() {
  const own = s => pickOf(ITEMS.filter(i => i.slot === s && owned(i))).id;
  const goal = { ...newOutfit(), ...S.look, dress: own('dress'), hat: own('hat'), shoes: own('shoes') }, now = { ...goal, dress: null, hat: null, shoes: null };
  const steps = [['hat', 'Mình đội mũ nào nhỉ?'], ['dress', 'Mình mặc đồ nào nhỉ?'], ['shoes', 'Mình đi giày nào nhỉ?']];
  show(`${scene('room')}${top3('Nhớ bộ đồ', '<span></span>')}<div class="who">${princess(goal)}</div><div class="opts"><button class="big pink ok">Mình nhớ rồi!</button></div>`, 'gamescr'); gameBack();
  later(() => say('Bạn nhìn kỹ mình mặc gì nhé!'), 300);
  const put1 = () => ready(now).then(() => { const w = $('.gamescr .who'); if (w) w.innerHTML = princess(now); });
  const ask = k => {
    if (k === 3) { say('Đúng hết rồi!'); return later(() => won(recall), 1000); }
    const [slot, q] = steps[k], opt = shuffle([byId[goal[slot]], ...shuffle(ITEMS.filter(i => i.slot === slot && i.id !== goal[slot])).slice(0, 2)]);
    $('.opts').innerHTML = opt.map(i => `<button class="it" data-id="${i.id}" aria-label="${i.name}">${thumb(i)}</button>`).join(''); say(q);
    let end = false;
    $$('.opts .it').forEach(b => b.addEventListener('click', () => {
      if (end) return;
      if (b.dataset.id !== goal[slot]) { shake(b); b.classList.add('wrong'); return sfx('no'); }
      end = true; b.classList.add('on'); now[slot] = goal[slot]; sfx('wear'); put1(); later(() => ask(k + 1), 900);
    }));
  };
  $('.opts .ok').onclick = () => { sfx('tap'); put1(); ask(0); };
}

/* ---------- Trang trí ảnh ---------- */
const FRAMES = { none: 'Không khung', heart: 'Khung trái tim', flower: 'Khung hoa', star: 'Khung ngôi sao', gold: 'Khung hoàng gia', sky: 'Khung bầu trời' };
const FRAME_D = { heart: ['#ff9cc4', '💖'], flower: ['#a9dd8a', '🌸'], star: ['#8f8bea', '⭐'], gold: ['#e2b23c', '👑'], sky: ['#8ccdf7', '☁️'] };
function frame(k) {
  const f = FRAME_D[k]; if (!f) return '';
  const spots = [[16, 20], [284, 20], [16, 382], [284, 382], [150, 14], [150, 388], [12, 140], [288, 140], [12, 262], [288, 262]];
  return `<rect x="7" y="7" width="286" height="386" rx="14" fill="none" stroke="${f[0]}" stroke-width="15"/><rect x="16" y="16" width="268" height="368" rx="9" fill="none" stroke="#fff" stroke-width="3"/>${spots.map(([x, y]) => `<text x="${x}" y="${y}" font-size="30" text-anchor="middle" dominant-baseline="central">${f[1]}</text>`).join('')}`;
}
const stick = (s, i) => `<text data-i="${i}" x="${s.x}" y="${s.y}" font-size="${s.s}" text-anchor="middle" dominant-baseline="central">${s.e}</text>`;
const deco = p => p.fr || p.st?.length ? `<svg class="deco" viewBox="0 0 300 400" preserveAspectRatio="none">${frame(p.fr)}${(p.st || []).map(stick).join('')}</svg>` : '';
const STICK = '💖⭐🌸✨🎀🌈🎈🦋🌷😊';
function decorate(i) {
  const p = S.album[i]; p.st = p.st || []; p.fr = p.fr || 'none';
  const pack = [...STICK, ...goodsOf('pack').flatMap(v => [...v])], fr = ['none', 'heart', 'flower', 'star', ...goodsOf('frame')];
  let sel = -1, tabx = 'st';
  show(`<header>${btn('back', '⬅️', 'Về album')}<h2>Trang trí ảnh</h2>${btn('okd', '✔', 'Xong', 'go')}</header>
    <div class="edit"><div class="ph full">${scene(p.bg)}${people(p)}<svg class="deco" viewBox="0 0 300 400" preserveAspectRatio="none"></svg></div></div>
    <div class="tools"><button class="big blue" id="les" aria-label="Nhỏ lại">➖</button><button class="big blue" id="mor" aria-label="To lên">➕</button><button class="big gold" id="del" aria-label="Bỏ hình dán">🗑️</button></div>
    <div class="panel"><nav><button data-t="st"><span>🌟</span><small>Hình dán</small></button><button data-t="fr"><span>🖼️</span><small>Khung</small></button></nav><div class="tray"></div></div>`, 'decoscr');
  const D = $('.edit .deco');
  const paintD = () => { D.innerHTML = frame(p.fr) + (p.st[sel] ? `<circle class="ring" cx="${p.st[sel].x}" cy="${p.st[sel].y}" r="${p.st[sel].s * .72}"/>` : '') + p.st.map(stick).join(''); $('.tools').classList.toggle('off', sel < 0); };
  const trayD = () => {
    $$('nav button').forEach(b => b.classList.toggle('on', b.dataset.t === tabx));
    $('.tray').innerHTML = tabx === 'st' ? pack.map(e => `<button class="it emo" data-e="${e}" aria-label="Hình dán ${e}">${e}</button>`).join('') : fr.map(k => `<button class="it ${p.fr === k ? 'on' : ''}" data-f="${k}" aria-label="${FRAMES[k]}">${k === 'none' ? '<span class="emo">🚫</span>' : `<svg viewBox="0 0 300 400">${frame(k)}</svg>`}</button>`).join('');
    on('.tray .it', b => {
      if (b.dataset.f) { p.fr = b.dataset.f; trayD(); } else {
        if (p.st.length >= 20) return say('Ảnh đầy hình dán rồi!');
        p.st.push({ e: b.dataset.e, x: Math.round(rnd(70, 230)), y: Math.round(rnd(70, 330)), s: 46 }); sel = p.st.length - 1; sfx('wear');
      }
      save(); paintD();
    });
  };
  const at = e => { const r = D.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 300, (e.clientY - r.top) / r.height * 400]; };
  let drag = null;
  D.addEventListener('pointerdown', e => {
    const [x, y] = at(e); sel = -1;
    p.st.forEach((s, k) => { if (Math.hypot(s.x - x, s.y - y) < Math.max(24, s.s * .6)) sel = k; });
    if (sel >= 0) { drag = [p.st[sel].x - x, p.st[sel].y - y]; D.setPointerCapture(e.pointerId); }
    paintD();
  });
  D.addEventListener('pointermove', e => { if (!drag) return; const [x, y] = at(e), s = p.st[sel]; s.x = Math.round(Math.min(290, Math.max(10, x + drag[0]))); s.y = Math.round(Math.min(390, Math.max(10, y + drag[1]))); paintD(); });
  const stop = () => { if (drag) save(); drag = null; };
  D.addEventListener('pointerup', stop); D.addEventListener('pointercancel', stop);
  const size = k => { const s = p.st[sel]; if (s) { s.s = Math.min(120, Math.max(24, Math.round(s.s * k))); save(); paintD(); } };
  on('#les', () => size(.82)); on('#mor', () => size(1.22)); on('#del', () => { if (sel >= 0) { p.st.splice(sel, 1); sel = -1; save(); paintD(); } });
  on('nav button', b => { tabx = b.dataset.t; trayD(); });
  on('#back', album); on('#okd', () => { sfx('gift'); album(); });
  paintD(); trayD();
}

/* ---------- Bé thiết kế váy ---------- */
const PATTERNS = [['', 'Trơn'], ['dot', 'Chấm bi'], ['heart', 'Trái tim'], ['star', 'Ngôi sao'], ['flower', 'Bông hoa'], ['stripe', 'Kẻ sọc']];
const mineThumb = m => { const it = byId[m.d]; return `<svg viewBox="0 0 ${it.w} ${it.h}">${im(art(m.d, { dressC: m.c }, true, 'dress'), 0, 0, it.w, it.h)}</svg>`; };
function designer() {
  const M = { d: 'd1', col: DRESS_C[0], pat: 'heart' }, forms = ITEMS.filter(i => i.tint && owned(i));
  const code = () => M.col + (M.pat ? '|' + M.pat : ''), outfit = () => ({ ...newOutfit(), ...S.look, shoes: 's2', dress: M.d, dressC: code() });
  show(`${scene('room')}<header>${btn('back', '🏠', 'Trang chủ')}<h2>Bé thiết kế váy</h2><span></span></header><div class="who"></div>
    <div class="panel des"><div class="line forms">${forms.map(i => `<button class="it" data-d="${i.id}" aria-label="${i.name}">${thumb(i)}</button>`).join('')}</div>
    <div class="line cols">${dressColors().map(c => `<button data-c="${c}" style="background:${c}" aria-label="Màu váy"></button>`).join('')}</div>
    <div class="line pats">${PATTERNS.map(([k, n]) => `<button data-p="${k}"><svg viewBox="0 0 60 60"><rect width="60" height="60" rx="12" fill="#ff8fbf"/>${k ? [[17, 17], [43, 43], [43, 17], [17, 43]].map(([x, y]) => `<g transform="translate(${x} ${y}) scale(.85)" fill="#fff">${PAT_D[k]}</g>`).join('') : ''}</svg><small>${n}</small></button>`).join('')}</div>
    <button class="big pink" id="keep">Cất vào tủ</button></div>`, 'desscr');
  let n = 0;
  const upd = () => {
    const o = outfit(), k = ++n;
    $$('.forms button').forEach(b => b.classList.toggle('on', b.dataset.d === M.d)); $$('.cols button').forEach(b => b.classList.toggle('on', b.dataset.c === M.col)); $$('.pats button').forEach(b => b.classList.toggle('on', b.dataset.p === M.pat));
    layers(o); ready(o).then(() => { const w = $('.desscr .who'); if (w && k === n) { w.innerHTML = princess(o); popW(w); } });
  };
  on('.forms button', b => { M.d = b.dataset.d; upd(); }); on('.cols button', b => { M.col = b.dataset.c; upd(); }); on('.pats button', b => { M.pat = b.dataset.p; upd(); });
  on('#back', home);
  on('#keep', () => {
    const m = { d: M.d, c: code() };
    S.mine = [m, ...S.mine.filter(x => x.d !== m.d || x.c !== m.c)].slice(0, 12); save();
    sfx('gift'); const w = $('.who'); sparkle(w, w.clientWidth / 2, w.clientHeight * .55, 16); say('Váy của bạn đã ở trong tủ!');
    $('#keep').textContent = '✔ Đã cất vào tủ'; later(() => { $('#keep').textContent = 'Cất vào tủ'; }, 1600);
  });
  upd();
}

/* ---------- Mèo Bông ---------- */
const CAT_SLOTS = [['hat', '👒', 'Mũ'], ['neck', '🧣', 'Cổ'], ['back', '🦋', 'Cánh'], ['fur', '🎨', 'Lông']];
const CAT_ITEMS = { hat: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9', 'c10', 'c11'], neck: ['j5'], back: ['x2'] };
const FUR = ['#ffffff', '#ffc98f', '#b9bccb', '#ffc0da', '#cdbcf5', '#b98a6c'];
/* [x giữa, y trên, rộng] trên ảnh mèo 289 x 407 */
const CAT_AT = { c1: [128, -32, 96], c2: [128, -12, 150], c3: [128, -48, 220], c4: [126, -28, 168], c5: [126, -74, 158], c6: [128, -24, 108], c7: [170, -26, 92], c8: [128, -62, 236], c9: [128, -92, 84], c10: [140, -70, 190], c11: [128, -58, 214], j5: [104, 118, 168], x2: [125, 60, 330] };
function catPut(id) {
  if (!CAT_AT[id]) return '';
  const it = byId[id], [x, y, w] = CAT_AT[id], h = w * it.h / it.w;
  const hat = it.slot === 'hat', a = file(id);
  return im(a, x - w / 2, y, w, h, hat ? 'transform="rotate(9 125 60)"' : '');
}
const furry = hex => d => { const T = rgb(hex); for (let i = 0; i < d.length; i += 4) { const mx = Math.max(d[i], d[i + 1], d[i + 2]), mn = Math.min(d[i], d[i + 1], d[i + 2]), k = Math.min(1, Math.max(0, (mn - 95) / 70)) * Math.min(1, Math.max(0, (.34 - (mx - mn) / (mx || 1)) / .1)); for (let j = 0; j < 3; j++) d[i + j] *= 1 - k * (1 - T[j] / 255); } };
function furArt(c) {
  if (!c) return file('cat');
  const key = 'cat_' + c;
  if (!done.has(key) && !jobs.has(key)) { const p = paint('cat', furry(FUR[c]), 1).then(u => { done.set(key, u); $$(`image[data-k="${key}"]`).forEach(e => e.setAttribute('href', u)); }).finally(() => jobs.delete(key)); p.catch(() => {}); jobs.set(key, p); }
  return { key, url: done.get(key) };
}
function cat(o = S.cat) {
  const mix = h => `rgb(${rgb(h).map((v, i) => Math.round(v * [248, 232, 224][i] / 255))})`;
  const u = 'c' + (++_uid), k = !!byId[o.neck];
  const lid = (x, y) => `<g transform="translate(${x} ${y}) rotate(8)"><ellipse rx="19" ry="19" fill="${mix(FUR[o.fur || 0])}"/><path d="M-14 1Q0 13 14 1" fill="none" stroke="#5a4048" stroke-width="3.4" stroke-linecap="round"/></g>`;
  return `<svg class="cat" viewBox="-4 -4 297 415">${k ? `<defs><clipPath id="${u}"><path d="M-4 -4H293V150L202 166Q172 187 122 191 72 187 38 167L-4 150Z"/></clipPath></defs>` : ''}${byId[o.back] ? catPut(o.back) : ''}${im(furArt(o.fur), 0, 0, 289, 407)}${k ? catPut(o.neck) + im(furArt(o.fur), 0, 0, 289, 407, `clip-path="url(#${u})"`) : ''}<g class="lid">${lid(78, 102)}${lid(146, 115)}</g>${byId[o.hat] ? catPut(o.hat) : ''}</svg>`;
}
function catRoom() {
  let t = 'hat';
  show(`${scene('tea')}<header>${btn('back', '🏠', 'Trang chủ')}<h2>Mèo Bông</h2><span></span></header><button class="who catwho" aria-label="Vuốt ve Mèo Bông"></button><div class="panel"><nav>${CAT_SLOTS.map(s => `<button data-t="${s[0]}"><span>${s[1]}</span><small>${s[2]}</small></button>`).join('')}</nav><div class="tray"></div></div>`, 'catscr');
  const drawC = () => { $('.catwho').innerHTML = cat(); };
  const trayC = () => {
    $$('nav button').forEach(b => b.classList.toggle('on', b.dataset.t === t));
    if (t === 'fur') {
      $('.tray').innerHTML = FUR.map((c, i) => `<button class="it ${(S.cat.fur || 0) === i ? 'on' : ''}" data-i="${i}" aria-label="Màu lông ${i + 1}"><span class="skin" style="background:${c};box-shadow:inset 0 0 0 2px #e3c6d5"></span></button>`).join('');
      return on('.tray .it', b => { S.cat.fur = +b.dataset.i; save(); drawC(); trayC(); popW($('.catwho')); });
    }
    $('.tray').innerHTML = CAT_ITEMS[t].map(id => byId[id]).map(i => `<button class="it ${owned(i) ? '' : 'lock'} ${S.cat[t] === i.id ? 'on' : ''}" data-id="${i.id}" aria-label="${i.name}">${thumb(i)}${owned(i) ? '' : `<em>🎁 ${i.reward}</em>`}</button>`).join('');
    $$('.tray .it').forEach(b => b.addEventListener('click', () => {
      const i = byId[b.dataset.id];
      if (!owned(i)) { shake(b); sfx('no'); return say(`Chơi xong màn ${LEVELS[i.reward - 1].name} để nhận món này nhé!`); }
      S.cat[t] = S.cat[t] === i.id ? null : i.id; save(); sfx(S.cat[t] ? 'wear' : 'off');
      const x = $('.tray').scrollLeft; drawC(); trayC(); $('.tray').scrollLeft = x; popW($('.catwho'));
    }));
  };
  on('#back', home); on('nav button', b => { t = b.dataset.t; trayC(); });
  $('.catwho').addEventListener('click', () => { const w = $('.catwho'); popW(w); meow(); sparkle(w, w.clientWidth / 2, w.clientHeight * .4, 10, ['💖', '🐾', '✨']); });
  drawC(); trayC();
}
function meow() {
  if (!S.set.sfx || !ac) return;
  const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter();
  o.type = 'sawtooth'; o.frequency.setValueAtTime(520, t); o.frequency.linearRampToValueAtTime(860, t + .14); o.frequency.linearRampToValueAtTime(480, t + .5);
  f.type = 'bandpass'; f.Q.value = 3; f.frequency.setValueAtTime(900, t); f.frequency.linearRampToValueAtTime(1800, t + .16); f.frequency.linearRampToValueAtTime(800, t + .5);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.16, t + .06); g.gain.exponentialRampToValueAtTime(.0001, t + .55);
  o.connect(f).connect(g).connect(ac.destination); o.start(t); o.stop(t + .6);
}
