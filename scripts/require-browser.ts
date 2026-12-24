// Fails fast, with the fix, when Playwright's Chromium isn't installed.
// Run it before anything that drives a browser (the axe tests and report).
// Plain JavaScript on purpose: copy it to scripts/require-browser.mjs for npm
// repos, or scripts/require-browser.ts for Bun repos (same code).
import { existsSync } from "node:fs";
import { chromium } from "playwright";

const executable = chromium.executablePath();
if (!existsSync(executable)) {
  console.error(
    [
      "Playwright's Chromium browser is not installed, so the accessibility checks can't run.",
      `Looked for: ${executable}`,
      "Install it with:  bunx playwright install chromium",
      "(on Linux, including CI, add --with-deps to install the system libraries too)",
    ].join("\n"),
  );
  process.exit(1);
}
