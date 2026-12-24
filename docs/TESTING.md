# Testing

Unit tests use Vitest and live beside the code. Run `bun run test`.

## Storybook and accessibility
Components have stories beside them (`*.stories.ts`). `bun run storybook` runs it locally; `bun run test:a11y`
runs axe (WCAG 2.2 AA) on every story in headless Chromium and fails on violations. Install the browser once:
`bunx playwright install chromium`.

`bun run build` builds the app (`build:app`) and then regenerates `docs/storybook/` and `docs/accessibility/`
(`build:docs`). Commit the output with your change. Never hand-edit those folders. GitHub Pages serves them
from `main:/docs`.
