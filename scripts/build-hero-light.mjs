/**
 * 生成首屏「补光层」light.webp。
 *
 * 为什么需要这一层：character.webp 是**未打光**的人物导出（头部亮度 42.5、躯干 57.4，
 * 偏冷 53,52,66），设计稿是 104.6 / 153.6 且偏暖 160,153,148。这层暖光不在 beams.webp 里
 * （beams 在人物身后，整幅滤色会把头部打到 229，设计稿只有 102），所以必须单独反解出来。
 *
 * 反解思路（全部在 1920×1080 设计稿原生分辨率下算，不放大虚拟细节）：
 *   1. G   = CSS 渐变（.hero-gradient 的色标，按 180deg 纵向插值，sRGB 空间）
 *   2. B   = lighten(G, beams)          —— 光束层是 mix-blend-mode: lighten
 *   3. P0  = character over B           —— 人物层是 normal
 *   4. L   = (M - P0) / (1 - P0)        —— M 是设计稿；screen 混合的反解式
 *      因为 screen 的定义是 P = P0 + L·(1 - P0)
 *   5. 用 character 的 alpha 做软遮罩：光只落在人身上，背景一律归零，
 *      避免把设计稿里与人物无关的差异（噪点、选中框）也当成光。
 *   6. 抗瑕疵：3×3 中值兜底去掉设计稿自带的细线（橙色选框、方形控制点），再轻高斯。
 *
 * 关键点：L 是**逐通道**的，不是灰度。人物底色偏冷（53,52,66）、设计稿偏暖（160,153,148），
 * 三通道增量是 (107,101,82) 并不相等，用单一亮度值会把蓝通道推高、人物反而发灰。
 *
 * 用法：node scripts/build-hero-light.mjs
 * 输出：public/media/hero/light.webp（1920×1080，与设计稿同分辨率）
 *      中间产物写到 .tmp-hero-light/（已 gitignore），用于肉眼核对
 */
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const ROOT = process.cwd();
const MOCK = resolve(ROOT, '效果图/封面.png');
const CHARACTER = resolve(ROOT, 'public/media/hero/character.webp');
const BEAMS = resolve(ROOT, 'public/media/hero/beams.webp');
const OUT = resolve(ROOT, 'public/media/hero/light.webp');
const DIAG_DIR = resolve(ROOT, '.tmp-hero-light');

const W = 1920;
const H = 1080;
const ALPHA_MIN = 0.02;   // 低于此 alpha 视为背景，不计算光

/* ---------- .hero-gradient 的色标（与 global.css 一致，改 CSS 记得同步） ---------- */
const STOPS = [
  [0, '#20020c'], [4.44, '#280710'], [8.89, '#340e14'], [13.33, '#431517'],
  [17.78, '#56201d'], [22.22, '#6d2a24'], [26.67, '#89372b'], [31.11, '#a54431'],
  [35.56, '#be5038'], [40, '#d15a3d'], [44.44, '#e26849'], [48.89, '#ef7a54'],
  [53.33, '#f7905e'], [57.78, '#f9a46b'], [62.22, '#fab076'], [66.67, '#faba84'],
  [71.11, '#fbc593'], [73.33, '#fddaa7'], [75.56, '#ffebb8'], [77.78, '#ffedbe'],
  [82.22, '#ffedc8'], [86.67, '#feebca'], [90, '#fee9c8'], [100, '#feeac9'],
];

const hex = (s) => [
  parseInt(s.slice(1, 3), 16),
  parseInt(s.slice(3, 5), 16),
  parseInt(s.slice(5, 7), 16),
];
const STOP_RGB = STOPS.map(([p, c]) => [p, hex(c)]);

function gradientRow(y) {
  const t = (y / (H - 1)) * 100;
  for (let i = 0; i < STOP_RGB.length - 1; i++) {
    const [p0, a] = STOP_RGB[i];
    const [p1, b] = STOP_RGB[i + 1];
    if (t >= p0 && t <= p1) {
      const k = p1 === p0 ? 0 : (t - p0) / (p1 - p0);
      return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
    }
  }
  return STOP_RGB[STOP_RGB.length - 1][1].slice();
}

const load = async (file, fit = 'fill') =>
  (await sharp(file).resize(W, H, { fit }).ensureAlpha().raw().toBuffer({ resolveWithObject: true })).data;

/* 可分离形态学：腐蚀/膨胀各跑一遍水平、一遍垂直，等价于方形结构元。
   半径 r 的方形核能把「比 2r 细的亮结构」整段吃掉，而大范围柔光几乎不动。 */
function morph(src, w, h, r, isMax) {
  const tmp = new Float32Array(w * h);
  const dst = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    const row = y * w;
    for (let x = 0; x < w; x++) {
      let v = src[row + x];
      for (let d = -r; d <= r; d++) {
        const xx = x + d;
        if (xx < 0 || xx >= w) continue;
        const s = src[row + xx];
        if (isMax ? s > v : s < v) v = s;
      }
      tmp[row + x] = v;
    }
  }
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) {
      let v = tmp[y * w + x];
      for (let d = -r; d <= r; d++) {
        const yy = y + d;
        if (yy < 0 || yy >= h) continue;
        const s = tmp[yy * w + x];
        if (isMax ? s > v : s < v) v = s;
      }
      dst[y * w + x] = v;
    }
  }
  return dst;
}
const erode = (s, w, h, r) => morph(s, w, h, r, false);
const dilate = (s, w, h, r) => morph(s, w, h, r, true);

async function main() {
  const [mock, char, beams] = await Promise.all([
    load(MOCK, 'cover'),
    load(CHARACTER),
    load(BEAMS),
  ]);

  // G：纵向渐变，每行一个色
  const G = new Float32Array(H * 3);
  for (let y = 0; y < H; y++) {
    const c = gradientRow(y);
    G[y * 3] = c[0]; G[y * 3 + 1] = c[1]; G[y * 3 + 2] = c[2];
  }

  // P0 = character over lighten(G, beams)
  const P0 = new Float32Array(W * H * 3);
  const alpha = new Float32Array(W * H);
  for (let y = 0; y < H; y++) {
    const gr = G[y * 3], gg = G[y * 3 + 1], gb = G[y * 3 + 2];
    for (let x = 0; x < W; x++) {
      const p = y * W + x, i4 = p * 4, i3 = p * 3;
      const ab = beams[i4 + 3] / 255;
      const ac = char[i4 + 3] / 255;
      alpha[p] = ac;
      // lighten：取较亮者，再按 beams 自身 alpha 与原底混合
      const bR = gr + (Math.max(gr, beams[i4]) - gr) * ab;
      const bG = gg + (Math.max(gg, beams[i4 + 1]) - gg) * ab;
      const bB = gb + (Math.max(gb, beams[i4 + 2]) - gb) * ab;
      // character over
      P0[i3] = bR + (char[i4] - bR) * ac;
      P0[i3 + 1] = bG + (char[i4 + 1] - bG) * ac;
      P0[i3 + 2] = bB + (char[i4 + 2] - bB) * ac;
    }
  }

  // L = (M - P0) / (1 - P0)，逐通道，软遮罩
  const L = new Float32Array(W * H * 3);
  let sumBefore = 0, sumAfter = 0, sumCharBefore = 0, sumCharAfter = 0, nChar = 0;
  for (let p = 0; p < W * H; p++) {
    const i4 = p * 4, i3 = p * 3;
    const a = alpha[p];
    const inChar = a > 0.08;
    for (let c = 0; c < 3; c++) {
      const p0 = P0[i3 + c];
      const m = mock[i4 + c];
      sumBefore += Math.abs(m - p0);
      if (inChar) sumCharBefore += Math.abs(m - p0);

      let l = 0;
      if (a > ALPHA_MIN) {
        const den = 1 - p0 / 255;
        // 接近白色的地方除法会把 8bit 量化噪声放大几十倍，直接放弃
        l = den < 0.03 ? 0 : ((m - p0) / 255 / den) * a;
      }
      l = l < 0 ? 0 : l > 1 ? 1 : l;
      L[i3 + c] = l;

      const after = p0 + l * 255 * (1 - p0 / 255);
      sumAfter += Math.abs(m - after);
      if (inChar) sumCharAfter += Math.abs(m - after);
    }
    if (inChar) nChar += 3;
  }

  console.log(`整体平均差   ${(sumBefore / (W * H * 3)).toFixed(2)} → ${(sumAfter / (W * H * 3)).toFixed(2)}`);
  console.log(`人物区平均差 ${(sumCharBefore / nChar).toFixed(2)} → ${(sumCharAfter / nChar).toFixed(2)}`);

  // 瑕疵抑制：设计稿自带的橙色选框（线宽 2~3px）+ 方形控制点（约 10px）会被误判成光。
  // 用形态学开运算做「离群检测」：开运算 = 先腐蚀再膨胀，能把比结构元细的亮结构整段抹掉，
  // 而大范围柔光保持不变。只把「明显高于开运算结果」的像素替换掉，其余原样保留，
  // 这样人物手指、发梢这类细但真实的光不会被误伤。
  const R = new Float32Array(W * H * 3);
  let killed = 0;
  for (let c = 0; c < 3; c++) {
    const plane = new Float32Array(W * H);
    for (let p = 0; p < W * H; p++) plane[p] = L[p * 3 + c];
    const open = dilate(erode(plane, W, H, 8), W, H, 8);
    for (let p = 0; p < W * H; p++) {
      const v = plane[p];
      const out = v - open[p] > 0.03 ? open[p] : v;
      if (out !== v && c === 1) killed++;
      R[p * 3 + c] = out;
    }
  }

  // 底栏带清零：y > 1080 - 52 是固定底栏（--bar-h 在 1080 高时 51.84px），
  // 它盖住了画面，但设计稿里这带上有页脚文字，会被反解成一条亮字。
  const BAR_TOP = Math.floor(H - 54);
  for (let y = BAR_TOP; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i3 = (y * W + x) * 3;
      R[i3] = 0; R[i3 + 1] = 0; R[i3 + 2] = 0;
    }
  }
  console.log(`中值兜底修正 ${killed} 像素；底栏带 y≥${BAR_TOP} 已清零`);

  const rgb = Buffer.alloc(W * H * 3);
  for (let i = 0; i < W * H * 3; i++) rgb[i] = Math.round(R[i] * 255);

  mkdirSync(DIAG_DIR, { recursive: true });
  await sharp(rgb, { raw: { width: W, height: H, channels: 3 } })
    .png().toFile(resolve(DIAG_DIR, 'light-raw.png'));

  await sharp(rgb, { raw: { width: W, height: H, channels: 3 } })
    .blur(1.6)
    .webp({ quality: 88, effort: 6 })
    .toFile(OUT);

  const meta = await sharp(OUT).metadata();
  const { size } = await import('node:fs').then((m) => m.statSync(OUT));
  console.log(`已写入 public/media/hero/light.webp  ${meta.width}×${meta.height}  ${(size / 1024).toFixed(1)} KB`);
}

main().catch((e) => { console.error(e); process.exit(1); });
