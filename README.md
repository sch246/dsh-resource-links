# User files and optional Links for DeepSeek Harness

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](https://github.com/the-shop/mitnc/blob/main/LICENSE)

## Workspace operations

The root is a development workspace; installable packages live under `packages/`. Run these root entries with prepared repository-local dependencies. `DSH_CHECKOUT` selects compatible Host source/declarations; profile operations also require explicit `DSH_HOME` and `DSH_PROFILE`.

| Root entry | Direct command from this repository | Effect |
| --- | --- | --- |
| `build` | `bash scripts/build.sh` | Build owned package artifacts. |
| `typecheck` | `bash scripts/typecheck.sh` | Check owned Host and Client programs. |
| `setup` | `bash scripts/setup.sh` | Inspect by default; append `--install` for installation. |
| `inspect` | `bash scripts/setup.sh --check` | Inspect only. |
| `remove` | `bash scripts/uninstall.sh` | Inspect by default; append `--remove` for removal. |

Build, typecheck and existing tests call installed Node tools directly; they never install dependencies. Tool versions are TypeScript 5.9.3, tsdown 0.22.14 and Vitest 4.1.8, with pnpm 10.17.1 declared for explicit dependency preparation. Use independent dependency directories when reusing existing package contents. Installation and removal retain the existing `dsh plugin` transactions and never restart services. The `uninstall` alias, where present, has the same inspection default as `remove`.

Each repository and package keeps its own version: compatibility means satisfying declared API ranges, not equal version numbers. Optional cooperation does not make another feature a required dependency. Root and distributed package licenses are MIT, with their copyright notices retained.

This repository retains the Resource Links history and distributes `@dsh-external/dsh-user-files`: authenticated Session-relative file access plus optional Markdown inline-code links. Viewer, manager and sidebar are independent consumers. The [package reference](packages/dsh-user-files/README.md) owns API/configuration behavior; [STATE](.intent/state/STATE.md) guides installation and adaptation.

```sh
pnpm install
DSH_CHECKOUT=/absolute/candidate/harness pnpm run build
DSH_CHECKOUT=/absolute/candidate/harness pnpm run typecheck
DSH_CHECKOUT=/absolute/candidate/harness pnpm test
```

Build uses repository-local TypeScript 5.9.3, tsdown 0.22.14 and Vitest 4.1.8. Vite 7.3.6 is pinned for standard decorator transformation in source tests. `DSH_CHECKOUT` selects Host declarations and the out-of-tree Typert generator. The Host generator aggregate lists Session and protocol contribution projects directly; vendor implementations remain compiler dependencies. Build the selected Host first. The package can be packed from `packages/dsh-user-files` without any manager or viewer checkout.

Setup and uninstall require explicit `DSH_CHECKOUT`, `DSH_HOME` and `DSH_PROFILE`; both inspect by default. The selected Harness must provide the shared Chat opener, Markdown decoration APIs and out-of-tree Typert generation. `setup --install` builds this provider, installs it with `dsh plugin add`, and verifies manifest, lockfile, actual resolution, Bundle and composed rows. Existing installations are reused when they resolve this checkout. `uninstall --remove` refuses while any declared consumer requires user-files and delegates removal entirely to `dsh plugin`. Neither entry modifies Host sources or restarts services.

Existing Resource Links installations use the conditional migration in STATE: preserve complete configuration and remove the historical Bundle/provider only when one is present. Historical patches and receipts remain evidence for their original Host; they are never adopted by this installer. Native `ui-chat` owns common opening and `ui-primitives` owns parsed Markdown decoration. The selected Host retains these APIs when user-files unloads.

File-drop routing belongs to independent `@dsh-external/dsh-file-drop`. Viewer, manager and sidebar consume shared file access and opening; this provider requires none of those UI features.
