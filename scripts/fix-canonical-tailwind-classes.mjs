/**
 * Replaces arbitrary Tailwind color classes like bg-[var(--color-primary-navy)]
 * with canonical theme utilities (bg-primary, text-accent, etc.).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

const TOKEN_MAP = {
  "color-primary-navy": "primary",
  "color-accent-gold": "accent",
  "color-surface-soft": "surface-soft",
  "color-text-primary": "foreground",
  "color-text-muted": "muted-foreground",
  "color-border": "border",
  "color-secondary-blue": "secondary",
  "color-ui-topbar": "topbar",
  "color-surface-card": "card",
  "color-footer-bg": "footer",
  "color-muted": "muted",
};

const CLASS_PATTERN =
  /((?:[a-z][\w-]*:)*)([a-z][\w-]*)-\[var\(--(color-[\w-]+)\)\](\/?[\w.%\[\]-]+)?/gi;

function transformContent(content) {
  return content.replace(CLASS_PATTERN, (match, variants, utility, cssVar, opacity = "") => {
    const token = TOKEN_MAP[cssVar];
    if (!token) {
      console.warn(`  unknown token: --${cssVar} in ${match}`);
      return match;
    }
    return `${variants}${utility}-${token}${opacity}`;
  });
}

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".next") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (/\.(tsx|ts)$/.test(entry.name)) files.push(full);
  }
  return files;
}

let changed = 0;
let remaining = 0;

for (const file of walk(ROOT)) {
  if (file.includes(`${path.sep}scripts${path.sep}`)) continue;
  const original = fs.readFileSync(file, "utf8");
  const next = transformContent(original);
  if (next !== original) {
    fs.writeFileSync(file, next);
    changed++;
  }
  const leftovers = next.match(/\[var\(--color-/g);
  if (leftovers) {
    remaining += leftovers.length;
    console.log(`${path.relative(ROOT, file)}: ${leftovers.length} remaining`);
  }
}

console.log(`Updated ${changed} files. ${remaining} arbitrary color classes remain.`);
