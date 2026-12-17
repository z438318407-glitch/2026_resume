#!/usr/bin/env python3
"""
方案一：超长图分段生成器
=====================================================================
目的：把手机舞台里滚动展示的超长图（h>2400）切成多段，滚动到哪段
才加载哪段，避免一次把整张 1080×12000 的图解码进内存。

关键：切点必须避开文字。用「逐行水平梯度」找文字稀疏带——
纯色/空白行的水平梯度接近 0，文字行梯度高。在每个目标切点附近
±SEARCH 范围内取梯度最低的一段，把切缝落进去，绝不横穿文字。

产物：
  public/media/__segments/<原相对路径>/<basename>__pN.webp
  src/data/longSegments.ts   —— 原图URL -> 段清单（含每段尺寸）

原图保留不删除，作为降级兜底。可用 --verify-only 只打印切点报告。

用法：python3 scripts/split_long_images.py
"""
import os
import sys
import math
from PIL import Image, ImageChops

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MEDIA = os.path.join(ROOT, 'public', 'media')
SEGDIR = os.path.join(MEDIA, '__segments')
MANIFEST = os.path.join(ROOT, 'src', 'data', 'longSegments.ts')

MIN_H = 2400          # 超过这个高度才切
TARGET_SEG_PX = 1750  # 每段目标原图像素高度
SEARCH = 480          # 切点在目标位置附近的搜索半径（像素）
WINDOW = 15           # 梯度平滑窗口（行）
WEBP_Q = 86           # 分段编码质量（文字清晰度优先）
VERIFY_ONLY = '--verify-only' in sys.argv


def row_gradients(im):
    """返回每一行的平均水平梯度（文字/图案密集处高，纯色带接近0）。
    用 Pillow 的 C 层差分 + BOX 缩放，避免 Python 逐像素循环。"""
    gray = im.convert('L')
    shifted = ImageChops.offset(gray, 1, 0)
    diff = ImageChops.difference(gray, shifted)
    return list(diff.resize((1, gray.height), Image.BOX).getdata())


def choose_bounds(h):
    n = max(2, math.ceil(h / TARGET_SEG_PX))
    targets = [round(h * i / n) for i in range(1, n)]
    bounds = [0]
    for t in targets:
        lo = max(12, t - SEARCH)
        hi = min(h - 12, t + SEARCH)
        best_y, best_v = t, float('inf')
        for y in range(lo, hi):
            v = sum(grads[y:y + WINDOW]) / WINDOW
            if v < best_v:
                best_v, best_y = v, y + WINDOW // 2
        # 保证段长不会因切点漂移而过短
        if best_y - bounds[-1] < h / n * 0.45:
            best_y = t
        bounds.append(best_y)
    bounds.append(h)
    return bounds


def main():
    global grads
    files = []
    for dpath, _, fns in os.walk(MEDIA):
        if '__segments' in dpath.replace(os.sep, '/'):
            continue
        for fn in fns:
            if fn.lower().endswith('.webp'):
                files.append(os.path.join(dpath, fn))
    files.sort()

    manifest = {}
    total_segs = 0
    for path in files:
        im = Image.open(path)
        w, h = im.size
        if h <= MIN_H:
            continue
        grads = row_gradients(im)
        avg = sum(grads) / len(grads)
        bounds = choose_bounds(h)
        rel = os.path.relpath(path, MEDIA).replace(os.sep, '/')       # 01-visual/xx.webp
        url = '/media/' + rel
        out_dir = os.path.join(SEGDIR, os.path.dirname(rel))
        os.makedirs(out_dir, exist_ok=True)
        base = os.path.splitext(os.path.basename(path))[0]
        segs = []
        warn = []
        for i in range(len(bounds) - 1):
            y0, y1 = bounds[i], bounds[i + 1]
            # 切点质量：只评估真实切缝（i>0）；i=0 是图片顶部标题，不是切缝
            if i > 0:
                gy = grads[min(y0, h - 1)]
                tag = 'OK' if gy < avg * 0.7 else ('一般' if gy < avg else '注意')
                if tag == '注意':
                    warn.append((y0, round(gy, 2)))
            seg_name = f'{base}__p{i}.webp'
            seg_path = os.path.join(out_dir, seg_name)
            if not VERIFY_ONLY:
                im.crop((0, y0, w, y1)).save(seg_path, 'WEBP', quality=WEBP_Q, method=4)
            sub = os.path.dirname(rel)
            seg_url = '/media/__segments/' + (sub + '/' if sub else '') + seg_name
            segs.append({'src': seg_url, 'w': w, 'h': y1 - y0, 'y0': y0, 'y1': y1})
        manifest[url] = segs
        total_segs += len(segs)
        flag = '  ⚠ ' + str(warn) if warn else ''
        print(f'{os.path.basename(path):24s} {w}x{h}  {len(segs)}段 均梯度{avg:.2f}{flag}')

    if VERIFY_ONLY:
        print(f'\n[验证] {len(manifest)} 张长图，可切 {total_segs} 段（未写文件）')
        return

    # 写 manifest（TS 模块，供 CaseDrawer import 并序列化到客户端）
    lines = [
        '/** 由 scripts/split_long_images.py 生成，请勿手改。',
        ' * 方案一：超长图分段清单。key=原图URL，value=按纵向顺序的段。',
        ' * 每段 w/h 为原始像素尺寸，用于加载前占位（aspect-ratio）。 */',
        'export interface LongSegment { src: string; w: number; h: number; y0: number; y1: number; }',
        'export const longSegments: Record<string, LongSegment[]> = {',
    ]
    for url, segs in manifest.items():
        lines.append(f'  {url!r}: [')
        for s in segs:
            lines.append(f"    {{ src: {s['src']!r}, w: {s['w']}, h: {s['h']}, y0: {s['y0']}, y1: {s['y1']} }},")
        lines.append('  ],')
    lines.append('};')
    lines.append('')
    os.makedirs(os.path.dirname(MANIFEST), exist_ok=True)
    with open(MANIFEST, 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines))

    # 体积报告
    seg_bytes = 0
    for dpath, _, fns in os.walk(SEGDIR):
        for fn in fns:
            if fn.endswith('.webp'):
                seg_bytes += os.path.getsize(os.path.join(dpath, fn))
    print(f'\n完成：{len(manifest)} 张长图 → {total_segs} 段')
    print(f'分段总目录 {seg_bytes/1024/1024:.2f} MB')
    print(f'清单写入 {os.path.relpath(MANIFEST, ROOT)}')


if __name__ == '__main__':
    main()
