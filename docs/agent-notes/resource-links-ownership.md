# Shared user-file and opening ownership

`@dsh-external/dsh-user-files` owns authenticated file resolution, content reads and one shared queue for canonical file publication and directory mutations. Manager owns directory operations and reuses the shared resolver. A viewer consumer owns its data reads and official Sidebar tab kind/body. Optional Links owns parsed-inline-code discovery and invokes the common Host opener; it has no viewer/sidebar dependency, descriptor identity or opening listener.

The Harness `0.1.6-alpha.2` adapter owns the injected `workspaceFileOpener`, its cancellable waterfall request and opaque Markdown display support. Default file opening uses official resource addresses and Sidebar navigation; directory and unclaimed opens use the native Remote. An accepted handler's failure is terminal. Official workspaceFiles and DocumentPreview retain Session filesystem permissions; they are not replaced by userFiles. Sidebar and Typert changes are excluded. The previous adapters remain evidence under `patches/history/resource-links.patch` and `patches/history/user-files-pre-016.patch`; the [adaptation record](../../.intent/logs/2026-09-19-official-file-opening.md) records provenance and verification.

New installations use `dsh-user-files.patch-state`. Existing `dsh-resource-links.patch-state` and viewer receipts remain historical evidence until an explicit coordinated transfer verifies their actual contributed source. The ownership helper cannot manufacture that transfer. The skill-manager-owned Typert external-project support remains in the Host while any out-of-tree generator consumes it.

Exact support already committed by the Host is `provided`: reverse applicability must hold against both the worktree and index, with no staged changes. Inspection, installation and removal leave that support and its ownership untouched. An uncommitted unowned patch remains an error; neither reverse applicability alone nor a new receipt may adopt it.

The current patch is the source/documentation/test contribution from Host `44930262f8` to `a102f989b37ac055efc1c1a108405fb5f6ebae39`, excluding the aggregate generated Client catalog. Its SHA-256 is `3e9ebac44a1ae759213126a273f2b6efefccb04e06f95dd6ee43e8794c3ef0f5`. `build-host-adapter.sh` regenerates that catalog from all surviving owners and selects the official Client build face with tsdown's `--env.DSH_BUILD_FACE client` option.

Links cancellation reaches metadata and the common native opening request. A handler failure remains terminal. Disabled Links mounts the file namespace and common opening policy without path discovery. Configuration migration belongs to STATE; live activation and browser acceptance are separate from source and artifact tests.

The text-link provider remains mounted when filesystem discovery is disabled because explicit Session navigation is independent of discovering local paths. Gating the whole provider would violate that separation. Only metadata discovery observes `enabled`; the common system-opening policy remains available without discovered links.

File-drop routing and conversation/attachment adaptation are independently owned by `@dsh-external/dsh-file-drop`. For a combined historical receipt, preserve and verify the old contributions before transferring ownership; [transfer guidance](scoped-file-drops.md) describes the responsibilities.
