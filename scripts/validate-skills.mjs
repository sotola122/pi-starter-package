#!/usr/bin/env node
import { checkPackage, formatReport } from "./check-package.mjs";

const report = checkPackage(process.cwd());
console.log(formatReport(report));

if (report.errors.length > 0) {
  process.exitCode = 1;
}
