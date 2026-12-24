#!/usr/bin/env bash
# Decides whether CI scopes need to run for the current pull request.
#
#   bash scripts/ci-should-run.sh <scope> [<scope>...]
#
# Prints "true" or "false" (and writes run=<value> to $GITHUB_OUTPUT when set).
# Fails open ("true") outside pull_request events or when the diff can't be read,
# so push, schedule and workflow_dispatch runs always run everything.
#
# EDIT matches_scope BELOW for the repo: list the paths that belong to each
# scope. Keep the workflow-file lines so a CI change always re-runs CI.
set -euo pipefail

[[ $# -gt 0 ]] || { echo "Usage: $0 <scope> [...]" >&2; exit 2; }

matches_scope() {
  local scope="$1" file="$2"
  case "$scope" in
    frontend)
      case "$file" in
        src/*|scripts/*|index.html|.storybook/*|.github/workflows/*) return 0 ;;
        package.json|*.lock|tsconfig.json|vite.config.*) return 0 ;;
        *) return 1 ;;
      esac ;;
    actions)
      case "$file" in
        .github/workflows/*|.github/actions/*|scripts/ci-should-run.sh) return 0 ;;
        *) return 1 ;;
      esac ;;
    *) echo "Unknown scope '$scope'" >&2; exit 2 ;;
  esac
}

emit() {
  echo "$1"
  [[ -n "${GITHUB_OUTPUT:-}" ]] && echo "run=$1" >> "$GITHUB_OUTPUT"
  exit 0
}

[[ "${GITHUB_EVENT_NAME:-}" == "pull_request" ]] || emit true

if [[ -v CI_CHANGED_FILES ]]; then
  changed="$CI_CHANGED_FILES"
elif ! changed="$(git diff --name-only HEAD^1 HEAD 2>/dev/null)"; then
  changed=""
fi
[[ -n "$changed" ]] || emit true

while IFS= read -r file; do
  [[ -z "$file" ]] && continue
  for scope in "$@"; do
    matches_scope "$scope" "$file" && emit true
  done
done <<< "$changed"

emit false
