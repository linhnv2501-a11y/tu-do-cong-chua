'use strict';
// Hình trong game là ảnh trong thư mục img, ghép lớp bằng SVG. Hệ tọa độ công chúa: 1152 x 2048.
const IMG = n => `img/${n}.webp`;

/* ---------- 64 món đồ ----------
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
  { id: 'd13', slot: 'dress', name: 'Đồng phục học sinh', tags: ['neat', 'school'], w: 464, h: 728, at: [576, 634, 774, 1214], arm: 1215 },
  { id: 'd5', slot: 'dress', name: 'Áo dài hoa đào', tags: ['tet'], w: 479, h: 733, at: [562, 680, 850, 1200], arm: 1140, tint: [355, 75] },
  { id: 'd6', slot: 'dress', name: 'Áo dài hoa mai', tags: ['tet'], w: 481, h: 738, at: [562, 680, 850, 1200], arm: 1140 },
  { id: 'd7', slot: 'dress', name: 'Áo khoác lông', tags: ['warm'], w: 499, h: 743, at: [576, 640, 780, 1130], arm: 1190, tint: [212, 185, .055] },
  { id: 'd8', slot: 'dress', name: 'Áo len và chân váy', tags: ['warm'], w: 561, h: 727, at: [576, 680, 800, 900], arm: 1160, tint: [345, 170] },
  { id: 'd9', slot: 'dress', name: 'Váy tiên cá', tags: ['sea'], w: 647, h: 740, at: [576, 690, 1000, 1200], arm: 900 },
  { id: 'd10', slot: 'dress', name: 'Váy sóng biển', tags: ['sea'], w: 742, h: 741, at: [576, 690, 1180, 1180], arm: 900, tint: [205, 175] },
  { id: 'd11', slot: 'dress', name: 'Váy Ánh Sao', tags: ['ball', 'star'], reward: 6, w: 722, h: 737, at: [576, 690, 1150, 1170], arm: 900 },
  { id: 'd12', slot: 'dress', name: 'Váy cầu vồng', tags: ['neat', 'rainbow'], w: 765, h: 718, at: [576, 690, 1100, 860], arm: 900 },
  { id: 'd14', slot: 'dress', name: 'Áo dài hoa sen', tags: ['moon', 'tet'], w: 622, h: 752, at: [576, 680, 870, 1030], arm: 1150 },
  { id: 'd15', slot: 'dress', name: 'Váy bánh kem', tags: ['party'], w: 751, h: 758, at: [576, 690, 1080, 920], arm: 900 },
  { id: 'd16', slot: 'dress', name: 'Váy Giáng sinh', tags: ['noel', 'warm'], w: 596, h: 721, at: [576, 640, 850, 960], arm: 1190 },
  { id: 'd17', slot: 'dress', name: 'Áo mưa vàng', tags: ['rain'], w: 550, h: 718, at: [576, 650, 830, 960], arm: 1190 },
  { id: 'd18', slot: 'dress', name: 'Váy múa hồng', tags: ['dance', 'ball'], w: 762, h: 752, at: [576, 690, 1120, 1060], arm: 900 },
  { id: 'd19', slot: 'dress', name: 'Váy tiên rừng', tags: ['flower'], w: 748, h: 747, at: [576, 690, 1150, 1160], arm: 900 },
  { id: 'd20', slot: 'dress', name: 'Váy hướng dương', tags: ['flower', 'neat'], w: 768, h: 707, at: [576, 690, 1080, 880], arm: 900 },
  { id: 'd21', slot: 'dress', name: 'Váy bươm bướm', tags: ['ball', 'flower'], reward: 12, w: 765, h: 717, at: [576, 690, 1170, 1130], arm: 900 },

  { id: 's1', slot: 'shoes', name: 'Búp bê hoa', tags: ['flower', 'party', 'school'], w: 399, h: 272 },
  { id: 's2', slot: 'shoes', name: 'Giày thủy tinh', tags: ['ball'], w: 396, h: 283 },
  { id: 's3', slot: 'shoes', name: 'Bốt đi rừng', tags: ['neat', 'school'], w: 444, h: 265 },
  { id: 's4', slot: 'shoes', name: 'Xăng đan vỏ sò', tags: ['sea'], w: 420, h: 278 },
  { id: 's5', slot: 'shoes', name: 'Giày cầu vồng', tags: ['neat', 'rainbow', 'school'], reward: 2, w: 421, h: 264 },
  { id: 's6', slot: 'shoes', name: 'Bốt tuyết', tags: ['warm', 'noel'], w: 454, h: 298 },
  { id: 's7', slot: 'shoes', name: 'Guốc mộc', tags: ['tet', 'moon'], w: 432, h: 243 },
  { id: 's8', slot: 'shoes', name: 'Ủng đi mưa', tags: ['rain'], w: 344, h: 312 },
  { id: 's9', slot: 'shoes', name: 'Giày múa', tags: ['dance'], w: 311, h: 341 },

  { id: 'c1', slot: 'hat', name: 'Vương miện vàng', tags: ['ball'], w: 407, h: 276, at: [576, 84, 300, 203] },
  { id: 'c2', slot: 'hat', name: 'Vương miện hoa', tags: ['flower'], reward: 1, w: 509, h: 311, at: [576, 120, 450, 230] },
  { id: 'c3', slot: 'hat', name: 'Mũ rơm', tags: ['neat'], w: 518, h: 314, at: [576, -20, 690, 400] },
  { id: 'c4', slot: 'hat', name: 'Khăn vấn', tags: ['tet', 'moon'], reward: 3, w: 433, h: 296, at: [576, 90, 480, 300] },
  { id: 'c5', slot: 'hat', name: 'Mũ len', tags: ['warm'], w: 365, h: 371, at: [576, -70, 490, 440] },
  { id: 'c6', slot: 'hat', name: 'Vương miện ngọc trai', tags: ['sea'], reward: 5, w: 447, h: 265, at: [576, 100, 330, 196] },
  { id: 'c7', slot: 'hat', name: 'Nơ hồng to', tags: [], w: 370, h: 317, at: [576, 60, 270, 231] },
  { id: 'c8', slot: 'hat', name: 'Nón lá', tags: ['tet', 'neat'], w: 531, h: 333, at: [576, -70, 770, 440] },
  { id: 'c9', slot: 'hat', name: 'Mũ tiệc sinh nhật', tags: ['party'], w: 250, h: 366, at: [576, -110, 240, 351] },
  { id: 'c10', slot: 'hat', name: 'Mũ Noel', tags: ['noel', 'warm'], reward: 10, w: 388, h: 301, at: [625, -88, 600, 465] },
  { id: 'c11', slot: 'hat', name: 'Mũ đi mưa', tags: ['rain'], w: 387, h: 261, at: [576, -60, 690, 465] },
  { id: 'c12', slot: 'hat', name: 'Băng đô lông vũ', tags: ['dance'], reward: 12, w: 370, h: 278, at: [500, 20, 420, 316] },

  { id: 'j1', slot: 'jewel', name: 'Vòng ngọc trai', tags: ['sea', 'ball', 'dance'], w: 424, h: 533, at: [576, 560, 262, 330], cut: .42 },
  { id: 'j2', slot: 'jewel', name: 'Vòng hoa cúc', tags: ['flower'], w: 452, h: 547, at: [576, 556, 272, 330], cut: .42 },
  { id: 'j3', slot: 'jewel', name: 'Bông tai', tags: ['ball'], w: 312, h: 209 },
  { id: 'j4', slot: 'jewel', name: 'Vòng ngôi sao', tags: ['star'], w: 393, h: 509, at: [576, 560, 250, 324], cut: .42 },
  { id: 'j5', slot: 'jewel', name: 'Khăn len', tags: ['warm', 'noel'], w: 423, h: 541, at: [590, 610, 330, 400] },
  { id: 'j6', slot: 'jewel', name: 'Vòng vỏ sò', tags: ['sea'], w: 372, h: 558, at: [576, 545, 236, 354], cut: .42 },

  { id: 'x1', slot: 'extra', name: 'Đũa phép', tags: ['star', 'ball'], w: 257, h: 672, at: [915, 820, 215, 560], rot: [8, 915, 1270], hand: true },
  { id: 'x2', slot: 'extra', name: 'Cánh tiên', tags: ['flower'], w: 670, h: 552, at: [576, 420, 1080, 890], back: true },
  { id: 'x3', slot: 'extra', name: 'Quạt hoa đào', tags: ['tet'], reward: 3, w: 582, h: 518, at: [905, 945, 380, 460], rot: [10, 905, 1270], hand: true },
  { id: 'x4', slot: 'extra', name: 'Áo choàng tuyết', tags: ['warm'], reward: 4, w: 672, h: 657, at: [576, 620, 1060, 1290], back: true, collar: true },
  { id: 'x5', slot: 'extra', name: 'Đèn ông sao', tags: ['moon'], reward: 8, w: 335, h: 484, at: [905, 830, 350, 506], rot: [6, 905, 1270], hand: true },
  { id: 'x6', slot: 'extra', name: 'Bóng bay', tags: ['party'], reward: 9, w: 322, h: 444, at: [905, 770, 440, 607], rot: [6, 905, 1270], hand: true },
  { id: 'x7', slot: 'extra', name: 'Cặp sách', tags: ['school'], reward: 7, w: 401, h: 402, at: [912, 1240, 300, 301], hand: true },
  { id: 'x8', slot: 'extra', name: 'Chiếc ô hồng', tags: ['rain'], reward: 11, w: 448, h: 417, at: [928, 180, 1150, 1150], rot: [-14, 905, 1270], back: true },
];

/* Ba nhân vật. Hai người bạn là một ảnh liền (tóc và da cố định); tone = màu da để tô chân mang giày; eyes = [x, y, rộng, màu mí, cao] */
const WHO = [
  { name: 'Công chúa' },
  { name: 'Bống', img: 'b1', tone: 0, ear: [402, 748], eyes: [[479, 474, .96, '#fbb283', .76], [670, 467, .96, '#fbb68a', .76]] },
  { name: 'Na', img: 'b2', tone: '#fcc385', ear: [402, 748], eyes: [[481, 480, 1, '#ffaf6c', .98], [669, 471, 1, '#ffbf80', .98]] },
];
const pal = o => WHO[o.who || 0].img && WHO[o.who];
const SKINS = ['#fcd6bb', '#e6ac80', '#ad714b'];
const HAIR_C = ['#4a2f2a', '#8a4b2c', '#e9b54e', '#cf5b3d', '#ff9ac4', '#a98bea', '#5b9df0', '#62cdb0', '#eee6dc'];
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
  await fn(d.data, m, w); x.putImageData(d, 0, 0);
  const url = URL.createObjectURL(await new Promise(ok => c.toBlob(ok)));
  c.width = c.height = 0;
  return url;
}
const body = (hc, sk) => (d, m) => {
  const H = rgb(HAIR_C[hc]), a = rgb(SKINS[0]), S1 = rgb(SKINS[sk] || sk).map((v, i) => v / a[i]);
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
/* Họa tiết cho váy bé tự thiết kế */
const PAT_D = {
  dot: '<circle r="9"/>', heart: '<path d="M0 13C-20 0 -14 -14 -6 -13 -2 -12 0 -8 0 -6 0 -8 2 -12 6 -13 14 -14 20 0 0 13Z"/>',
  star: '<path d="M0 -14 4 -5 14 -4 7 3 9 13 0 8 -9 13 -7 3 -14 -4 -4 -5Z"/>',
  flower: '<circle cy="-8" r="5.5"/><circle cx="7.6" cy="-2.5" r="5.5"/><circle cx="4.7" cy="6.5" r="5.5"/><circle cx="-4.7" cy="6.5" r="5.5"/><circle cx="-7.6" cy="-2.5" r="5.5"/>',
  stripe: '<path d="M-5 -15H5V15H-5Z"/>',
};
async function tile(k, size) { // ô họa tiết lặp lại, hai hình so le
  const n = Math.max(12, Math.round(size)), c = document.createElement('canvas'); c.width = c.height = n;
  const x = c.getContext('2d', { willReadFrequently: true }), at = k === 'stripe' ? [[15, 15], [15, 45]] : [[15, 15], [45, 45]];
  const i = new Image(); i.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${n}" viewBox="0 0 60 60">${at.map(([a, b]) => `<g transform="translate(${a} ${b})${k === 'stripe' ? '' : ' scale(.9)'}">${PAT_D[k]}</g>`).join('')}</svg>`);
  await i.decode(); x.drawImage(i, 0, 0, n, n);
  return { n, a: x.getImageData(0, 0, n, n).data };
}
const cloth = (code, [hue, base, low = .12]) => async (d, _, w) => {
  const [col, pat] = code.split('|'), T = rgb(col), P = pat ? await tile(pat, w * .15) : null, W = [255, 250, 244];
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue;
    const r = d[i], g = d[i + 1], b = d[i + 2], mx = Math.max(r, g, b), c = mx - Math.min(r, g, b), sat = c / (mx || 1);
    if (sat < low) continue;
    let h = mx === r ? (g - b) / c : mx === g ? 2 + (b - r) / c : 4 + (r - g) / c;
    let q = Math.abs(((h * 60 - hue) % 360 + 540) % 360 - 180);
    const k = Math.min(1, Math.max(0, (46 - q) / 16)) * Math.min(1, (sat - low) / .1);
    if (!k) continue;
    const L = .3 * r + .59 * g + .11 * b;
    const o = P ? P.a[((i / 4 / w | 0) % P.n * P.n + (i / 4 % w) % P.n) * 4 + 3] / 255 * .88 : 0;
    for (let j = 0; j < 3; j++) { const v = tone1(T, j, L, base); d[i + j] += k * (v + o * (W[j] * Math.min(1, .3 + .7 * L / base) - v) - d[i + j]); }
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
const HEAD2 = 'M-60 -200H1212V676H652L634 625Q576 690 518 625L500 676H-60Z'; // bạn bè: tóc phủ thấp hơn
const HEAD = 'M-60 -200H1212V620H690L684 590Q576 700 468 590L462 620H-60Z'; // đầu và tóc, chừa phần cổ
const put = (it, a = file(it.id), more = '') => im(a, it.at[0] - it.at[2] / 2, it.at[1], it.at[2], it.at[3], (it.rot ? `transform="rotate(${it.rot})"` : '') + more);

/* Các lớp ảnh cần cho bộ đồ, để tải sẵn trước khi thay hình */
function layers(o, small) {
  const f = pal(o), L = { hair: f ? file(f.img) : art(o.hair, o, small) };
  if (!f && o.hair === 'h4') L.braid = art('h4f', o, small);
  if (o.dress || byId[o.extra]?.hand) L.arm = f ? L.hair : art('arm', o, small);
  if (o.dress) L.dress = art(o.dress, o, small, 'dress');
  if (o.shoes) L.shoes = art(o.shoes + 'w', f ? { hairC: 1, skin: f.tone } : o, small);
  for (const s of ['hat', 'jewel', 'extra']) if (o[s]) L[s] = file(o[s]);
  if (byId[o.extra]?.collar) L.collar = file(o.extra + 'c');
  return L;
}
const ready = o => Promise.all(Object.values(layers(o)).map(a => a.job || (a.n ? pic(a.n) : 0))).catch(() => {});

/* Mí mắt để chớp: vị trí đo trên ảnh gốc, tóc tết là ảnh lật ngược nên lệch nhẹ */
const EYES = { h4: [[492, 479, .97, '#fdbb8c'], [670, 484, 1, '#fbab78']], all: [[484, 484, 1, '#faa674'], [666, 480, 1, '#febe90']] };
function lids(o) {
  const f = pal(o), T = rgb(SKINS[f ? 0 : o.skin]), B = rgb(SKINS[0]);
  return (f ? f.eyes : EYES[o.hair] || EYES.all).map(([x, y, k, c, v = k], i) => {
    const col = `rgb(${rgb(c).map((v, n) => Math.round(v * T[n] / B[n]))})`, g = i ? -1 : 1;
    return `<g transform="translate(${x} ${y}) scale(${g * k} ${v})"><ellipse rx="57" ry="42" fill="${col}"/><path d="M-46 8Q-4 40 46 14M-34 20l-14 9M-20 26l-9 13M-3 28l-2 13" fill="none" stroke="#3a1c16" stroke-width="6" stroke-linecap="round"/></g>`;
  }).join('');
}
/* Vẽ mặt lễ hội (màu vẽ bằng véc-tơ, bám theo đầu) */
const PAINT = {
  p1: ['Trái tim', '<path fill="#ff4f8b" d="M0 16C-26 -2 -18 -20 -8 -18 -3 -17 0 -11 0 -9 0 -11 3 -17 8 -18 18 -20 26 -2 0 16Z"/>'],
  p2: ['Ngôi sao', '<path fill="#ffc21f" stroke="#ef9a00" stroke-width="2" stroke-linejoin="round" d="M0 -21 6 -7 21 -6 10 4 13 19 0 11 -13 19 -10 4 -21 -6 -6 -7Z"/>'],
  p3: ['Bông hoa', '<g fill="#ff8ec4" stroke="#e85a9d" stroke-width="1.5">' + [0, 72, 144, 216, 288].map(a => `<circle cy="-12" r="8.5" transform="rotate(${a})"/>`).join('') + '</g><circle r="7" fill="#ffd84d"/>'],
  p4: ['Bươm bướm', '<g fill="#8f6bea" stroke="#5a3bb5" stroke-width="2"><path d="M0 0C-8 -26 -32 -24 -26 -6 -24 0 -10 2 0 0ZM0 0C8 -26 32 -24 26 -6 24 0 10 2 0 0Z"/><path fill="#ff8ec4" d="M0 1C-14 2 -22 12 -14 19 -8 22 -2 10 0 1ZM0 1C14 2 22 12 14 19 8 22 2 10 0 1Z"/></g><path d="M0 -8V14" stroke="#3d2a7a" stroke-width="4" stroke-linecap="round"/>'],
  p5: ['Mèo con', ''],
  p6: ['Cầu vồng', '<g fill="none" stroke-width="5"><path stroke="#ff5a6e" d="M-23 12a23 23 0 0 1 46 0"/><path stroke="#ffb52e" d="M-18 12a18 18 0 0 1 36 0"/><path stroke="#4fc36b" d="M-13 12a13 13 0 0 1 26 0"/><path stroke="#4a9ff0" d="M-8 12a8 8 0 0 1 16 0"/></g>'],
};
const facePaint = o => !PAINT[o.paint] ? '' : o.paint === 'p5'
  ? '<path d="M560 541Q576 532 592 541 588 556 576 558 564 556 560 541Z" fill="#ff7fae"/><g stroke="#5b2f3f" stroke-width="4.5" stroke-linecap="round" fill="none"><path d="M505 545 452 534M505 556 450 558M508 567 458 580M647 545 700 534M647 556 702 558M644 567 694 580"/></g>'
  : `<g opacity=".92"><g transform="translate(482 556) rotate(-10)">${PAINT[o.paint][1]}</g><g transform="translate(676 552) rotate(10)">${PAINT[o.paint][1]}</g></g>`;

/* Vẽ công chúa; o = bộ đồ đang mặc. Bản lớn tách thành nhiều lớp để từng phần cử động riêng, bản nhỏ là một hình tĩnh */
function princess(o, small) {
  const u = 'p' + (++_uid), L = layers(o, small), f = pal(o), it = s => byId[o[s]];
  const full = (a, clip = '') => im(a, 0, 0, 1152, 2048, clip && `clip-path="url(#${u}${clip})"`);
  const d = it('dress'), j = it('jewel'), x = it('extra'), h = it('hat');
  let defs = `<clipPath id="${u}h"><path d="${f ? HEAD2 : HEAD}"/></clipPath><clipPath id="${u}f"><rect x="-60" y="${small ? -200 : 585}" width="1272" height="${o.shoes ? 1602 - (small ? -200 : 585) : 1600}"/></clipPath>`;
  const back = x?.back ? put(x) : '';
  let base = full(L.hair, 'f'), gown = '', front = '';
  if (o.shoes) base += im(L.shoes, 330, 1600, 492, 448);
  if (d) {
    gown = put(d, L.dress);
    defs += `<clipPath id="${u}a">${f ? `<path d="M-60 ${d.arm}H432V${Math.max(1100, d.arm)}H400V1345H-60ZM1212 ${d.arm}H720V${Math.max(1100, d.arm)}H752V1345H1212Z"/>` : `<rect x="-60" y="${d.arm}" width="1272" height="600"/>`}</clipPath>`;
    front += full(L.arm, 'a');
  }
  if (L.braid) front += full(L.braid);
  if (j?.at) {
    if (j.cut) defs += `<clipPath id="${u}j"><rect x="300" y="${j.at[1] + j.at[3] * j.cut}" width="560" height="600"/></clipPath>`;
    front += put(j, undefined, j.cut ? `clip-path="url(#${u}j)"` : '');
  }
  const collar = x?.collar ? put(x, L.collar) : '';
  let head = full(L.hair, 'h') + facePaint(o);
  if (j && !j.at) head += (f ? [[f.ear[0], 0], [f.ear[1], 156]] : [[377, 0], [775, 156]]).map(p => `<svg overflow="hidden" x="${p[0] - 45}" y="520" width="90" height="121" viewBox="${p[1]} 0 156 209">${im(file(j.id), 0, 0, 312, 209)}</svg>`).join('');
  let hand = '';
  if (x?.hand) { defs += `<clipPath id="${u}r"><rect x="800" y="1225" width="300" height="200"/></clipPath>`; hand = put(x) + full(L.arm, 'r'); }
  const hat = h ? put(h) : '', svg = (s, c = 'pr') => `<svg class="${c}" viewBox="26 -90 1100 2090">${s}</svg>`;
  if (small) return svg(`<defs>${defs}</defs>${back}${base}${gown}${front}${head}${collar}${hand}${hat}`);
  const part = (c, s) => s && svg(s, 'pt ' + c);
  return `<div class="pr live" style="--d:-${(performance.now() / 1000 % 240).toFixed(2)}s">${part(x?.id === 'x2' ? 'wing' : 'cape', back)}${svg(`<defs>${defs}</defs>${base}`, 'pt')}${part(d?.arm > 1100 ? 'gown slim' : 'gown', gown)}${part('', front + hand)}${part('head', `${head}<g class="lid">${lids(o)}</g>${hat}`)}${part('', collar)}</div>`;
}
/* Ba bạn đứng chung một cảnh, công chúa ở giữa phía trước */
const trio = (g, small, tag = 'div') => `<div class="trio">${[1, 2, 0].map(i => `<${tag} class="t${i}" data-w="${i}" ${tag === 'button' ? `aria-label="Thay đồ cho ${WHO[i].name}"` : ''}>${princess(g[i], small)}</${tag}>`).join('')}</div>`;
const face = i => `<svg viewBox="176 30 800 800">${im(i ? file(WHO[i].img) : art(S.look.hair, S.look, true), 0, 0, 1152, 2048)}</svg>`;
/* Ô chọn đồ */
function thumb(it, o) {
  if (it.slot === 'hair') return `<svg viewBox="176 30 800 912">${im(art(it.id, o, true), 0, 0, 1152, 2048)}</svg>`;
  return `<svg viewBox="0 0 ${it.w} ${it.h}">${im(file(it.id), 0, 0, it.w, it.h)}</svg>`;
}
const scene = (k, small) => small ? `<img class="bg" src="${IMG(k + '-s')}" alt="">` : `<div class="bg live"><img src="${IMG(k)}" alt=""><canvas class="fx" data-fx="${k}"></canvas></div>`;
