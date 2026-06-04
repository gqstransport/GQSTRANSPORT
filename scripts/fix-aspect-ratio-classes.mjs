import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

const REPLACEMENTS = [
  ["aspect-[16/9]", "aspect-video"],
  ["aspect-[4/3]", "aspect-4/3"],
  ["aspect-[16/10]", "aspect-16/10"],
  ["aspect-[16/11]", "aspect-16/11"],
  ["aspect-[3/4]", "aspect-3/4"],
  ["aspect-[3/2]", "aspect-3/2"],
  ["aspect-[21/9]", "aspect-21/9"],
  ["aspect-[21/6]", "aspect-21/6"],
  ["aspect-[2/1]", "aspect-2/1"],
  ["flex-shrink-0", "shrink-0"],
];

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
for (const file of walk(ROOT)) {
  if (file.includes(`${path.sep}scripts${path.sep}`)) continue;
  let content = fs.readFileSync(file, "utf8");
  const original = content;
  for (const [from, to] of REPLACEMENTS) {
    content = content.split(from).join(to);
  }
  if (content !== original) {
    fs.writeFileSync(file, content);
    changed++;
  }
}

console.log(`Updated ${changed} files with canonical aspect/utility classes.`);
