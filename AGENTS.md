# onboarding-test

## Product Scope

A throwaway demo app used to test the repo-onboarding skills. It is deliberately not a real product.

## Project Structure

- `src/`: app source (Vite + TypeScript)
- `src/*.test.ts`: Vitest unit tests beside the code

## Package Manager

- Use **bun** for all dependency management (not npm, pnpm or yarn). Run scripts with `bun run <script>`.

## Quick Start Commands

- **Dev**: `bun run dev`
- **Build**: `bun run build` (app + Storybook + a11y report; app only: `bun run build:app`)
- **Type check**: `bun run typecheck`
- **Format**: `bun run fmt` (check only: `bun run fmt:check`)
- **Tests**: `bun run test` (single file: `bunx vitest run src/math.test.ts`)
- **Dependency audit**: `bun audit`

## Testing

Vitest, tests beside the code. See [docs/TESTING.md](docs/TESTING.md).

## Architecture Invariants

None yet.

## Dependency Updates (Dependabot)

Weekly Dependabot PRs are consolidated into one PR by the `esoltys-skills:dependabot` skill.

## Issues, PRs and Priority

- Creating issues and PRs: [docs/ISSUES_AND_PRS.md](docs/ISSUES_AND_PRS.md)
- Priority and Status live on the GitHub Project, never labels: [docs/ISSUE_PRIORITY.md](docs/ISSUE_PRIORITY.md)

## Git Hooks
Hooks install automatically on `bun install` through `prepare` (`scripts/install-git-hooks.ts`); on a fresh
worktree or without install scripts run `bun run install:git-hooks`. The pre-commit hook formats staged
files and skips any file with unstaged edits. CI repeats the format check.

## UI
New UI needs stories and must pass `bun run test:a11y`. `docs/storybook` and `docs/accessibility` are generated: never hand-edit; refresh with `bun run build:docs`.
