#!/usr/bin/env node
import { execFileSync } from "node:child_process";

const output = execFileSync("npm", ["pack", "--json", "--dry-run"], {
  cwd: process.cwd(),
  encoding: "utf8",
  stdio: ["ignore", "pipe", "pipe"],
});

const [packInfo] = JSON.parse(output);
const files = new Set(packInfo.files.map((file) => file.path));
const required = [
  "package.json",
  "README.md",
  "AGENTS.md",
  "extensions/pi-package-tools/index.ts",
  "skills/pi-package-development/SKILL.md",
  "prompts/review-package.md",
  "themes/pi-package-starter.json",
];
const forbidden = [".pi/settings.json", ".env", "node_modules"];

const missing = required.filter((path) => !files.has(path));
const leaked = [...files].filter((path) => forbidden.some((forbiddenPath) => path.startsWith(forbiddenPath)));

if (missing.length > 0 || leaked.length > 0) {
  if (missing.length > 0) {
    console.error(`Missing from npm package: ${missing.join(", ")}`);
  }
  if (leaked.length > 0) {
    console.error(`Forbidden files in npm package: ${leaked.join(", ")}`);
  }
  process.exitCode = 1;
} else {
  console.log(`Package smoke check passed with ${files.size} files.`);
}
