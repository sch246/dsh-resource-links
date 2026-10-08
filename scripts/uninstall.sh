#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
: "${DSH_CHECKOUT:?set DSH_CHECKOUT explicitly}"
: "${DSH_HOME:?set DSH_HOME explicitly}"
: "${DSH_PROFILE:?set DSH_PROFILE explicitly}"
case "${1:---check}" in
  --check)
    node "$ROOT/scripts/profile-state.mjs" --check
    echo 'Inspection only; no profile or service changed.'
    ;;
  --remove)
    node "$ROOT/scripts/profile-state.mjs" --remove-dependency
    node "$ROOT/scripts/profile-state.mjs" --removed
    echo 'Removed on disk; Host APIs and services were retained.'
    ;;
  *) echo 'usage: uninstall.sh [--check|--remove]' >&2; exit 2 ;;
esac
