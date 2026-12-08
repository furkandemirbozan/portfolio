#!/usr/bin/env node
// Decodes public/qr/portfolio-qr.png and asserts it encodes the resolved site URL (T23).
// Usage: npm run qr:verify   (exit 1 on mismatch)
import { readFileSync } from "node:fs";
import { join } from "node:path";
import jsQR from "jsqr";
import { PNG } from "pngjs";
import { resolveSiteUrl } from "./site-url.mjs";

const root = process.cwd();
const { url, placeholder } = resolveSiteUrl(root);
const file = join(root, "public", "qr", "portfolio-qr.png");
const png = PNG.sync.read(readFileSync(file));
const code = jsQR(new Uint8ClampedArray(png.data), png.width, png.height);

if (!code) {
  console.error(`[qr:verify] FAIL — could not decode ${file}`);
  process.exit(1);
}
if (code.data !== url) {
  console.error(`[qr:verify] FAIL — decoded "${code.data}" but expected "${url}". Run \`npm run qr\`.`);
  process.exit(1);
}
console.log(
  `[qr:verify] OK — ${png.width}x${png.height}px, version ${code.version}, decodes to ${code.data}` +
    (placeholder ? " (PLACEHOLDER — set NEXT_PUBLIC_SITE_URL)" : ""),
);
