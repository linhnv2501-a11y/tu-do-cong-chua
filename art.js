'use strict';
// Hình trong game là ảnh trong thư mục img, ghép lớp bằng SVG. Hệ tọa độ công chúa: 1152 x 2048.
const IMG = n => `img/${n}.webp`;

/* ---------- 45 món đồ ----------
   Váy, mũ, vòng...: at = [x giữa, y trên, rộng, cao]; w,h = cỡ ảnh gốc (để vẽ ô chọn đồ)
   arm: vẽ đè cẳng tay lên váy từ độ cao này; tint: [màu gốc, độ sáng gốc] nếu váy đổi màu được */
const ITEMS = [
  { id: 'h1', slot: 'hair', name: 'Tóc dài gợn sóng' },
  { id: 'h2', slot: 'hair', name: 'Tóc búi' },
  { id: 'h3', slot: 'hair', name: 'Tóc hai bên' },
  { id: 'h4', slot: 'hair', name: 'Tóc tết' },
  { id: 'h5', slot: 'hair', name: 'Tóc ngắn' },
  { id: 'h6', slot: 'hair', name: 'Tóc đuôi ngựa' },
  { id: 'h7', slot: 'hair', name: 'Tóc xoăn' },
  { id: 'h8', slot: 'hair', name: 'Tóc thẳng cài nơ' },

  { id: 'd1', slot: 'dress', name: 'Váy vườn hoa', tags: ['flower'], w: 785, h: 740, at: [576, 690, 1180, 1170], arm: 900, tint: [350, 205] },
  { id: 'd2', slot: 'dress', name: 'Váy dạ hội', tags: ['ball'], w: 764, h: 744, at: [576, 690, 1210, 1180], arm: 900, tint: [275, 150] },
  { id: 'd3', slot: 'dress', name: 'Váy caro dã ngoại', tags: ['neat'], w: 621, h: 734, at: [576, 690, 900, 880], arm: 900, tint: [2, 120] },
  { id: 'd4', slot: 'dress', name: 'Váy yếm', tags: ['neat'], w: 518, h: 734, at: [576, 690, 760, 880], arm: 900 },
  { id: 'd5', slot: 'dress', name: 'Áo dài hoa đào', tags: ['tet'], w: 479, h: 733, at: [562, 680, 850, 1200], arm: 1140, tint: [355, 75] },
  { id: 'd6', slot: 'dress', name: 'Áo dài hoa mai', tags: ['tet'], w: 481, h: 738, at: [562, 680, 850, 1200], arm: 1140 },
  { id: 'd7', slot: 'dress', name: 'Áo khoác lông', tags: ['warm'], w: 499, h: 743, at: [576, 640, 780, 1130], arm: 1190, tint: [212, 185, .055] },
  { id: 'd8', slot: 'dress', name: 'Áo len và chân váy', tags: ['warm'], w: 561, h: 727, at: [576, 680, 800, 900], arm: 1160, tint: [345, 170] },
  { id: 'd9', slot: 'dress', name: 'Váy tiên cá', tags: ['sea'], w: 647, h: 740, at: [576, 690, 1000, 1200], arm: 900 },
  { id: 'd10', slot: 'dress', name: 'Váy sóng biển', tags: ['sea'], w: 742, h: 741, at: [576, 690, 1180, 1180], arm: 900, tint: [205, 175] },
  { id: 'd11', slot: 'dress', name: 'Váy Ánh Sao', tags: ['ball', 'star'], reward: 6, w: 722, h: 737, at: [576, 690, 1150, 1170], arm: 900 },
  { id: 'd12', slot: 'dress', name: 'Váy cầu vồng', tags: ['neat', 'rainbow'], w: 765, h: 718, at: [576, 690, 1100, 860], arm: 900 },

  { id: 's1', slot: 'shoes', name: 'Búp bê hoa', tags: ['flower'], w: 399, h: 272 },
  { id: 's2', slot: 'shoes', name: 'Giày thủy tinh', tags: ['ball'], w: 396, h: 283 },
  { id: 's3', slot: 'shoes', name: 'Bốt đi rừng', tags: ['neat'], w: 444, h: 265 },
  { id: 's4', slot: 'shoes', name: 'Xăng đan vỏ sò', tags: ['sea'], w: 420, h: 278 },
  { id: 's5', slot: 'shoes', name: 'Giày cầu vồng', tags: ['neat', 'rainbow'], reward: 2, w: 421, h: 264 },
  { id: 's6', slot: 'shoes', name: 'Bốt tuyết', tags: ['warm'], w: 454, h: 298 },
  { id: 's7', slot: 'shoes', name: 'Guốc mộc', tags: ['tet'], w: 432, h: 243 },

  { id: 'c1', slot: 'hat', name: 'Vương miện vàng', tags: ['ball'], w: 407, h: 276, at: [576, 84, 300, 203] },
  { id: 'c2', slot: 'hat', name: 'Vương miện hoa', tags: ['flower'], reward: 1, w: 509, h: 311, at: [576, 120, 450, 230] },
  { id: 'c3', slot: 'hat', name: 'Mũ rơm', tags: ['neat'], w: 518, h: 314, at: [576, -20, 690, 400] },
  { id: 'c4', slot: 'hat', name: 'Khăn vấn', tags: ['tet'], reward: 3, w: 433, h: 296, at: [576, 90, 480, 300] },
  { id: 'c5', slot: 'hat', name: 'Mũ len', tags: ['warm'], w: 365, h: 371, at: [576, -70, 490, 440] },
  { id: 'c6', slot: 'hat', name: 'Vương miện ngọc trai', tags: ['sea'], reward: 5, w: 447, h: 265, at: [576, 100, 330, 196] },
  { id: 'c7', slot: 'hat', name: 'Nơ hồng to', tags: [], w: 370, h: 317, at: [576, 60, 270, 231] },
  { id: 'c8', slot: 'hat', name: 'Nón lá', tags: ['tet', 'neat'], w: 531, h: 333, at: [576, -70, 770, 440] },

  { id: 'j1', slot: 'jewel', name: 'Vòng ngọc trai', tags: ['sea', 'ball'], w: 424, h: 533, at: [576, 560, 262, 330], cut: .42 },
  { id: 'j2', slot: 'jewel', name: 'Vòng hoa cúc', tags: ['flower'], w: 452, h: 547, at: [576, 556, 272, 330], cut: .42 },
  { id: 'j3', slot: 'jewel', name: 'Bông tai', tags: ['ball'], w: 312, h: 209 },
  { id: 'j4', slot: 'jewel', name: 'Vòng ngôi sao', tags: ['star'], w: 393, h: 509, at: [576, 560, 250, 324], cut: .42 },
  { id: 'j5', slot: 'jewel', name: 'Khăn len', tags: ['warm'], w: 423, h: 541, at: [590, 610, 330, 400] },
  { id: 'j6', slot: 'jewel', name: 'Vòng vỏ sò', tags: ['sea'], w: 372, h: 558, at: [576, 545, 236, 354], cut: .42 },

  { id: 'x1', slot: 'extra', name: 'Đũa phép', tags: ['star', 'ball'], w: 257, h: 672, at: [915, 820, 215, 560], rot: [8, 915, 1270], hand: true },
  { id: 'x2', slot: 'extra', name: 'Cánh tiên', tags: ['flower'], w: 670, h: 552, at: [576, 420, 1080, 890], back: true },
  { id: 'x3', slot: 'extra', name: 'Quạt hoa đào', tags: ['tet'], reward: 3, w: 582, h: 518, at: [905, 945, 380, 460], rot: [10, 905, 1270], hand: true },
  { id: 'x4', slot: 'extra', name: 'Áo choàng tuyết', tags: ['warm'], reward: 4, w: 672, h: 657, at: [576, 620, 1060, 1290], back: true, collar: true },
];

const SKINS = ['#fcd6bb', '#e6ac80', '#ad714b'];
const HAIR_C = ['#4a2f2a', '#8a4b2c', '#e9b54e', '#cf5b3d', '#ff9ac4', '#a98bea'];
const DRESS_C = ['#ff8fbf', '#e8475f', '#ffc93c', '#4cc49a', '#4aa8ee', '#a884ee'];
const BLUE = ['#4aa8ee', '#4cc49a'];
const byId = Object.fromEntries(ITEMS.map(i => [i.id, i]));
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));

/* ---------- Đổi màu tóc, da, váy ngay trên máy ---------- */
const HAIR_L = 88;            // độ sáng trung bình của tóc trong ảnh gốc
const done = new Map(), jobs = new Map(), pics = new Map();
function pic(n) {
  if (!pics.has(n)) {
    const i = new Image(); i.src = IMG(n);
    const p = i.decode().then(() => i);
    pics.set(n, p); p.catch(() => pics.delete(n));
  }
  return pics.get(n);
}
function tone1(T, j, L, base) { // giữ sáng tối của ảnh gốc, thay bằng màu T; màu vàng thì bóng ngả cam cho khỏi xỉn
  const t = T[j]; let k = L / base;
  if (k < 1 && T[0] > T[1] && T[1] > T[2] + 40 && T[1] > T[0] * .62) k = Math.pow(k, [.5, .85, 1.3][j]);
  return k <= 1 ? t * (.16 + .84 * k) : t + (255 - t) * Math.min(1, (L - base) / (255 - base)) * .8;
}
async function paint(n, fn, scale, mask) {
  const im = await pic(n), w = Math.round(im.width * scale), h = Math.round(im.height * scale);
  const get = i => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0, w, h); return [c, x, x.getImageData(0, 0, w, h)]; };
  const [c, x, d] = get(im), m = mask ? get(await pic(n + 'm'))[2].data : null;
  fn(d.data, m); x.putImageData(d, 0, 0);
  const url = URL.createObjectURL(await new Promise(ok => c.toBlob(ok)));
  c.width = c.height = 0;
  return url;
}
const body = (hc, sk) => (d, m) => {
  const H = rgb(HAIR_C[hc]), a = rgb(SKINS[0]), S1 = rgb(SKINS[sk]).map((v, i) => v / a[i]);
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue;
    const kh = hc === 1 ? 0 : m[i] / 255, ks = sk === 0 ? 0 : m[i + 1] / 255;
    if (kh < .02 && ks < .02) continue;
    const L = .3 * d[i] + .59 * d[i + 1] + .11 * d[i + 2];
    for (let j = 0; j < 3; j++) {
      const v = d[i + j];
      d[i + j] = v + kh * (tone1(H, j, L, HAIR_L) - v) + ks * v * (S1[j] - 1);
    }
  }
};
const cloth = (col, [hue, base, low = .12]) => d => {
  const T = rgb(col);
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue;
    const r = d[i], g = d[i + 1], b = d[i + 2], mx = Math.max(r, g, b), c = mx - Math.min(r, g, b), sat = c / (mx || 1);
    if (sat < low) continue;
    let h = mx === r ? (g - b) / c : mx === g ? 2 + (b - r) / c : 4 + (r - g) / c;
    let q = Math.abs(((h * 60 - hue) % 360 + 540) % 360 - 180);
    const k = Math.min(1, Math.max(0, (46 - q) / 16)) * Math.min(1, (sat - low) / .1);
    if (!k) continue;
    const L = .3 * r + .59 * g + .11 * b;
    for (let j = 0; j < 3; j++) d[i + j] += k * (tone1(T, j, L, base) - d[i + j]);
  }
};
/* Trả về địa chỉ ảnh nếu đã có, chưa có thì tô màu ngầm */
function art(n, o, small, kind = 'body') {
  const plain = kind === 'dress' ? !o.dressC || !byId[n].tint : o.hairC === 1 && !o.skin;
  if (plain) return { url: IMG(n), n };
  const key = [n, kind === 'dress' ? o.dressC : o.hairC + '-' + o.skin, small ? 's' : 'l'].join('_');
  if (!done.has(key) && !jobs.has(key)) {
    const p = paint(n, kind === 'dress' ? cloth(o.dressC, byId[n].tint) : body(o.hairC, o.skin), small ? .45 : 1, kind !== 'dress')
      .then(u => {
        done.set(key, u);
        document.querySelectorAll(`image[data-k="${key}"]`).forEach(e => e.setAttribute('href', u));
        if (done.size > 60) { const [k0, u0] = done.entries().next().value; if (!document.querySelector(`image[data-k="${k0}"]`)) { done.delete(k0); URL.revokeObjectURL(u0); } }
      }).finally(() => jobs.delete(key));
    p.catch(() => {}); jobs.set(key, p);
  }
  return { key, url: done.get(key), job: jobs.get(key) };
}
const im = (a, x, y, w, h, more = '') => `<image ${a.key ? `data-k="${a.key}"` : ''} ${a.url ? `href="${a.url}"` : ''} x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none" ${more}/>`;
const file = n => ({ url: IMG(n), n });

let _uid = 0;
const HEAD = 'M-60 -200H1212V620H690L684 590Q576 700 468 590L462 620H-60Z'; // đầu và tóc, chừa phần cổ
const put = (it, a = file(it.id), more = '') => im(a, it.at[0] - it.at[2] / 2, it.at[1], it.at[2], it.at[3], (it.rot ? `transform="rotate(${it.rot})"` : '') + more);

/* Các lớp ảnh cần cho bộ đồ, để tải sẵn trước khi thay hình */
function layers(o, small) {
  const L = { hair: art(o.hair, o, small) };
  if (o.hair === 'h4') L.braid = art('h4f', o, small);
  if (o.dress || byId[o.extra]?.hand) L.arm = art('arm', o, small);
  if (o.dress) L.dress = art(o.dress, o, small, 'dress');
  if (o.shoes) L.shoes = art(o.shoes + 'w', o, small);
  for (const s of ['hat', 'jewel', 'extra']) if (o[s]) L[s] = file(o[s]);
  if (byId[o.extra]?.collar) L.collar = file(o.extra + 'c');
  return L;
}
const ready = o => Promise.all(Object.values(layers(o)).map(a => a.job || (a.n ? pic(a.n) : 0))).catch(() => {});

/* Vẽ công chúa; o = bộ đồ đang mặc */
function princess(o, small) {
  const u = 'p' + (++_uid), L = layers(o, small), it = s => byId[o[s]];
  const full = (a, clip = '') => im(a, 0, 0, 1152, 2048, clip && `clip-path="url(#${u}${clip})"`);
  const d = it('dress'), j = it('jewel'), x = it('extra'), h = it('hat');
  let defs = `<clipPath id="${u}h"><path d="${HEAD}"/></clipPath><clipPath id="${u}f"><rect x="-60" y="-200" width="1272" height="1802"/></clipPath>`;
  let s = x?.back ? put(x) : '';
  s += full(L.hair, o.shoes ? 'f' : '');
  if (o.shoes) s += im(L.shoes, 330, 1600, 492, 448);
  if (d) {
    s += put(d, L.dress);
    defs += `<clipPath id="${u}a"><rect x="-60" y="${d.arm}" width="1272" height="600"/></clipPath>`;
    s += full(L.arm, 'a');
  }
  if (L.braid) s += full(L.braid);
  if (j?.at) {
    if (j.cut) defs += `<clipPath id="${u}j"><rect x="300" y="${j.at[1] + j.at[3] * j.cut}" width="560" height="600"/></clipPath>`;
    s += put(j, undefined, j.cut ? `clip-path="url(#${u}j)"` : '');
  }
  s += full(L.hair, 'h');
  if (x?.collar) s += put(x, L.collar);
  if (j && !j.at) s += [[377, 0], [775, 156]].map(p => `<svg overflow="hidden" x="${p[0] - 45}" y="520" width="90" height="121" viewBox="${p[1]} 0 156 209">${im(file(j.id), 0, 0, 312, 209)}</svg>`).join('');
  if (x?.hand) { defs += `<clipPath id="${u}r"><rect x="800" y="1225" width="300" height="200"/></clipPath>`; s += put(x) + full(L.arm, 'r'); }
  if (h) s += put(h);
  return `<svg class="pr" viewBox="26 -90 1100 2090"><defs>${defs}</defs>${s}</svg>`;
}
/* Ô chọn đồ */
function thumb(it, o) {
  if (it.slot === 'hair') return `<svg viewBox="176 30 800 912">${im(art(it.id, o, true), 0, 0, 1152, 2048)}</svg>`;
  return `<svg viewBox="0 0 ${it.w} ${it.h}">${im(file(it.id), 0, 0, it.w, it.h)}</svg>`;
}
const CAT = `<img class="cat" src="${IMG('cat')}" alt="">`;
const scene = (k, small) => `<img class="bg" src="${IMG(k + (small ? '-s' : ''))}" alt="">`;
