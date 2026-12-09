# Se’kret Bip Parent Side — agent operating instructions

## Current founder decision
This repository is the dedicated **parent-side** implementation repository for Se’kret Bip. The former legacy snapshot classification is superseded for **new parent-only work** by the owner's explicit 2026-10-22 instruction. Original files and the former archive guidance remain preserved as historical source only. Read `PARENT_APP_ROLE.md` and `docs/PARENT_EXPORT_MANIFEST.md` first.

## Scope and authority
- Target repo: `jussray/Sekret-Bip-Parents`; teen app remains `jussray/Sekret-Bip`.
- Public-domain intent: `parent.sekretbip.net`; exact runtime state comes from Cloudflare and a production URL probe, not repository prose.
- Parent source snapshot under `upstream-parent/` is **reference source**, not a standalone runnable app.
- `public/` is the welcome-only front door and sole source for the `dist/` public build. The earlier `site/` remains preserved historical source and is never shipped in `dist/`. Neither grants authenticated Parent Window access.
- Do not import unrelated teen routes, private journals, private voice, companion chat/memory, private statistics or real account data.
- No secrets, privileged tokens, RLS bypass, parent surveillance, link-by-presence access, or age-gate bypass.
- A parent link is not blanket teen-content authorization. Auth, RLS, recipient, item, and revocation checks are mandatory before any shared content is ever exposed.
- Preserve the historical legacy files and instructions. Do not delete, merge, deploy or change unrelated products without exact authorization; use verified deployment gates.

## Verification
- On changes to `public/`, `site/`, or the build, run `npm test` and `npm run build:pages`; verify `dist/` contains only approved welcome-only files.
- Check CI against the exact commit head and the actual Cloudflare Pages production deployment. Do not claim private features or child-linked data function based on a static page or HTTP 200.
- Use branch/commit provenance, source repo main revision, deployment target, and rollback plan for all cross-repo work.

## Reds rule — implant on sight (standing law, installed 2026-10-26)

Any error or red that surfaces in this repository — CI/Actions failure,
failing test, broken build, runtime defect — is diagnosed and fixed in the
same flow it is seen, with the smallest reversible change, landed through
this repo's normal gate and verified green on the exact head. A seen red is
never parked as a report. Never merge over a blocked mandatory gate or a
red exact head. A credential- or founder-gated red gets a full diagnosis
plus the one unblocking action named — never silence, never a faked fix.
Full charter: `.github/agents/reds-implant.agent.md`.

## Sauce Guard (source preservation)

Run `npm run guard:source` before and after edits. `guard/source-lock.json` pins source snapshots; never auto-regenerate its hashes, delete archived parent screens, or move teen data into public features. Modify only active public/native feature code or reviewed adapters; consult `docs/SAUCE_GUARD.md` and the updated `README.md`. Guard failures are blockers for review, not permissions to overwrite files.
