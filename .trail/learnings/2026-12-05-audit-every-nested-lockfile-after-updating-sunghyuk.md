---
title: Audit every nested lockfile after updating game dependencies
author: SungHyuk
date: 2026-12-05
branch: pr/security-vitest-update
id: l-2469983d
scope: repo
status: active
src: agent
touches:
  - projects/bubble-bobble/bun.lock
  - projects/bubble-bobble/package.json
  - projects/donkey-kong/bun.lock
  - projects/donkey-kong/package.json
  - projects/pacman/bun.lock
  - projects/pacman/package.json
  - projects/portal/bun.lock
  - projects/portal/package.json
---

## Decided
After updating the game test toolchain, audit each nested lockfile and refresh vulnerable transitive packages individually when their declared ranges allow a patched release.
## Tried and ruled out
Refreshing the main build and test dependencies alone retained an older vulnerable source-map-js resolution in two game lockfiles, so an otherwise successful install did not clear the audit.
## Watch out
Inspect every nested audit result; a separate newer copy of a dependency does not mean all copies are patched.

In the code:
projects/bubble-bobble/bun.lock and projects/pacman/bun.lock previously retained source-map-js 1.2.1; bun update source-map-js resolved 1.3.0 in each.
