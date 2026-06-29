#!/usr/bin/env node
import { checkPackage, formatReport } from "../../../scripts/check-package.mjs";

const root = process.argv[2] ?? process.cwd();
const report = checkPackage(root);
console.log(formatReport(report));

if (report.errors.length > 0) {
  process.exitCode = 1;
}
