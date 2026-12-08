#!/usr/bin/env node
// Build-time QR for the portfolio home URL (T23). Runs as `prebuild` and via `npm run qr`.
// Output: public/qr/portfolio-qr.png (1024px) + public/qr/portfolio-qr.svg
// Error correction H (30%), 4-module quiet zone, always dark-on-light (scans in dark mode too).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import QRCode from "qrcode";
import { resolveSiteUrl } from "./site-url.mjs";

const root = process.cwd();
const outDir = join(root, "public", "qr");
const { url, placeholder } = resolveSiteUrl(root);

const opts = {
  errorCorrectionLevel: "H",
  margin: 4,
  color: { dark: "#0c0d0f", light: "#ffffff" },
};

mkdirSync(outDir, { recursive: true });
const png = await QRCode.toBuffer(url, { ...opts, type: "png", width: 1024 });
writeFileSync(join(outDir, "portfolio-qr.png"), png);
const svg = await QRCode.toString(url, { ...opts, type: "svg" });
writeFileSync(join(outDir, "portfolio-qr.svg"), svg);

if (placeholder) {
  console.warn(
    `\x1b[33m[qr] WARNING: NEXT_PUBLIC_SITE_URL is not set — QR encodes the PLACEHOLDER ${url}.\n` +
      `[qr] Set NEXT_PUBLIC_SITE_URL to the real production URL and rebuild before sharing the QR.\x1b[0m`,
  );
}
console.log(`[qr] wrote public/qr/portfolio-qr.{png,svg} → ${url}${placeholder ? " (placeholder)" : ""}`);
