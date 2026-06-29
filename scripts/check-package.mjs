#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const SKILL_NAME_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u;

function asObject(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return undefined;
  }
  return value;
}

function asStringArray(value) {
  if (!Array.isArray(value)) {
    return [];
  }
  return value.filter((item) => typeof item === "string");
}

function resourceBase(pattern) {
  const wildcardIndex = pattern.search(/[*!{[]/u);
  const prefix = wildcardIndex === -1 ? pattern : pattern.slice(0, wildcardIndex);
  const slashIndex = prefix.lastIndexOf("/");
  if (slashIndex === -1) {
    return prefix || ".";
  }
  return prefix.slice(0, slashIndex) || ".";
}

function findSkillFiles(dir) {
  if (!existsSync(dir)) {
    return [];
  }
  const skillFiles = [];
  const stack = [dir];
  while (stack.length > 0) {
    const current = stack.pop();
    if (!current) {
      continue;
    }
    for (const entry of readdirSync(current, { withFileTypes: true })) {
      const fullPath = join(current, entry.name);
      if (entry.isDirectory()) {
        if (existsSync(join(fullPath, "SKILL.md"))) {
          skillFiles.push(join(fullPath, "SKILL.md"));
        }
        stack.push(fullPath);
      }
    }
  }
  return skillFiles.sort();
}

function parseFrontmatter(text) {
  if (!text.startsWith("---\n")) {
    return {};
  }
  const end = text.indexOf("\n---", 4);
  if (end === -1) {
    return {};
  }
  const frontmatterText = text.slice(4, end).trim();
  const frontmatter = {};
  for (const line of frontmatterText.split("\n")) {
    const colonIndex = line.indexOf(":");
    if (colonIndex === -1) {
      continue;
    }
    const key = line.slice(0, colonIndex).trim();
    const value = line.slice(colonIndex + 1).trim().replace(/^['\"]|['\"]$/g, "");
    frontmatter[key] = value;
  }
  return frontmatter;
}

export function checkPackage(rootArg = ".") {
  const root = resolve(process.cwd(), rootArg);
  const errors = [];
  const warnings = [];
  const notes = [];
  const packageJsonPath = join(root, "package.json");

  if (!existsSync(packageJsonPath)) {
    errors.push(`Missing package.json at ${packageJsonPath}`);
    return { root, errors, warnings, notes };
  }

  let packageJson;
  try {
    packageJson = asObject(JSON.parse(readFileSync(packageJsonPath, "utf8"))) ?? {};
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    errors.push(`Invalid package.json: ${message}`);
    return { root, errors, warnings, notes };
  }

  if (typeof packageJson.name !== "string" || packageJson.name.length === 0) {
    errors.push("package.json must include a non-empty name");
  } else {
    notes.push(`package name: ${packageJson.name}`);
  }

  const keywords = asStringArray(packageJson.keywords);
  if (!keywords.includes("pi-package")) {
    warnings.push("package.json keywords should include pi-package");
  }

  const pi = asObject(packageJson.pi);
  if (!pi) {
    errors.push("package.json must include a pi manifest");
  } else {
    for (const key of ["extensions", "skills", "prompts", "themes"]) {
      const patterns = asStringArray(pi[key]);
      if (patterns.length === 0) {
        warnings.push(`pi.${key} is empty or missing`);
        continue;
      }
      for (const pattern of patterns) {
        const base = resourceBase(pattern);
        const path = resolve(root, base);
        if (!existsSync(path)) {
          errors.push(`pi.${key} base path does not exist: ${pattern}`);
        }
      }
    }
  }

  const files = asStringArray(packageJson.files);
  for (const expectedPath of ["extensions", "skills", "prompts", "themes", "scripts", "docs", "README.md", "LICENSE"]) {
    if (!files.includes(expectedPath)) {
      warnings.push(`package.json files should include ${expectedPath}`);
    }
  }
  for (const forbiddenPath of [".pi", "node_modules", ".env"]) {
    if (files.includes(forbiddenPath)) {
      errors.push(`package.json files must not include ${forbiddenPath}`);
    }
  }

  const peerDependencies = asObject(packageJson.peerDependencies);
  for (const peerName of ["@earendil-works/pi-coding-agent", "typebox"]) {
    if (peerDependencies?.[peerName] !== "*") {
      warnings.push(`peerDependencies.${peerName} should be "*" when imported by extensions`);
    }
  }

  const skillFiles = findSkillFiles(join(root, "skills"));
  if (skillFiles.length === 0) {
    warnings.push("No skills/*/SKILL.md files found");
  }

  for (const skillFile of skillFiles) {
    const skillText = readFileSync(skillFile, "utf8");
    const frontmatter = parseFrontmatter(skillText);
    const displayPath = relative(root, skillFile);
    const name = frontmatter.name;
    const description = frontmatter.description;

    if (typeof name !== "string" || name.length === 0) {
      errors.push(`${displayPath}: missing required frontmatter name`);
    } else if (name.length > 64 || !SKILL_NAME_PATTERN.test(name)) {
      errors.push(`${displayPath}: invalid skill name ${JSON.stringify(name)}`);
    }

    if (typeof description !== "string" || description.length === 0) {
      errors.push(`${displayPath}: missing required frontmatter description`);
    } else if (description.length > 1024) {
      errors.push(`${displayPath}: description exceeds 1024 characters`);
    }
  }

  for (const path of ["extensions", "skills", "prompts", "themes"]) {
    const fullPath = join(root, path);
    if (existsSync(fullPath) && !statSync(fullPath).isDirectory()) {
      errors.push(`${path} exists but is not a directory`);
    }
  }

  return { root, errors, warnings, notes };
}

export function formatReport(report) {
  const lines = [`Pi package check: ${report.root}`, ""];
  for (const note of report.notes) {
    lines.push(`[OK] ${note}`);
  }
  for (const warning of report.warnings) {
    lines.push(`[WARN] ${warning}`);
  }
  for (const error of report.errors) {
    lines.push(`[ERROR] ${error}`);
  }
  lines.push("", `Summary: ${report.errors.length} error(s), ${report.warnings.length} warning(s)`);
  return lines.join("\n");
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = process.argv[2] ?? ".";
  const report = checkPackage(root);
  console.log(formatReport(report));
  if (report.errors.length > 0) {
    process.exitCode = 1;
  }
}
