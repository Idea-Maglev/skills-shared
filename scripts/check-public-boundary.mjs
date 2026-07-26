#!/usr/bin/env node
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();
const blocked = [
  { label: "local user path", pattern: /\/Users\// },
  { label: "private workspace path", pattern: /workspace\/nio-git/ },
  { label: "private catalog filename", pattern: /private-catalog\.yaml/ },
  { label: "private agent path", pattern: /\.agents\/private/ },
  { label: "internal source alias", pattern: /internal:\/\// },
  { label: "credential material", pattern: /\.npmrc|access[_-]?token|api[_-]?key|secret[_-]?key/i },
];
const skippedDirs = new Set([".git", "node_modules"]);
const checkedExts = new Set([".md", ".yaml", ".yml", ".json", ".mjs"]);

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    if (skippedDirs.has(entry)) continue;
    const path = join(dir, entry);
    const stat = statSync(path);
    if (stat.isDirectory()) {
      walk(path);
      continue;
    }
    const ext = path.slice(path.lastIndexOf("."));
    if (!checkedExts.has(ext)) continue;
    const rel = relative(root, path);
    const text = readFileSync(path, "utf8");
    for (const rule of blocked) {
      if (rel === "scripts/check-public-boundary.mjs") continue;
      if (rule.pattern.test(text)) {
        console.error(`Boundary violation: ${rule.label} in ${rel}`);
        process.exitCode = 1;
      }
    }
  }
}

walk(root);
if (process.exitCode) process.exit(process.exitCode);
console.log("public boundary scan passed");
