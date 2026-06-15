#!/usr/bin/env node
import { existsSync, readFileSync } from "node:fs";

const catalog = readFileSync("catalog.yaml", "utf8");
const required = [
  "version: 1",
  "repository: Idea-Maglev/skills-shared",
  "skills:",
  "skillsets:",
  "id: skill-scout",
  "id: skill-squadron",
  "id: competitive-analysis",
  "id: capability-evolution-suite",
];
for (const token of required) {
  if (!catalog.includes(token)) {
    console.error(`catalog missing ${token}`);
    process.exit(1);
  }
}
for (const path of [
  "skills/skill-scout/SKILL.md",
  "skills/skill-squadron/SKILL.md",
  "skills/competitive-analysis/SKILL.md",
  "skillsets/capability-evolution-suite.yaml",
]) {
  if (!existsSync(path)) {
    console.error(`missing ${path}`);
    process.exit(1);
  }
}
console.log("catalog validation passed");
