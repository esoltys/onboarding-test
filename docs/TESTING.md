# Testing

Unit tests use Vitest and live beside the code. Run `bun run test`.

## Storybook and accessibility
Components have stories beside them (`*.stories.ts`). `bun run storybook` runs it locally;
`bun run test:a11y` runs axe (WCAG 2.2 AA) on every story in headless Chromium and fails on violations.
`bun run report:a11y` renders `a11y-report/index.html`. On merge to `main` the Storybook and the report are
published to `docs/storybook/` and `docs/accessibility/` (GitHub Pages, `main:/docs`).
