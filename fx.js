'use strict';
/* Chuyển động trong cảnh nền: mỗi cảnh có danh sách [kiểu hạt, số lượng].
   Vẽ bằng canvas, tự dừng khi chuyển sang ứng dụng khác. */
const FX = {
  room: [['mote', 16], ['twinkle', 8]],
  tea: [['petal', 12], ['fly', 3], ['mote', 6]],
  forest: [['petal', 6], ['fly', 4], ['bird', 2]],
  tet: [['petal', 22], ['mote', 6]],
  snow: [['flake', 46], ['twinkle', 8]],
  sea: [['ray', 4], ['bubble', 20], ['fish', 5]],
  ball: [['twinkle', 26], ['mote', 16], ['comet', 1]],
  school: [['leaf', 7], ['plane', 2], ['mote', 6]],
  moon: [['lamp', 8], ['glow', 14], ['twinkle', 14]],
  party: [['balloon', 8], ['paper', 22]],
  noel: [['flake', 34], ['light', 14]],
  rain: [['drop', 60], ['ripple', 9]],
  theatre: [['beam', 2], ['mote', 24], ['twinkle', 10]],
};
const PI2 = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), pickOf = a => a[Math.random() * a.length | 0];
const blob = (g, x, y, r, c, a) => { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, PI2); g.fill(); };
const star4 = (g, r) => { g.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * .22 : r, a = i * Math.PI / 4; g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.closePath(); g.fill(); };
const halo = (g, r, c, a) => { const f = g.createRadialGradient(0, 0, 0, 0, 0, r); f.addColorStop(0, c); f.addColorStop(1, c + '00'); g.globalAlpha = a; g.fillStyle = f; g.fillRect(-r, -r, r * 2, r * 2); };
/* new(p, W, H): đặt hạt; draw(g, p, t, dt, W, H): vẽ quanh gốc (p.x, p.y) */
const KIND = {
  petal: { s: [5, 10], c: ['#ffc1d9', '#ff9cc2', '#ffe0ec'], v: [-6, 28], draw(g, p, t) { p.x += Math.sin(t * 1.3 + p.k) * .5; g.rotate(t * p.w + p.k); g.scale(1, .55 + .45 * Math.sin(t * 2 + p.k)); g.globalAlpha = .9; g.fillStyle = p.c; g.beginPath(); g.moveTo(0, -p.s); g.quadraticCurveTo(p.s, -p.s * .3, 0, p.s); g.quadraticCurveTo(-p.s, -p.s * .3, 0, -p.s); g.fill(); } },
  leaf: { s: [6, 10], c: ['#ff5b4a', '#ff8a3c', '#ffb84d'], v: [-10, 32], draw(g, p, t) { KIND.petal.draw(g, p, t); } },
  flake: { s: [1.6, 5], c: ['#ffffff'], v: [-4, 34], draw(g, p, t) { p.x += Math.sin(t + p.k) * .35; blob(g, 0, 0, p.s, p.c, .55 + p.s / 12); } },
  paper: { s: [4, 7], c: ['#ff6fa5', '#ffd84d', '#6fc3ff', '#7ddc9a', '#c9a2ff'], v: [0, 40], draw(g, p, t) { g.rotate(t * p.w * 2 + p.k); g.scale(1, Math.sin(t * 3 + p.k)); g.globalAlpha = .9; g.fillStyle = p.c; g.fillRect(-p.s, -p.s * .6, p.s * 2, p.s * 1.2); } },
  mote: { s: [1.4, 3], c: ['#fff6c8', '#ffffff', '#ffe9a0'], v: [3, -9], draw(g, p, t) { halo(g, p.s * 4, '#fff2b0', .35 + .35 * Math.sin(t * 1.6 + p.k)); } },
  glow: { s: [2, 4], c: ['#ffe27a'], v: [5, -8], draw(g, p, t) { p.x += Math.sin(t * .8 + p.k) * .5; halo(g, p.s * 5, '#ffe67a', Math.max(0, Math.sin(t * 1.4 + p.k))); } },
  twinkle: { s: [4, 9], c: ['#ffffff', '#fff3b8'], v: [0, 0], top: .62, draw(g, p, t) { const a = Math.sin(t * 1.5 + p.k); if (a < 0) return; g.globalAlpha = a; g.fillStyle = p.c; g.rotate(t * .3); star4(g, p.s * (.5 + a / 2)); } },
  light: { s: [3, 5], c: ['#ff5a5a', '#ffd84d', '#5fd68a', '#6fc3ff'], v: [0, 0], top: .75, draw(g, p, t) { halo(g, p.s * 4, p.c, .35 + .5 * Math.max(0, Math.sin(t * 2 + p.k))); } },
  bubble: { s: [4, 13], c: ['#ffffff'], v: [0, -38], draw(g, p, t) { p.x += Math.sin(t * 2 + p.k) * .4; blob(g, 0, 0, p.s, '#dffcff', .22); g.globalAlpha = .75; g.strokeStyle = '#fff'; g.lineWidth = 1.3; g.stroke(); blob(g, -p.s * .35, -p.s * .35, p.s * .22, '#fff', .9); } },
  balloon: { s: [17, 27], c: ['#ff7fae', '#ffd257', '#7fc8ff', '#a68bf0', '#83dba0'], v: [0, -22], draw(g, p, t) { g.rotate(Math.sin(t + p.k) * .1); g.globalAlpha = .92; g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, p.s * 1.2); g.quadraticCurveTo(Math.sin(t * 2 + p.k) * 9, p.s * 2, 0, p.s * 3); g.stroke(); g.fillStyle = p.c; g.beginPath(); g.ellipse(0, 0, p.s, p.s * 1.2, 0, 0, PI2); g.fill(); g.beginPath(); g.moveTo(-4, p.s * 1.32); g.lineTo(0, p.s * 1.15); g.lineTo(4, p.s * 1.32); g.fill(); g.globalAlpha = .55; g.fillStyle = '#fff'; g.beginPath(); g.ellipse(-p.s * .38, -p.s * .5, p.s * .16, p.s * .3, .5, 0, PI2); g.fill(); } },
  lamp: { s: [9, 17], c: ['#ff8a3c', '#ff5f4a', '#ffb13c'], v: [4, -13], draw(g, p, t) { g.rotate(Math.sin(t * .8 + p.k) * .08); halo(g, p.s * 3, '#ffbf5a', .5 + .15 * Math.sin(t * 3 + p.k)); g.globalAlpha = .95; g.fillStyle = p.c; g.beginPath(); g.moveTo(-p.s * .75, -p.s); g.lineTo(p.s * .75, -p.s); g.lineTo(p.s * .55, p.s); g.lineTo(-p.s * .55, p.s); g.fill(); halo(g, p.s, '#fff3b0', .9); } },
  fly: { s: [8, 13], c: ['#ff8ec4', '#8fb8ff', '#ffc94d', '#b58bff'], free: true, draw(g, p, t, W, H) { p.x = W * (.5 + .46 * Math.sin(t * .11 * p.q + p.k)); p.y = H * (.36 + .22 * Math.sin(t * .23 * p.q + p.k * 2)) + Math.sin(t * 3 + p.k) * 7; g.translate(p.x, p.y); g.rotate(Math.sin(t + p.k) * .4); const w = .25 + .75 * Math.abs(Math.sin(t * 8 + p.k)); g.globalAlpha = .95; g.fillStyle = p.c; for (const f of [-1, 1]) { g.save(); g.scale(f * w, 1); g.beginPath(); g.ellipse(p.s * .65, -p.s * .4, p.s * .7, p.s * .5, -.6, 0, PI2); g.ellipse(p.s * .5, p.s * .4, p.s * .45, p.s * .38, .6, 0, PI2); g.fill(); g.restore(); } g.fillStyle = '#5b3a55'; g.fillRect(-1.2, -p.s * .7, 2.4, p.s * 1.4); } },
  bird: { s: [7, 11], c: ['#ffffff'], free: true, draw(g, p, t, W, H) { const L = W + 160, x = (t * 26 * p.q + p.k * 200) % L - 80; g.translate(x, H * (.1 + .05 * p.k / 3) + Math.sin(t + p.k) * 9); const f = Math.sin(t * 6 + p.k) * p.s * .8; g.globalAlpha = .95; g.strokeStyle = '#fff'; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(-p.s * 1.5, -f); g.quadraticCurveTo(-p.s * .5, -p.s * .5, 0, 0); g.quadraticCurveTo(p.s * .5, -p.s * .5, p.s * 1.5, -f); g.stroke(); } },
  plane: { s: [12, 17], c: ['#ffffff'], free: true, draw(g, p, t, W, H) { const L = W + 260, x = (t * 34 * p.q + p.k * 170) % L - 130; g.translate(x, H * (.16 + .04 * p.k) + Math.sin(t * .9 + p.k) * 24); g.rotate(Math.cos(t * .9 + p.k) * .25); g.globalAlpha = .97; g.fillStyle = '#fff'; g.beginPath(); g.moveTo(p.s * 1.5, 0); g.lineTo(-p.s, -p.s * .8); g.lineTo(-p.s * .5, 0); g.fill(); g.fillStyle = '#cfdcf2'; g.beginPath(); g.moveTo(p.s * 1.5, 0); g.lineTo(-p.s * .5, 0); g.lineTo(-p.s * .7, p.s * .6); g.fill(); } },
  fish: { s: [9, 16], c: ['#ff9d4a', '#ffd84d', '#ff7fae', '#7f8cff'], free: true, draw(g, p, t, W, H) { const L = W + 200, m = p.k > 3 ? -1 : 1, x = (t * 22 * p.q + p.k * 150) % L - 100; g.translate(m > 0 ? x : W - x, H * (.14 + .07 * p.k) + Math.sin(t * 1.2 + p.k) * 10); g.scale(m, 1); g.globalAlpha = .92; g.fillStyle = p.c; const f = Math.sin(t * 9 + p.k) * p.s * .3; g.beginPath(); g.moveTo(-p.s * .7, 0); g.lineTo(-p.s * 1.7, -p.s * .6 + f); g.lineTo(-p.s * 1.7, p.s * .6 + f); g.fill(); g.beginPath(); g.ellipse(0, 0, p.s, p.s * .62, 0, 0, PI2); g.fill(); g.globalAlpha = .5; g.fillStyle = '#fff'; g.fillRect(-p.s * .15, -p.s * .5, p.s * .25, p.s); blob(g, p.s * .55, -p.s * .12, p.s * .17, '#fff', 1); blob(g, p.s * .6, -p.s * .12, p.s * .09, '#222', 1); } },
  ray: { s: [40, 90], c: ['#ffffff'], free: true, draw(g, p, t, W, H) { const x = W * (.2 + p.k / 9); g.translate(x, -20); g.rotate(.22 + Math.sin(t * .25 + p.k) * .1); const f = g.createLinearGradient(0, 0, 0, H * .75); f.addColorStop(0, '#ffffff'); f.addColorStop(1, '#ffffff00'); g.globalAlpha = .1 + .08 * Math.sin(t * .7 + p.k); g.fillStyle = f; g.beginPath(); g.moveTo(-10, 0); g.lineTo(14, 0); g.lineTo(p.s, H * .75); g.lineTo(-p.s, H * .75); g.fill(); } },
  beam: { s: [90, 120], c: ['#fff0c0'], free: true, n: 0, draw(g, p, t, W, H) { const m = p.i ? 1 : -1; g.translate(W / 2 + m * W * .42, -30); g.rotate(m * (.38 + Math.sin(t * .5 + p.i * 2) * .14)); const f = g.createLinearGradient(0, 0, 0, H * .85); f.addColorStop(0, '#fff3c4'); f.addColorStop(1, '#fff3c400'); g.globalAlpha = .34; g.fillStyle = f; g.beginPath(); g.moveTo(-8, 0); g.lineTo(8, 0); g.lineTo(p.s, H * .85); g.lineTo(-p.s, H * .85); g.fill(); } },
  comet: { s: [2, 3], c: ['#ffffff'], free: true, draw(g, p, t, W, H) { const q = t % 7; if (q > 1.1) { p.u = 0; return; } if (!p.u) { p.u = 1; p.sx = rnd(.3, .6); p.sy = rnd(.16, .24); } g.translate(W * p.sx + q * W * .28, H * p.sy + q * H * .1); g.rotate(Math.atan2(H * .1, W * .28)); const f = g.createLinearGradient(-70, 0, 0, 0); f.addColorStop(0, '#ffffff00'); f.addColorStop(1, '#ffffff'); g.globalAlpha = Math.sin(q / 1.1 * Math.PI); g.fillStyle = f; g.fillRect(-70, -1.2, 70, 2.4); g.fillStyle = '#fff'; star4(g, 7); } },
  drop: { s: [9, 17], c: ['#dff1ff'], v: [-50, 520], draw(g, p) { g.globalAlpha = .55; g.strokeStyle = p.c; g.lineWidth = 1.6; g.beginPath(); g.moveTo(0, 0); g.lineTo(-p.s * .1, p.s); g.stroke(); } },
  ripple: { s: [14, 24], c: ['#ffffff'], free: true, draw(g, p, t, W, H) { const q = (t * .8 + p.k) % 1.2 / 1.2, n = Math.floor((t * .8 + p.k) / 1.2); if (n !== p.u) { p.u = n; p.x = rnd(0, W); p.y = rnd(H * .72, H); } g.translate(p.x, p.y); g.globalAlpha = (1 - q) * .7; g.strokeStyle = '#fff'; g.lineWidth = 1.6; g.beginPath(); g.ellipse(0, 0, p.s * q, p.s * q * .35, 0, 0, PI2); g.stroke(); } },
};
function setup(c) {
  const r = Math.min(2, devicePixelRatio || 1), W = c.clientWidth, H = c.clientHeight;
  if (!W || !H) return null;
  c.width = W * r; c.height = H * r;
  const k = Math.min(1.5, Math.max(.55, Math.sqrt(W * H / 330000)));
  const P = (FX[c.dataset.fx] || []).flatMap(([n, m]) => Array.from({ length: Math.ceil(m * Math.min(1, k)) }, (_, i) => {
    const K = KIND[n], s = rnd(...K.s) * k;
    return { n, i, s, c: pickOf(K.c), k: rnd(0, 6.28), q: rnd(.7, 1.3), w: rnd(-1.4, 1.4), x: rnd(0, W), y: rnd(0, H * (K.top || 1)), vx: K.v ? K.v[0] * rnd(.5, 1.5) : 0, vy: K.v ? K.v[1] * rnd(.7, 1.4) : 0 };
  }));
  return c._f = { r, W, H, P };
}
let fxLast = 0;
function fxLoop(now) {
  requestAnimationFrame(fxLoop);
  if (now - fxLast < 30 || document.body.classList.contains('still')) return; // khoảng 30 hình mỗi giây cho đỡ tốn pin
  const dt = Math.min(.1, (now - fxLast) / 1000), t = now / 1000; fxLast = now;
  document.querySelectorAll('canvas.fx').forEach(c => {
    let f = c._f;
    if (!f || f.W !== c.clientWidth || f.H !== c.clientHeight) f = setup(c);
    if (!f) return;
    const g = c.getContext('2d'), { W, H, r } = f;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height);
    for (const p of f.P) {
      const K = KIND[p.n];
      g.setTransform(r, 0, 0, r, 0, 0);
      if (!K.free) {
        p.x += p.vx * dt; p.y += p.vy * dt;
        const m = p.s * 3.2;
        if (p.vy > 0 && p.y > H + m) { p.y = -m; p.x = rnd(0, W + 40); }
        if (p.vy < 0 && p.y < -m) { p.y = H + m; p.x = rnd(0, W); }
        if (p.x < -m) p.x = W + m; else if (p.x > W + m) p.x = -m;
        g.translate(p.x, p.y);
      }
      K.draw(g, p, t, W, H);
    }
  });
}
requestAnimationFrame(fxLoop);

/* Tia lấp lánh bắn ra quanh một điểm (tọa độ theo khung chứa) */
function sparkle(box, x, y, n = 10, icons = ['✨', '⭐', '💖']) {
  if (document.body.classList.contains('still')) return;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i'), a = i / n * PI2 + rnd(-.3, .3), d = rnd(50, 110);
    s.className = 'spark'; s.textContent = pickOf(icons); s.style.fontStyle = 'normal';
    for (const [k, v] of Object.entries({ '--x': x - 11, '--y': y - 14, '--u': Math.cos(a) * d, '--v': Math.sin(a) * d })) s.style.setProperty(k, v + 'px');
    s.style.animationDelay = rnd(0, .12) + 's';
    box.append(s); setTimeout(() => s.remove(), 1200);
  }
}
