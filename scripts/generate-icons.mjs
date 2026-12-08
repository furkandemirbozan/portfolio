#!/usr/bin/env node
// One-off (T23): rasterises app/icon.svg into app/apple-icon.png (180x180, opaque, no rounding —
// iOS applies its own mask). Re-run after changing the monogram: `node scripts/generate-icons.mjs`.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createElement as h } from "react";
import { ImageResponse } from "next/dist/compiled/@vercel/og/index.node.js";

const root = process.cwd();
// Apple touch icon: square (no rx) so iOS' mask doesn't show graphite corners on light wallpapers.
const svg = readFileSync(join(root, "app", "icon.svg"), "utf8").replace(/ rx="14"/, "");
const src = `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
const res = new ImageResponse(
  h("div", { style: { display: "flex", width: "100%", height: "100%" } }, h("img", { src, width: 180, height: 180 })),
  { width: 180, height: 180 },
);
writeFileSync(join(root, "app", "apple-icon.png"), Buffer.from(await res.arrayBuffer()));
console.log("[icons] wrote app/apple-icon.png (180x180)");
