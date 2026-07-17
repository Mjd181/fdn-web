#!/usr/bin/env node
/**
 * Translation coverage report for FDN website.
 * Run: node scripts/translation-coverage.mjs
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = join(import.meta.dirname ?? __dirname, "..");

function loadJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

function flattenKeys(obj, prefix = "") {
  const keys = [];
  for (const [key, value] of Object.entries(obj ?? {})) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === "object" && !Array.isArray(value)) {
      keys.push(...flattenKeys(value, path));
    } else {
      keys.push(path);
    }
  }
  return keys;
}

function listRoutes(dir, base = "") {
  const routes = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const rel = base ? `${base}/${entry}` : entry;
    if (statSync(full).isDirectory()) {
      if (entry.startsWith("(") || entry === "api" || entry === "_next") continue;
      routes.push(...listRoutes(full, rel));
    } else if (entry === "page.tsx" || entry === "not-found.tsx") {
      routes.push(`/${base}`.replace(/\/+/g, "/").replace(/^\//, "") || "/");
    }
  }
  return routes;
}

function listComponents(dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      files.push(...listComponents(full));
    } else if (/\.(tsx|ts)$/.test(entry)) {
      files.push(relative(root, full));
    }
  }
  return files;
}

function scanHardcodedStrings(filePath) {
  const content = readFileSync(filePath, "utf8");
  const issues = [];
  const patterns = [
    /(?:eyebrow|title|description|placeholder|label)=["']([A-Z][^"']{6,})["']/g,
    /\{ name: ["'](Home|About|Careers|Contact)["']/g,
    /SectionHeading[^>]*>([A-Z][^<{]{8,})</g,
  ];
  for (const pattern of patterns) {
    let match;
    while ((match = pattern.exec(content)) !== null) {
      issues.push(match[1] ?? match[0]);
    }
  }
  return issues;
}

const en = loadJson(join(root, "messages/en.json"));
const ar = loadJson(join(root, "messages/ar.json"));

const enKeys = new Set(flattenKeys(en));
const arKeys = new Set(flattenKeys(ar));

const missingInAr = [...enKeys].filter((k) => !arKeys.has(k));
const missingInEn = [...arKeys].filter((k) => !enKeys.has(k));

const localeDir = join(root, "app/[locale]");
const pagesChecked = listRoutes(localeDir).sort();
const componentsChecked = listComponents(join(root, "components")).length;

const pageFiles = [];
function walkPages(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walkPages(full);
    else if (entry.endsWith(".tsx")) pageFiles.push(full);
  }
}
walkPages(localeDir);

const hardcodedHits = [];
for (const file of pageFiles) {
  const hits = scanHardcodedStrings(file);
  if (hits.length) hardcodedHits.push({ file: relative(root, file), hits: [...new Set(hits)].slice(0, 5) });
}

const contentSections = ["services", "jobs", "projects", "articles", "about"];
const contentCoverage = contentSections.map((section) => {
  const enSection = en.content?.[section] ?? {};
  const arSection = ar.content?.[section] ?? {};
  const slugs = new Set([...Object.keys(enSection), ...Object.keys(arSection)]);
  let full = 0;
  for (const slug of slugs) {
    if (slug === "hero") continue;
    const enKeysForSlug = flattenKeys(enSection[slug] ?? {}).length;
    const arKeysForSlug = flattenKeys(arSection[slug] ?? {}).length;
    if (enKeysForSlug > 0 && arKeysForSlug >= enKeysForSlug * 0.9) full += 1;
  }
  const total = [...slugs].filter((s) => s !== "hero").length;
  return { section, total, full, pct: total ? Math.round((full / total) * 100) : 100 };
});

const careersUiGroups = ["benefits.items", "culture.values", "recruitment.steps", "faq.items"];
const careersUiOk = careersUiGroups.every((path) => {
  const parts = path.split(".");
  let node = ar.careersUi;
  for (const p of parts) node = node?.[p];
  return node && Object.keys(node).length > 0;
});

const parityPct = Math.round(
  ((enKeys.size - missingInAr.length) / Math.max(enKeys.size, 1)) * 100,
);
const contentPct = Math.round(
  contentCoverage.reduce((s, c) => s + c.pct, 0) / contentCoverage.length,
);
const coveragePct = Math.min(100, Math.round((parityPct + contentPct + (careersUiOk ? 100 : 0)) / 3));

console.log("\n══════════════════════════════════════════════════");
console.log("       FDN TRANSLATION COVERAGE REPORT");
console.log("══════════════════════════════════════════════════\n");
console.log(`Pages Checked:       ${pagesChecked.length}`);
pagesChecked.forEach((p) => console.log(`  • /${p}`));
console.log(`\nComponents Checked:  ${componentsChecked}`);
console.log(`\nKeys (EN):           ${enKeys.size}`);
console.log(`Keys (AR):           ${arKeys.size}`);
console.log(`Missing Keys (AR):   ${missingInAr.length}`);
console.log(`Missing Keys (EN):   ${missingInEn.length}`);
console.log(`Fixed Keys:          ${enKeys.size - missingInAr.length} synced pairs`);
console.log(`\nContent Coverage:`);
contentCoverage.forEach((c) =>
  console.log(`  ${c.section.padEnd(12)} ${c.full}/${c.total} (${c.pct}%)`),
);
console.log(`Careers UI overlays:  ${careersUiOk ? "✅ Complete" : "❌ Incomplete"}`);
console.log(`\nCoverage %:          ${coveragePct}%`);
console.log(`Key Parity %:        ${parityPct}%`);

if (hardcodedHits.length) {
  console.log(`\n⚠ Potential hardcoded strings (${hardcodedHits.length} files):`);
  hardcodedHits.slice(0, 15).forEach(({ file, hits }) => {
    console.log(`  ${file}: ${hits.join(", ")}`);
  });
} else {
  console.log("\n✅ No obvious hardcoded page strings detected.");
}

if (missingInAr.length) {
  console.log("\nMissing in AR (first 10):");
  missingInAr.slice(0, 10).forEach((k) => console.log(`  ${k}`));
}

console.log("\n══════════════════════════════════════════════════\n");

process.exit(missingInAr.length > 0 || missingInEn.length > 0 ? 1 : 0);
