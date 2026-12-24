#!/usr/bin/env bash
# Publishes a directory of generated static files into a folder of THIS repo's
# docs/ (served by GitHub Pages from main:/docs), committing with the workflow's
# GITHUB_TOKEN.
#
#   scripts/publish-to-docs.sh <src-dir> <dest-path> <commit-message>
#
# <dest-path> is relative to the repo root (e.g. docs/storybook) and is replaced
# wholesale, so files removed from <src-dir> disappear. Run it from a job that
# checked out the default branch with `contents: write`.
#
# The commit message gets "[skip ci]" appended. Pushes made with GITHUB_TOKEN
# don't start new workflow runs anyway; the marker also covers anyone who later
# swaps in a personal token. Several publish workflows can run at once, so each
# attempt starts from the remote tip and re-applies the files, retrying instead
# of failing non-fast-forward.
set -euo pipefail

src="${1:?usage: publish-to-docs.sh <src-dir> <dest-path> <commit-message>}"
dest="${2:?missing dest path}"
message="${3:?missing commit message}"
branch="${PUBLISH_BRANCH:-$(git rev-parse --abbrev-ref HEAD)}"

[ -d "$src" ] || { echo "source directory not found: $src" >&2; exit 1; }
case "$dest" in
  *..*) echo "dest must not contain '..': $dest" >&2; exit 1 ;;
  docs/?*) ;;
  *) echo "dest must be a folder under docs/: $dest" >&2; exit 1 ;;
esac

stage="$(mktemp -d)"
trap 'rm -rf "$stage"' EXIT
cp -a "$src"/. "$stage"/

git config user.name "github-actions[bot]"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"

for attempt in 1 2 3 4 5; do
  git fetch --quiet origin "$branch"
  git reset --quiet --hard "origin/$branch"
  rm -rf "$dest"
  mkdir -p "$dest"
  cp -a "$stage"/. "$dest"/
  git add -A -- "$dest"
  if git diff --cached --quiet; then
    echo "No changes under $dest, skipping push."
    exit 0
  fi
  git commit --quiet -m "$message [skip ci]"
  if git push --quiet origin "HEAD:$branch"; then
    echo "Published $dest."
    exit 0
  fi
  echo "Push rejected (attempt $attempt); retrying from the remote's tip."
  sleep $((attempt * 3))
done

echo "Could not push $dest after 5 attempts." >&2
exit 1
