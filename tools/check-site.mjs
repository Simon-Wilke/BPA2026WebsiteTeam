#!/usr/bin/env node
// Dev-only site checker. No dependencies. Run from the project root:
//   node tools/check-site.mjs
// Checks links, anchors, asset references, page metadata, shared header and
// footer consistency, and the integrity of the data in js/data.js.

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pages = readdirSync(root).filter((f) => f.endsWith(".html")).sort();
const problems = [];
const fail = (page, msg) => problems.push(`${page}: ${msg}`);

const html = Object.fromEntries(pages.map((p) => [p, readFileSync(join(root, p), "utf8")]));
const idsOf = (src) => new Set([...src.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const ids = Object.fromEntries(pages.map((p) => [p, idsOf(html[p])]));

// Load data.js in a sandbox so references can be checked.
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(readFileSync(join(root, "js/data.js"), "utf8"), sandbox);
const data = sandbox.window.Marlowby.data;

const titles = new Map();
const descriptions = new Map();
const normalize = (block) => block.replace(/\saria-current="page"/g, "");
const shared = { header: null, footer: null };

for (const page of pages) {
  const src = html[page];

  // Metadata
  const title = (src.match(/<title>([^<]+)<\/title>/) || [])[1];
  const desc = (src.match(/<meta name="description" content="([^"]+)"/) || [])[1];
  if (!title) fail(page, "missing <title>");
  if (!desc) fail(page, "missing meta description");
  if (title) { if (titles.has(title)) fail(page, `duplicate title (also ${titles.get(title)})`); titles.set(title, page); }
  if (desc) { if (descriptions.has(desc)) fail(page, `duplicate description (also ${descriptions.get(desc)})`); descriptions.set(desc, page); }
  if (!/<html lang="en"/.test(src)) fail(page, "missing html lang");
  if (!/name="viewport"/.test(src)) fail(page, "missing viewport meta");

  // Headings
  const h1s = (src.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) fail(page, `expected 1 <h1>, found ${h1s}`);

  // Images
  for (const m of src.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="/.test(m[0])) fail(page, `image without alt: ${m[0].slice(0, 80)}`);
    if (!/\swidth="/.test(m[0]) || !/\sheight="/.test(m[0])) fail(page, `image without width/height: ${m[0].slice(0, 80)}`);
  }

  // Links and anchors
  for (const m of src.matchAll(/<a\b[^>]*\shref="([^"]*)"/g)) {
    const href = m[1];
    if (href === "#" || href === "") { fail(page, `placeholder link href="${href}"`); continue; }
    if (/^(https?:|mailto:|tel:)/.test(href)) continue;
    const [pathPart, hash] = href.split("#");
    const target = pathPart ? pathPart.split("?")[0] : page;
    if (!existsSync(join(root, target))) { fail(page, `broken link: ${href}`); continue; }
    if (hash && target.endsWith(".html") && !ids[target]?.has(hash)) {
      // Anchors for data-rendered content live in the static markup, so this should resolve.
      fail(page, `missing anchor #${hash} in ${target}`);
    }
  }

  // Asset references
  for (const m of src.matchAll(/(?:src|href|srcset)="((?:css|js|assets)\/[^"]+)"/g)) {
    if (!existsSync(join(root, m[1]))) fail(page, `missing asset: ${m[1]}`);
  }

  // Shared header/footer
  const header = (src.match(/<header class="site-header">[\s\S]*?<\/header>/) || [])[0];
  const footer = (src.match(/<footer class="site-footer">[\s\S]*?<\/footer>/) || [])[0];
  if (!header) fail(page, "missing site header");
  if (!footer) fail(page, "missing site footer");
  if (header) { const n = normalize(header); if (shared.header === null) shared.header = n; else if (n !== shared.header) fail(page, "header differs from other pages"); }
  if (footer) { if (shared.footer === null) shared.footer = footer; else if (footer !== shared.footer) fail(page, "footer differs from other pages"); }
  if (!/class="skip-link"/.test(src)) fail(page, "missing skip link");
  if (!/<main id="main"/.test(src)) fail(page, "missing <main id=\"main\">");
}

// Links created by JavaScript from data
const hasId = (list, id) => list.some((x) => x.id === id);
for (const c of data.cities) {
  if (!existsSync(join(root, "assets/img", `${c.photo}.webp`)) || !existsSync(join(root, "assets/img", `${c.photo}.jpg`))) problems.push(`data: missing photo files for city ${c.id}`);
  if (!data.photos[c.photo]) problems.push(`data: photo metadata missing for ${c.photo}`);
}
for (const i of data.items) {
  if (i.maker && !hasId(data.makers, i.maker)) problems.push(`data: item ${i.id} references unknown maker ${i.maker}`);
}
for (const [name, list] of Object.entries({ cities: data.cities, makers: data.makers, items: data.items, plans: data.plans })) {
  const seen = new Set();
  for (const x of list) { if (seen.has(x.id)) problems.push(`data: duplicate ${name} id ${x.id}`); seen.add(x.id); }
}
if (!hasId(data.cities, data.edition.cityId)) problems.push("data: edition city does not exist");
for (const plan of data.plans) {
  if (plan.total !== plan.perMonth * plan.months) problems.push(`data: plan ${plan.id} total does not equal per-box price times editions`);
}

if (problems.length) {
  console.error(`Found ${problems.length} problem(s):\n- ` + problems.join("\n- "));
  process.exit(1);
}
console.log(`OK: ${pages.length} pages checked, no problems found.`);
