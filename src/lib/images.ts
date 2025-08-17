import fs from "node:fs";
import path from "node:path";

const publicImgDir = path.join(process.cwd(), "public", "img");

export function getExistingFigmaImages(): string[] {
  try {
    const files = fs.readdirSync(publicImgDir).filter((f) => /^img_\d+\.jpg$/i.test(f));
    const sorted = files
      .map((f) => ({ f, n: Number((f.match(/img_(\d+)\.jpg/i) || [])[1]) }))
      .sort((a, b) => a.n - b.n)
      .map(({ f }) => `/img/${f}`);
    return sorted;
  } catch {
    return [];
  }
}

const existing = getExistingFigmaImages();

export function img(index: number): string | null {
  if (!existing.length) return null;
  const clamped = Math.max(0, Math.min(existing.length - 1, index));
  return existing[clamped] || null;
}

export const figmaImagePaths: string[] = existing;
