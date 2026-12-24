// Runs the Storybook axe tests and writes a small, deterministic HTML report.
//
//   node scripts/generate-a11y-report.mjs [--config vitest.storybook.config.ts] [--out docs/accessibility]
//   node scripts/generate-a11y-report.mjs --from-json results.json   (render an existing vitest JSON file)
//
// Plain JavaScript on purpose: copy to scripts/generate-a11y-report.mjs for npm repos or
// scripts/generate-a11y-report.ts for Bun repos (same code). The report is written first,
// then the script exits with the test run's status, so `build` fails on axe violations.
//
// Deterministic: no timestamps, durations, absolute paths or ids, and everything sorted,
// so two runs on the same inputs produce identical files.
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
const clean = (s, root) =>
  s
    .replace(/\u001b\[[0-9;]*m/g, "")
    .split(root.replace(/\\/g, "/"))
    .join(".")
    .split(root)
    .join(".")
    .replace(/\\/g, "/");

export function renderReport(results, root = process.cwd()) {
  const tests = [];
  for (const file of results.testResults ?? []) {
    const path = relative(root, file.name).replace(/\\/g, "/");
    for (const t of file.assertionResults ?? []) {
      tests.push({
        file: path,
        name: t.fullName ?? t.title,
        passed: t.status === "passed",
        messages: (t.failureMessages ?? []).map((m) => clean(m, root)),
      });
    }
  }
  tests.sort((a, b) => a.file.localeCompare(b.file) || a.name.localeCompare(b.name));
  const failed = tests.filter((t) => !t.passed);
  const rows = tests
    .map((t) => {
      const detail = t.messages.length ? `<pre>${esc(t.messages.join("\n\n"))}</pre>` : "";
      return `<tr><td>${t.passed ? "Pass" : "<strong>Fail</strong>"}</td><td>${esc(t.name)}<br><small>${esc(t.file)}</small>${detail}</td></tr>`;
    })
    .join("\n");
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Accessibility report</title>
<style>body{font:16px/1.5 system-ui,sans-serif;max-width:60rem;margin:2rem auto;padding:0 1rem}table{border-collapse:collapse;width:100%}td{border-top:1px solid #8884;padding:.4rem;vertical-align:top}pre{white-space:pre-wrap;background:#8881;padding:.5rem}</style>
</head><body><main>
<h1>Accessibility report</h1>
<p>WCAG 2.2 AA checks (axe) run on every story: ${tests.length - failed.length} passed, ${failed.length} failed, ${tests.length} total.</p>
<table><caption>Results by story</caption><thead><tr><th scope="col">Result</th><th scope="col">Story</th></tr></thead><tbody>
${rows}
</tbody></table></main></body></html>
`;
}

function main() {
  const args = process.argv.slice(2);
  const opt = (name, fallback) => (args.includes(name) ? args[args.indexOf(name) + 1] : fallback);
  const out = opt("--out", "docs/accessibility");
  const fromJson = opt("--from-json");
  const root = process.cwd();
  let status = 0;
  let jsonPath = fromJson;
  let tmp;
  if (!jsonPath) {
    tmp = mkdtempSync(join(tmpdir(), "a11y-"));
    jsonPath = join(tmp, "results.json");
    const vitest = join(root, "node_modules", "vitest", "vitest.mjs");
    const run = spawnSync(
      process.execPath,
      [
        vitest,
        "run",
        "--config",
        opt("--config", "vitest.storybook.config.ts"),
        "--reporter=json",
        `--outputFile=${jsonPath}`,
      ],
      { stdio: "inherit", cwd: root },
    );
    status = run.status ?? 1;
  }
  let results;
  try {
    results = JSON.parse(readFileSync(jsonPath, "utf8"));
  } catch {
    console.error("No test results were produced; see the test output above.");
    process.exit(status || 1);
  }
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, "index.html"), renderReport(results, root));
  if (tmp) rmSync(tmp, { recursive: true, force: true });
  const failed = results.numFailedTests ?? 0;
  console.log(`Accessibility report written to ${out}/index.html (${failed} failing)`);
  process.exit(status || (failed > 0 ? 1 : 0));
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) main();
