import { readFileSync } from 'node:fs';

/**
 * 读取 WebP 画布尺寸（不依赖任何图像库，只解析容器头）。
 * 用于构建期校验分层素材是否与设计稿画布一致，避免放错尺寸时把版式撑坏。
 * 支持三种子格式：VP8X（扩展/带 alpha）、VP8（有损）、VP8L（无损）。
 */
export function webpSize(file: string): { width: number; height: number } | null {
  let buf: Buffer;
  try {
    buf = readFileSync(file);
  } catch {
    return null;
  }
  if (buf.length < 30) return null;
  if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') return null;

  const chunk = buf.toString('ascii', 12, 16);
  if (chunk === 'VP8X') {
    // 24: canvas width-1 (24bit LE)，27: canvas height-1 (24bit LE)
    return { width: buf.readUIntLE(24, 3) + 1, height: buf.readUIntLE(27, 3) + 1 };
  }
  if (chunk === 'VP8 ') {
    // 26: 宽 14bit，28: 高 14bit
    return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
  }
  if (chunk === 'VP8L') {
    const bits = buf.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  return null;
}
