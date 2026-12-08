// Builds the 2-page A4 CV (TR + EN) as PDF with headless Chrome.
//   node scripts/build-cv.mjs            -> public/cv/furkan-demirbozan-cv-{tr,en}.pdf
//   node scripts/build-cv.mjs --html     -> also keep the rendered HTML in cv/.out/ for previewing
// Template: cv/cv.html · Data: cv/data.{tr,en}.json · Fonts: node_modules/geist · Photo: public/images/profile.jpg
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, dirname } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath, pathToFileURL } from "node:url";
import { resolveSiteUrl } from "./site-url.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const CHROME = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const keepHtml = process.argv.includes("--html");

const site = resolveSiteUrl(root);
if (site.placeholder) {
  console.warn(`[cv] NEXT_PUBLIC_SITE_URL not set -> placeholder ${site.url} (deploy sonrası güncellenecek)`);
}

// Contact values shared by both languages (mirrors content/site.ts).
const contact = {
  email: "furkan97demirbozan@gmail.com",
  phone: { e164: "+905426229798", display: "+90 542 622 97 98" },
  site: site.url,
  linkedin: "https://www.linkedin.com/in/furkan-demirbozan/",
  github: "https://github.com/furkandemirbozan",
};

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const bare = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const fileUrl = (p) => pathToFileURL(p).href;

function heading(n, label) {
  return `<h2><span class="n">${String(n).padStart(2, "0")}</span>${esc(label)}</h2>`;
}

function header(d) {
  const photo = fileUrl(join(root, "public/images/profile.jpg"));
  const items = [
    `<li>${esc(d.contact.location)}</li>`,
    `<li><a href="mailto:${contact.email}">${esc(contact.email)}</a></li>`,
    `<li><a href="tel:${contact.phone.e164}">${esc(contact.phone.display)}</a></li>`,
    `<li><a href="${esc(contact.site)}">${esc(bare(contact.site))}</a></li>`,
    `<li><a href="${esc(contact.linkedin)}">${esc(bare(contact.linkedin))}</a></li>`,
    `<li><a href="${esc(contact.github)}">${esc(bare(contact.github))}</a></li>`,
  ];
  return `<header class="hd">
  <img class="ph" src="${photo}" alt="${esc(d.photoAlt)}">
  <div><h1>${esc(d.name)}</h1><p class="role">${esc(d.title)}</p></div>
  <ul class="contact" aria-label="${esc(d.labels.contactList)}">${items.join("")}</ul>
</header>`;
}

function runningHeader(d) {
  return `<div class="run"><b>${esc(d.name)}</b><span>${esc(d.title)} · ${esc(bare(contact.site))}</span></div>`;
}

const bullets = (pts) => `<ul class="bul">${pts.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>`;

const sections = {
  summary: (d, n) => `<section class="sec">${heading(n, d.labels.summary)}<p class="summary">${esc(d.summary)}</p></section>`,

  experience: (d, n) =>
    `<section class="sec">${heading(n, d.labels.experience)}${d.experience
      .map(
        (j) => `<article class="job${j.compact ? " compact" : ""}">
  <div><div class="job-hd"><h3>${esc(j.role)}<span class="sep">·</span><span class="org">${esc(j.org)}</span>${
    j.orgNote ? `<span class="sub">${esc(j.orgNote)}</span>` : ""
  }</h3>${
    j.compact ? "" : `<span class="dates">${esc(j.dates)}</span>`
  }</div></div>${
    j.compact ? `<span class="dates" style="align-self:start">${esc(j.dates)}</span>` : ""
  }
  ${bullets(j.points)}
</article>`,
      )
      .join("")}</section>`,

  skills: (d, n) =>
    `<section class="sec">${heading(n, d.labels.skills)}<dl class="skills">${d.skills
      .map((g) => `<dt>${esc(g.label)}</dt><dd>${g.items.map(esc).join('<i aria-hidden="true">·</i> ')}</dd>`)
      .join("")}</dl></section>`,

  projects: (d, n) =>
    `<section class="sec">${heading(n, d.labels.projects)}${d.projects
      .map(
        (p) => `<article class="proj${p.featured ? " featured" : ""}">
  <div class="proj-hd">
    <h3>${esc(p.name)} <span class="kind">${esc(p.kind)}</span>${p.featured ? `<span class="badge">${esc(d.labels.featured)}</span>` : ""}</h3>
    <p class="meta">${esc(p.status)}${p.link ? ` · <a href="${esc(p.link.href)}">${esc(p.link.text)}</a>` : ""}</p>
  </div>
  <p class="pitch">${esc(p.pitch)}</p>
  ${bullets(p.points)}
  <ul class="chips">${p.stack.map((s) => `<li>${esc(s)}</li>`).join(" ")}</ul>
</article>`,
      )
      .join("")}</section>`,

  other: (d, n) =>
    `<section class="sec">${heading(n, d.labels.other)}<ul class="other">${d.other
      .map(
        (o) =>
          `<li><h3>${esc(o.name)} <span>${esc(o.meta)}</span></h3><p>${esc(o.text)}</p><p class="st">${esc(o.stack)}</p></li>`,
      )
      .join("")}</ul></section>`,

  educationLanguages: (d, n) => `<div class="split">
  <section class="sec">${heading(n, d.labels.education)}<ul class="edu">${d.education
    .map(
      (e) =>
        `<li><div class="edu-hd"><h3>${esc(e.org)} <span>· ${esc(e.program)}</span></h3><span class="d">${esc(e.dates)}</span></div>${
          e.note ? `<p>${esc(e.note)}</p>` : ""
        }</li>`,
    )
    .join("")}</ul></section>
  <section class="sec">${heading(n + 1, d.labels.languages)}<ul class="langs">${d.languages
    .map((l) => `<li>${esc(l.name)} <span>${esc(l.level)}</span></li>`)
    .join("")}</ul></section>
</div>`,
};

// Page layout: which sections go on which page (numbers run across pages).
const layout = [
  ["summary", "experience", "skills", "educationLanguages"],
  ["projects", "other"],
];

function render(d) {
  let n = 1;
  const pages = layout.map((ids, i) => {
    const body = ids
      .map((id) => {
        const html = sections[id](d, n);
        n += id === "educationLanguages" ? 2 : 1;
        return html;
      })
      .join("\n");
    return `<main class="page">
${i === 0 ? header(d) : runningHeader(d)}
<div class="page-body">${body}</div>
<footer class="page-foot"><span>${esc(d.name)} — ${esc(d.title)}</span><span>${esc(d.labels.page)} ${i + 1} / ${layout.length}</span></footer>
</main>`;
  });
  const tpl = readFileSync(join(root, "cv/cv.html"), "utf8");
  return tpl
    .replace("{{lang}}", d.lang)
    .replace("{{title}}", esc(d.docTitle))
    .replaceAll("{{fontDir}}", fileUrl(join(root, "node_modules/geist/dist/fonts")))
    .replace("{{content}}", pages.join("\n"));
}

if (!existsSync(CHROME)) {
  console.error(`[cv] Chrome not found at ${CHROME} (set CHROME_PATH)`);
  process.exit(1);
}

const work = mkdtempSync(join(tmpdir(), "cv-build-"));
const profile = join(work, "chrome-profile");
const outDir = join(root, "public/cv");
mkdirSync(outDir, { recursive: true });
let failed = false;

try {
  for (const lang of ["tr", "en"]) {
    const data = JSON.parse(readFileSync(join(root, `cv/data.${lang}.json`), "utf8"));
    const htmlPath = join(work, `cv.${lang}.html`);
    writeFileSync(htmlPath, render(data));
    if (keepHtml) {
      mkdirSync(join(root, "cv/.out"), { recursive: true });
      writeFileSync(join(root, `cv/.out/cv.${lang}.html`), readFileSync(htmlPath));
    }
    const common = ["--headless=new", "--disable-gpu", "--no-first-run", `--user-data-dir=${profile}`, "--allow-file-access-from-files"];

    // 1) Overflow probe: the template marks <body data-overflow="..."> once fonts are ready.
    const dom = execFileSync(CHROME, [...common, "--virtual-time-budget=4000", "--dump-dom", fileUrl(htmlPath)], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
    const overflow = dom.match(/data-overflow="([^"]*)"/)?.[1] ?? "unknown";
    if (overflow !== "none") {
      console.error(`[cv] ${lang}: page overflow -> ${overflow}`);
      failed = true;
    }

    // 2) Print.
    const out = join(outDir, `furkan-demirbozan-cv-${lang}.pdf`);
    execFileSync(
      CHROME,
      [...common, "--no-pdf-header-footer", "--virtual-time-budget=4000", `--print-to-pdf=${out}`, fileUrl(htmlPath)],
      { stdio: ["ignore", "ignore", "ignore"] },
    );
    const pdf = readFileSync(out, "latin1");
    const pages = (pdf.match(/\/Type\s*\/Page[^s]/g) || []).length;
    console.log(`[cv] ${lang}: ${out.replace(root + "/", "")} · ${pages} page(s) · overflow=${overflow}`);
    if (pages !== 2) failed = true;
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}

if (failed) {
  console.error("[cv] FAILED: each CV must be exactly 2 A4 pages without overflow.");
  process.exit(1);
}
