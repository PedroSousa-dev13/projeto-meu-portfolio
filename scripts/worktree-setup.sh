#!/usr/bin/env bash
# Worktree setup — prepares a fresh git worktree for autonomous agents.
# Idempotent: safe to run every time a worktree is created (Orca).
# Repo: meu-portfolio (Next.js 14, npm, package-lock.json frozen).
set -euo pipefail

CURRENT_ROOT="$(pwd)"
# First line of `git worktree list --porcelain` is the main worktree.
MAIN_ROOT="$(git worktree list --porcelain | awk '/^worktree /{print $2; exit}')"

echo "==> Worktree setup: $CURRENT_ROOT"
echo "    main worktree: $MAIN_ROOT"

# 1) Copy env files from the main worktree when missing here (never overwrite).
#    This repo keeps no tracked env files; NEXT_PUBLIC_* are set by CI.
for f in .env .env.local .env.development.local; do
  if [ -f "$MAIN_ROOT/$f" ] && [ ! -f "$CURRENT_ROOT/$f" ]; then
    cp "$MAIN_ROOT/$f" "$CURRENT_ROOT/$f"
    echo "    copied $f from main worktree"
  fi
done

# 2) Install dependencies with the frozen lockfile (fast, deterministic).
if [ -f package-lock.json ]; then
  npm ci
else
  echo "    no package-lock.json; skipping install"
fi

# 3) Optional repo-specific hooks (e.g. database containers). Uncomment as needed.

echo "==> Worktree Ready"
echo "    root:   $CURRENT_ROOT"
echo "    branch: $(git branch --show-current)"