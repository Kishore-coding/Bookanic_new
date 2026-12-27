// Runs after `next build` (see "postbuild" in package.json).
//
// On Windows, Next writes page-prefetch files into subfolders
// (out/contact/__next.contact/__PAGE__.txt), but the browser asks for a flat
// name (/contact/__next.contact.__PAGE__.txt) and gets a 404. This moves them
// to the name the browser uses. On macOS and Linux there is nothing to move.
import { existsSync, readdirSync, renameSync, rmdirSync } from "node:fs";
import { join } from "node:path";

const out = join(import.meta.dirname, "..", "out");
let moved = 0;

function flatten(dir, target) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const from = join(dir, entry.name);
    const to = `${target}.${entry.name}`;
    if (entry.isDirectory()) {
      flatten(from, to);
    } else {
      renameSync(from, to);
      moved++;
    }
  }
  rmdirSync(dir);
}

function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === "_next") continue;
    const path = join(dir, entry.name);
    if (entry.name.startsWith("__next.")) flatten(path, path);
    else walk(path);
  }
}

if (existsSync(out)) walk(out);
console.log(`fix-export: ${moved} prefetch file(s) renamed`);
