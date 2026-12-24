#!/usr/bin/env bash
# Informs, never blocks: always exits 0.
set -uo pipefail
file="$(jq -r '.tool_input.file_path // empty')"
[ -n "$file" ] || exit 0
cd "${CLAUDE_PROJECT_DIR:-.}"

if command -v flock >/dev/null 2>&1; then
  exec 9>"${TMPDIR:-/tmp}/onboarding-test-post-edit.lock"
  flock -n 9 || exit 0
fi
case "$file" in
  *.ts|*.js|*.json|*.md|*.yml|*.yaml|*.html)
    timeout 180 bun run prettier --check "$file" 2>&1 | tail -30 ;;
esac
exit 0
