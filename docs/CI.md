# CI

| Workflow | Job | What a failure means | Run locally |
| --- | --- | --- | --- |
| `ci.yml` | Typecheck and lint | tsc, knip or an ast-grep rule failed | `bun run check` |
| `ci.yml` | Tests | a Vitest test failed | `bun run test` |
| `ci.yml` | Format check | files not Prettier-formatted | `bun run fmt` |
| `ci.yml` | Dependabot Regression Gate | a dependency bump broke the build (Dependabot PRs only) | `bun run build && bun run test` |
| `audit.yml` | Lockfile Drift Check | `package.json` and `bun.lock` disagree | `bun install --frozen-lockfile` |
| `audit.yml` | Dependency Audit | a high-severity advisory | `bun audit --audit-level=high` |
| `ci.yml` | Storybook and Accessibility Build | a story has an axe violation, or the Storybook build failed | `bun run build:docs` |
| `codeql.yml` | Analyze | CodeQL findings (push to main, weekly, manual; not on PRs) | n/a |

Scope-gated jobs run `scripts/ci-should-run.sh frontend` and skip their steps (still green) when a PR
touches nothing in scope. CodeQL default setup must stay off.

No "docs are up to date" check: `docs/storybook/project.json` contains a build timestamp, so the output is not byte-identical between runs.
