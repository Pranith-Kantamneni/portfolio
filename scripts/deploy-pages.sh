#!/usr/bin/env bash
# Build the site and publish dist/ to the gh-pages branch.
# GitHub Pages is configured to serve that branch.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

npm run build

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

cp -R dist/. "$TMP"/
# Keep Jekyll from touching the build output.
touch "$TMP/.nojekyll"

REMOTE="$(git remote get-url origin)"
BRANCH="gh-pages"
AUTHOR_NAME="$(git config user.name || echo "portfolio")"
AUTHOR_EMAIL="$(git config user.email || echo "portfolio@example.com")"

cd "$TMP"
git init -q -b "$BRANCH"
git add -A
git -c user.name="$AUTHOR_NAME" -c user.email="$AUTHOR_EMAIL" \
  commit -q -m "Publish production build"
git push -f "$REMOTE" "$BRANCH"

echo "Published to $REMOTE ($BRANCH)"
