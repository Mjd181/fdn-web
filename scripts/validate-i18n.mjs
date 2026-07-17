#!/usr/bin/env node
/**
 * Validates en.json / ar.json parity and required CMS content overlays.
 * Runs before production builds — fails on missing or mismatched translation keys.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const enPath = join(root, "messages/en.json");
const arPath = join(root, "messages/ar.json");

function loadJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

function flattenKeys(obj, prefix = "") {
  const keys = [];
  if (obj && typeof obj === "object" && !Array.isArray(obj)) {
    for (const [key, value] of Object.entries(obj)) {
      const fullKey = prefix ? `${prefix}.${key}` : key;
      if (value && typeof value === "object" && !Array.isArray(value)) {
        keys.push(...flattenKeys(value, fullKey));
      } else {
        keys.push(fullKey);
      }
    }
  }
  return keys;
}

function diff(a, b) {
  const setB = new Set(b);
  return a.filter((key) => !setB.has(key));
}

const en = loadJson(enPath);
const ar = loadJson(arPath);

const enKeys = flattenKeys(en).sort();
const arKeys = flattenKeys(ar).sort();

const missingInAr = diff(enKeys, arKeys);
const missingInEn = diff(arKeys, enKeys);

const serviceSlugs = [
  "building-management",
  "oil-gas-field-support",
  "training-workforce-development",
  "infrastructure-operational-support",
  "technology-innovation",
  "sustainability-innovation",
  "hse-quality",
  "operational-readiness",
];

const missingServiceOverlays = serviceSlugs.filter(
  (slug) => !ar.content?.services?.[slug]?.title,
);

const errors = [];

if (missingInAr.length) {
  errors.push(`Missing Arabic keys (${missingInAr.length}):\n  ${missingInAr.slice(0, 30).join("\n  ")}${missingInAr.length > 30 ? `\n  ... and ${missingInAr.length - 30} more` : ""}`);
}

if (missingInEn.length) {
  errors.push(`Missing English keys (${missingInEn.length}):\n  ${missingInEn.slice(0, 30).join("\n  ")}${missingInEn.length > 30 ? `\n  ... and ${missingInEn.length - 30} more` : ""}`);
}

if (missingServiceOverlays.length) {
  errors.push(`Missing Arabic service overlays: ${missingServiceOverlays.join(", ")}`);
}

const requiredUiNamespaces = ["servicesUi", "cta", "nav", "common", "footer"];
for (const ns of requiredUiNamespaces) {
  if (!en[ns] || !ar[ns]) {
    errors.push(`Required namespace "${ns}" missing in one or both locale files`);
  }
}

if (errors.length) {
  console.error("\n❌ i18n validation failed:\n");
  for (const err of errors) {
    console.error(`• ${err}\n`);
  }
  process.exit(1);
}

console.log(`✅ i18n validation passed (${enKeys.length} keys in sync)`);
