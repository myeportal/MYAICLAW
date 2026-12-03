#!/usr/bin/env bash
set -euo pipefail

echo "MY AI CLAW — Upgrade 1.1 bootstrap check"
echo "Host: $(hostname)"
echo "Date: $(date -Is)"
echo
echo "== Workspace =="
pwd
echo
echo "== Files =="
find . -maxdepth 2 -type f | sort
echo
echo "== Git =="
if command -v git >/dev/null 2>&1; then
  git status --short || true
fi
echo
echo "== Docker =="
if command -v docker >/dev/null 2>&1; then
  docker ps --format 'table {{.Names}}\t{{.Image}}\t{{.Status}}' || true
else
  echo "docker not installed"
fi
echo
echo "Bootstrap check complete. This script is intentionally non-destructive."
