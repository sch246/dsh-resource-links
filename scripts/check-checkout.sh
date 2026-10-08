#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CHECKOUT="${DSH_CHECKOUT:?set DSH_CHECKOUT to an explicit Harness checkout}"
test -f "$CHECKOUT/package.json"
git -C "$CHECKOUT" rev-parse --is-inside-work-tree >/dev/null
if [ -e "$ROOT/harness" ] && [ ! -L "$ROOT/harness" ]; then
  echo "refusing to replace non-symlink $ROOT/harness" >&2
  exit 1
fi
if [ "${1:-}" != "--inspect" ]; then ln -sfn "$CHECKOUT" "$ROOT/harness"; fi
# Shared opening APIs belong to the selected Host, never an installer patch.
test -f "$CHECKOUT/packages/client/ui-chat/src/client/open-workspace-file.ts"
if ! rg -q 'workspaceFileOpener' "$CHECKOUT/packages/client/ui-chat/src/client/contract/slots.ts"; then
  echo 'Selected Harness needs the shared file-opening APIs built before plugin installation.' >&2
  exit 1
fi
