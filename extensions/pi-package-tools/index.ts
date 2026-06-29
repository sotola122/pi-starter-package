import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { Type } from "typebox";

type JsonObject = Record<string, unknown>;

type FindingLevel = "ok" | "warn" | "error";

type Finding = {
  level: FindingLevel;
  message: string;
};

type PackageCheckReport = {
  root: string;
  findings: Finding[];
};

function asObject(value: unknown): JsonObject | undefined {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return undefined;
  }
  return value as JsonObject;
}

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value.filter((item): item is string => typeof item === "string");
}

function resourceBase(pattern: string): string {
  const wildcardIndex = pattern.search(/[*!{[]/u);
  const prefix = wildcardIndex === -1 ? pattern : pattern.slice(0, wildcardIndex);
  const slashIndex = prefix.lastIndexOf("/");
  if (slashIndex === -1) {
    return prefix || ".";
  }
  return prefix.slice(0, slashIndex) || ".";
}

function checkPackage(rootArg: string): PackageCheckReport {
  const root = resolve(process.cwd(), rootArg);
  const findings: Finding[] = [];
  const packageJsonPath = resolve(root, "package.json");

  if (!existsSync(packageJsonPath)) {
    return {
      root,
      findings: [{ level: "error", message: `Missing package.json at ${packageJsonPath}` }],
    };
  }

  let packageJson: JsonObject;
  try {
    packageJson = asObject(JSON.parse(readFileSync(packageJsonPath, "utf8"))) ?? {};
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return {
      root,
      findings: [{ level: "error", message: `Invalid package.json: ${message}` }],
    };
  }

  const name = packageJson.name;
  if (typeof name === "string" && name.length > 0) {
    findings.push({ level: "ok", message: `Package name: ${name}` });
  } else {
    findings.push({ level: "error", message: "package.json must include a non-empty name" });
  }

  const keywords = asStringArray(packageJson.keywords);
  if (keywords.includes("pi-package")) {
    findings.push({ level: "ok", message: "keywords includes pi-package" });
  } else {
    findings.push({ level: "warn", message: "Add the pi-package keyword for discoverability" });
  }

  const pi = asObject(packageJson.pi);
  if (!pi) {
    findings.push({ level: "error", message: "Missing package.json pi manifest" });
    return { root, findings };
  }

  for (const resourceKind of ["extensions", "skills", "prompts", "themes"] as const) {
    const patterns = asStringArray(pi[resourceKind]);
    if (patterns.length === 0) {
      findings.push({ level: "warn", message: `pi.${resourceKind} is empty or missing` });
      continue;
    }

    for (const pattern of patterns) {
      const base = resourceBase(pattern);
      const path = resolve(root, base);
      if (existsSync(path)) {
        findings.push({ level: "ok", message: `pi.${resourceKind} includes ${pattern}` });
      } else {
        findings.push({ level: "error", message: `pi.${resourceKind} base path does not exist: ${pattern}` });
      }
    }
  }

  const files = asStringArray(packageJson.files);
  for (const expectedPath of ["extensions", "skills", "prompts", "themes", "README.md", "LICENSE"]) {
    if (files.includes(expectedPath)) {
      findings.push({ level: "ok", message: `files includes ${expectedPath}` });
    } else {
      findings.push({ level: "warn", message: `files should include ${expectedPath}` });
    }
  }

  const peerDependencies = asObject(packageJson.peerDependencies);
  for (const peerName of ["@earendil-works/pi-coding-agent", "typebox"]) {
    if (peerDependencies?.[peerName] === "*") {
      findings.push({ level: "ok", message: `peerDependencies.${peerName} is "*"` });
    } else {
      findings.push({ level: "warn", message: `Use peerDependencies.${peerName}: "*" when importing it from extensions` });
    }
  }

  if (existsSync(resolve(root, ".pi"))) {
    if (!files.includes(".pi")) {
      findings.push({ level: "ok", message: ".pi is present for local development and excluded from package files" });
    } else {
      findings.push({ level: "error", message: "Do not publish .pi development settings in package files" });
    }
  }

  return { root, findings };
}

function formatReport(report: PackageCheckReport): string {
  const icons: Record<FindingLevel, string> = {
    ok: "OK",
    warn: "WARN",
    error: "ERROR",
  };
  const lines = [`Pi package check: ${report.root}`, ""];
  for (const finding of report.findings) {
    lines.push(`[${icons[finding.level]}] ${finding.message}`);
  }
  const errors = report.findings.filter((finding) => finding.level === "error").length;
  const warnings = report.findings.filter((finding) => finding.level === "warn").length;
  lines.push("", `Summary: ${errors} error(s), ${warnings} warning(s)`);
  return lines.join("\n");
}

export default function registerPiPackageTools(pi: ExtensionAPI) {
  pi.registerTool({
    name: "pi_package_check",
    label: "Pi Package Check",
    description: "Inspect a Pi package manifest and verify declared resource paths exist.",
    promptSnippet: "pi_package_check: validate package.json pi manifest and package resource paths.",
    parameters: Type.Object({
      root: Type.Optional(
        Type.String({
          description: "Package root directory. Relative paths are resolved from the current working directory.",
          default: ".",
        }),
      ),
    }),
    async execute(_toolCallId, params) {
      const report = checkPackage(params.root ?? ".");
      return {
        content: [{ type: "text", text: formatReport(report) }],
        details: {
          root: report.root,
          errors: report.findings.filter((finding) => finding.level === "error").length,
          warnings: report.findings.filter((finding) => finding.level === "warn").length,
        },
      };
    },
  });

  pi.registerCommand("pi-package-check", {
    description: "Validate the current Pi package manifest and packaged resource paths",
    handler: async (args, ctx) => {
      const root = args.trim().length > 0 ? args.trim() : ".";
      const report = checkPackage(root);
      const text = formatReport(report);
      const errors = report.findings.filter((finding) => finding.level === "error").length;
      const warnings = report.findings.filter((finding) => finding.level === "warn").length;
      ctx.ui.setWidget("pi-package-check", text.split("\n").slice(0, 20));
      ctx.ui.notify(`Pi package check: ${errors} error(s), ${warnings} warning(s)`, errors > 0 ? "error" : "info");
    },
  });

  pi.on("session_start", async (_event, ctx) => {
    const packageJsonPath = resolve(process.cwd(), "package.json");
    if (!existsSync(packageJsonPath)) {
      return;
    }
    const rootName = dirname(packageJsonPath);
    ctx.ui.setStatus("pi-package-starter", `pi package: ${rootName}`);
  });
}
