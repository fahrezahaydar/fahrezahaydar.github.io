#!/usr/bin/env node
/**
 * Image pipeline (M5f) — generates responsive AVIF + WebP variants for the 5
 * Nutritionist Website screenshots.
 *
 * Source (raw, never shipped): docs/reference/project-assets/<key>.png (1440×1100)
 * Output (committed, shipped): public/images/projects/nutritionist/<key>-<width>.<avif|webp>
 *
 * Run: npm run prepare:images
 */
import { mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceDir = path.join(root, 'docs/reference/project-assets');
const outputDir = path.join(root, 'public/images/projects/nutritionist');

const KEYS = ['nextnutri-home', 'nextnutri-pricing', 'svelte-home', 'svelte-team', 'jaspr-home'];
const WIDTHS = [480, 800, 1200];

await mkdir(outputDir, { recursive: true });

let generated = 0;
let totalBytes = 0;

for (const key of KEYS) {
  const source = path.join(sourceDir, `${key}.png`);
  const info = await stat(source).catch(() => null);
  if (!info?.isFile()) {
    console.error(`✗ Missing source screenshot: ${source}`);
    process.exit(1);
  }

  for (const width of WIDTHS) {
    const base = sharp(source).resize({ width, withoutEnlargement: true });

    for (const format of ['avif', 'webp']) {
      const fileName = `${key}-${width}.${format}`;
      const target = path.join(outputDir, fileName);
      const pipeline =
        format === 'avif'
          ? base.clone().avif({ quality: 50, effort: 4 })
          : base.clone().webp({ quality: 78 });
      const result = await pipeline.toFile(target);
      generated += 1;
      totalBytes += result.size;
      console.log(
        `  ✓ ${fileName} (${(result.size / 1024).toFixed(1)} KB, ${result.width}×${result.height})`,
      );
    }
  }
}

console.log(
  `✓ Generated ${generated} image files (${(totalBytes / 1024).toFixed(0)} KB total) in public/images/projects/nutritionist/`,
);
