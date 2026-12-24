/** Runs the Storybook axe tests with the JSON reporter and renders a-11y-report/index.html. */
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const out = "a11y-report";
mkdirSync(out, { recursive: true });
const json = `${out}/results.json`;
spawnSync(
  "bunx",
  [
    "vitest",
    "run",
    "--config",
    "vitest.storybook.config.ts",
    "--reporter=json",
    `--outputFile=${json}`,
  ],
  {
    stdio: "inherit",
    shell: process.platform === "win32",
  },
);

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const results = JSON.parse(readFileSync(json, "utf8"));
const rows = results.testResults.flatMap((f: any) =>
  f.assertionResults.map((t: any) => ({
    name: t.fullName,
    status: t.status,
    msgs: t.failureMessages ?? [],
  })),
);
const failed = rows.filter((r: any) => r.status !== "passed");
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Accessibility report</title></head><body><main>
<h1>Accessibility report (WCAG 2.2 AA)</h1>
<p>${rows.length - failed.length} of ${rows.length} stories pass.</p>
<ul>${rows.map((r: any) => `<li>${esc(r.status)}: ${esc(r.name)}${r.msgs.map((m: string) => `<pre>${esc(m)}</pre>`).join("")}</li>`).join("")}</ul>
</main></body></html>`;
writeFileSync(`${out}/index.html`, html);
console.log(`Wrote ${out}/index.html`);
