# Se’kret Bip — Parent Side

## Current evidence snapshot — 2026-12-20

**Application-code commit audited:** `491d01b5bd454aacf6b917deb0eb45adb8fe05e4`. This README status addition is documentation-only.

The exact-main Parent entry, Parent Portal and Sauce Guard source-preservation workflows passed. This repository's verified public scope is the welcome-only parent front door and source-preserved parent modules. It is **not yet the full authenticated Parent Window**: parent identity, teen invitation verification, item-level consent, server-side RLS, signed media, moderation and revocation remain release gates. A green source/portal check does not prove live linking or access to family records.


**Dedicated parent-side repository** for Se’kret Bip. Its public welcome is **https://parents.sekretbip.net/**. The singular `parent.sekretbip.net` redirects there.

This repo supersedes its old legacy-archive designation **for new parent-only development** while retaining the original source under `legacy/` and keeping `app.js`, `screens`, and old guidance unchanged for historical reference.

## What's here

- `public/`: welcome-only Parent Front Door with sign-up and sign-in links. The build copies only explicitly allowed static files to `dist/`.
- `site/`: preserved older experimental parent entry with Room/Coach prompts and unsaved Pages; not a public deployment source.
- `upstream-parent/`: source-only export of parent routes, parent-specific UI, onboarding, and consent contracts from `jussray/Sekret-Bip` (not independently buildable yet).
- `PARENT_APP_ROLE.md`: repository purpose and boundaries.
- `docs/PARENT_EXPORT_MANIFEST.md`: export provenance, scope and limitations.
- `legacy/`: preserved original instructions and README; older code still at repo root.

## Local verification

Requires Node.js 20+ with no additional dependencies:

```sh
npm test
npm run build:pages
```

For visual inspection build first, then serve `dist/` (e.g. `python3 -m http.server --directory dist 8080`). No parent or teen records are loaded by the front door.

## Cloudflare Pages contract

- Project (planned): `sekret-bip-parents`.
- Build command: `npm run build:pages`.
- Build output directory: `dist`. Verify the actual Cloudflare project configuration separately before release.
- Public canonical domain: `parents.sekretbip.net`. Verify provider ownership and the exact deployed commit separately before release.

## Privacy and completion gates

**Not yet the full authenticated Parent Window.** Parent identity, teen invitation verification, item-level consent, server-side RLS, signed media handling, Parent Circle moderation and revocation must be wired to authorized backend services before those routes unlock. Never ship mock linked-family data as real data. Linking is not permission to read private teen content.

## Source ownership

The parent product/runtime is owned here. **The canonical shared backend remains `jussray/Sekret-Bip`**: Supabase schema, migrations, RLS, auth authority, and cross-product RPCs are repaired and proven there first. This repo consumes those contracts and must not create a shadow backend or active migration lane.

Source exported from Main Bip may be preserved here with provenance and adapted into parent-specific UI/runtime code. Exported SQL remains evidence only. See `docs/SHARED_BACKEND_AUTHORITY.md`.

## Preserved parent modules and source guard

The existing review branch preserves Conversation Kits and Parent Reflections in `public/features/` and five pinned native feature copies under `parent-app/src/features/`, with thin adapters under `parent-app/src/screens/`. These are source-only and excluded from the public build. The independent preview lives under `parent-app/native/`; guardian checks and canonical Main Bip backend contracts remain authoritative.

The 133 protected source blobs in `guard/source-lock.json` are verified by the source guard. No automatic regeneration or release approval is implied by a passing guard.

```bash
npm run guard:source
npm run check
```

See [Sauce Guard](docs/SAUCE_GUARD.md) and [feature boundaries](docs/PARENT_FEATURE_BOUNDARIES.md). Proposed SQL in `security/` is review-only; no migrations are applied from this repository.
