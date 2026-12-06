# FRC 2713 Hawk Suite repos

The Hawk Suite is Red Hawk Robotics' self-hosted web and Slack platform. `hawk_suite` orchestrates Caddy, a Slack auth gateway, and four production apps (`hawk-shop`, `hawk-eye`, `hawk-bot`, `hawk-mod`).

## Repos

- **hawk_suite** (Docker Compose + Caddy + Slack auth gateway orchestrator, public): `../hawk_suite`. Clone from `https://github.com/FRC2713/hawk_suite.git` if missing. Read `CLAUDE.md` and `PLAN.md` first. App bugs belong in the individual app repos; production releases use `hawk_suite`'s repo-specific `/ship` skill (`.claude/skills/ship/SKILL.md`), and `deploy.yml` is manual. Bumping `Caddyfile` requires bumping `CADDY_CONFIG_REV`.
- **hawk-shop** (Onshape-driven manufacturing kanban and shop tracker, Astro + React + SQLite + Drizzle, public): `../hawk-shop`. Clone from `https://github.com/FRC2713/hawk-shop.git` if missing. Read `AGENTS.md`, `CONTEXT.md`, and `docs/ONSHAPE.md` first. Onshape has a hard 10,000 API calls/year cap, so every Onshape call must go through `src/lib/onshapeApi/gateway.ts`. Never create ADRs in this repo.
- **hawk-eye** (FRC scouting analytics app, private, requires `FRC2713` org access): `../hawk-eye`. Clone from `https://github.com/FRC2713/hawk-eye.git` if missing. Read its `AGENTS.md` and `APP_BRIEF.md` first once cloned.
- **hawk-bot** (Slack `/hawkbot` team assistant, Google Calendar attendance, and Slack OIDC web config, Node + Bolt + SQLite, public): `../hawk-bot`. Clone from `https://github.com/FRC2713/hawk-bot.git` if missing. Read `CLAUDE.md`, `CONTEXT.md`, and `docs/adr/` first. Never add Slack user-token scopes, and keep `docs/slack-app-manifest.yaml` in sync with code scopes.
- **hawk-mod** (Youth-protection adult-student Slack DM monitoring and compliance, Node + Bolt + SQLite, public): `../hawk-mod`. Clone from `https://github.com/FRC2713/hawk-mod.git` if missing. Read `CLAUDE.md` and `CONTEXT.md` before changing anything. Safety-critical invariants: keep the three token planes separate, students never enroll, roster sync is one-way, never log message text, and gate every Slack entry point on `administrator()`.
- **hawk-app-template** (Starter template for new Hawk web apps, Astro 7 + React 19 + Tailwind 4 + shadcn/ui + SQLite, public): `../hawk-app-template`. Clone from `https://github.com/FRC2713/hawk-app-template.git` if missing. Read `AGENTS.md` and `APP_BRIEF.md` first. Preserve its narrow no-ORM Astro + SQLite template architecture.
- **hawk-brand** (Red Hawk Robotics brand guide, color tokens, original logos/textures/fonts, static GitHub Pages site, and agent instructions for Hawk apps, Node 22, public): `../hawk-brand`. Clone from `https://github.com/FRC2713/hawk-brand.git` if missing. Read `AGENTS.md` first; for Hawk app UI work start with `agents/hawk-apps.md`, consume exact values from `brand/tokens.json` / `brand/tokens.css`, and use original artwork indexed in `assets/manifest.json`. Preserve source wording in `BRAND.md`, record overrides in `brand/updates.md`, and run `npm run build && npm run check` (committing generated `brand/tokens.css` when tokens change).

## Cross-repo relationships

- `hawk_suite` deploys the four apps via immutable GHCR digests pinned in `releases/production.json` and `.hawk/app.json` contracts.
- `hawk-shop` and `hawk-eye` sit behind `hawk_suite`'s Slack auth gateway (`HAWK_SUITE_TRUST_PROXY`).
- All Hawk apps must follow the branding guidelines defined in `hawk-brand` (`../hawk-brand/agents/hawk-apps.md`; quick summary in [../docs/branding.md](../docs/branding.md)).
- `hawk-bot` and `hawk-mod` are deliberately separate Slack apps so user-token DM monitoring stays isolated from general team commands.
- `hawk-shop` replaces the archived `FRC2713/rhr-mfg` repo.
