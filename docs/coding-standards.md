# Coding standards and shared patterns

These conventions apply across `FRC2713` repositories. If a child repo's own `AGENTS.md` or `CLAUDE.md` sets a stricter or different rule, the child repo wins.

## Agent steering files

- Make `AGENTS.md` the single source of truth in new or cleaned-up repos.
- Add `CLAUDE.md` as a one-line `@AGENTS.md` pointer instead of maintaining duplicate copies that drift. Avoid git symlinks so clones work cleanly on Windows.
- Keep `CONTEXT.md` (or `GLOSSARY.md`) and `docs/adr/` lazy: read them if present, use their vocabulary, and do not create them speculatively. `hawk-shop` explicitly forbids ADRs.

## Secrets and deployment safety

- Never read, log, print, copy, or commit `.env`, `.env.*`, `*.pem`, or `*.key`.
- Keep `.env` files at mode `600` on macOS/Linux and document every variable in `.env.example`.
- Never bake team-specific config, hostnames, or secrets into Docker images. Put runtime config in `.env` and mutable workspace preferences in the database.
- Ask explicit user confirmation before deploying to production or rotating encryption keys.

## Robot code (WPILib / Java)

- Use WPILib SI units (meters, radians, seconds). Avoid raw unitless numbers where a WPILib unit type fits.
- Do not prefix constants with `k`.
- Keep hardware access inside its owning subsystem, and never block the main robot loop (`Thread.sleep`, busy-wait `while` loops) inside `periodic()` or command `execute()`.
- Avoid running Gradle `deploy` on `event-*` branches unless you want an automatic commit.

## Hawk web apps (`hawk-app-template`, `hawk-eye`, `hawk-shop`)

- **Runtime and UI:** TypeScript, Node >=24, Astro 7 (`@astrojs/node`), React 19 restricted to interactive leaf islands, Tailwind CSS v4, and source-owned shadcn/ui components.
- **Database:** Single SQLite file under `DATA_DIR` (`/data` in production) with `better-sqlite3`, WAL mode, `foreign_keys = ON`, and immutable numbered SQL migrations (`migrations/NNNN_name.sql`) applied on boot. Back up SQLite via the SQLite backup API, never `cp`.
- **Containers:** Multi-stage Debian-slim images (not Alpine) using `npm ci --ignore-scripts` so native prebuilds work. Expose `/health` or `/api/health` with a Docker `HEALTHCHECK`.
- **Auth boundary:** Apps deployed behind `hawk_suite` trust proxy identity headers only when `HAWK_SUITE_TRUST_PROXY` is enabled, never expose app ports directly, and never trust browser-supplied identity headers.
- **Branding:** All Hawk apps must follow the branding guidelines defined in `FRC2713/hawk-brand` (`../hawk-brand/agents/hawk-apps.md`; quick summary in [branding.md](branding.md)). Consume exact values from `brand/tokens.json` / `brand/tokens.css`, use unmodified original artwork from `assets/manifest.json`, self-host fonts locally so apps render on a shop LAN without internet access, and record the consumed `hawk-brand` commit SHA in the app's branding documentation.

## Verification and git hygiene

- Run the target repo's full check command before wrapping up (for example `./gradlew build`, `npm run check`, `npm run typecheck && npm run build && npm test`, or `mvn verify`).
- Use git worktrees inside the target repo for parallel features instead of leaving mixed edits on `main`.
- Never commit or push unless the user asks.
