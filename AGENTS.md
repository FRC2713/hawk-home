# FRC 2713 home repo

This is the shared entry point for coding agent sessions across Red Hawk Robotics (FRC Team 2713) repositories. Start cross-repo planning, issue triage, onboarding, and multi-repo work here, then edit inside each target repo's checkout or a git worktree.

## Repositories

All local clones live as sibling directories beside this repo (`../<repo>`). Pointers are grouped by area:

- **Hawk Suite** (orchestrator, shop tracker, scouting analytics, Slack bots, app template, brand guide): see [repos/hawk-suite.md](repos/hawk-suite.md)
- **Robotics and vision** (competition robot code, coprocessor vision, camera hardware, telemetry analysis, match simulation, pathing libraries): see [repos/robotics-and-vision.md](repos/robotics-and-vision.md)
- **Scouting and events** (match scouting PWA, event displays, transport): see [repos/scouting-and-events.md](repos/scouting-and-events.md)
- **Training and facilities** (Java onboarding site, maze solver library, lab proposal): see [repos/training-and-facilities.md](repos/training-and-facilities.md)

## Working across repos

1. Check the relevant file under `repos/` before exploring or cloning. If `../<repo>` already exists, work there. If it is missing, clone it into `../<repo>` from its listed GitHub remote.
2. Read the target repo's own `AGENTS.md` or `CLAUDE.md` (and `CONTEXT.md` if present) before editing code in it. Repo-specific rules override general defaults here.
3. For parallel work or risky changes in a child repo, create a git worktree inside that clone rather than mixing changes on `main`.
4. Private repos listed under `repos/` require `FRC2713` GitHub org access. If a clone fails with a permission error, tell the user and stop instead of working around it.

## Guardrails

- **Secrets:** never read, print, copy, or commit `.env`, `.env.*`, private keys, or token files.
- **Git and releases:** do not commit, push, open PRs, or deploy to production unless the user asks. Do not push directly to `main` or deploy robot code to a robot without human review.
- **Hawk Suite production:** app bugs belong in the individual app repos, not `hawk_suite`. Production releases only happen through `hawk_suite`'s release workflow after explicit confirmation.
- **Hawk app branding:** all Hawk apps must follow the branding guidelines defined in `FRC2713/hawk-brand` (`../hawk-brand/agents/hawk-apps.md`, with `BRAND.md` and `brand/updates.md`). Before changing UI, themes, brand assets, charts, or user-facing copy in any Hawk app, read `../hawk-brand/agents/hawk-apps.md` (cloning `https://github.com/FRC2713/hawk-brand.git` into `../hawk-brand` if missing), use exact values from `brand/tokens.json` / `brand/tokens.css`, use unmodified original marks/assets from `assets/manifest.json` with self-hosted local fonts, and record the consumed `hawk-brand` commit SHA in the app's branding docs.
- **Youth protection (`hawk-mod`):** never weaken or bypass `hawk-mod`'s token-plane isolation, one-way roster sync, `administrator()` gating, or no-message-text logging rules.

## Team skills

Team skills live in `plugins/frc2713-skills/skills/` (synced to `.agents/skills/` for workspace discovery):

- `/teach-me <topic>`: adaptive Java and FRC tutor aligned with the `software_training` curriculum. Calibrates what the student knows and teaches one step at a time.
- `/review-my-code`: interactive teaching code review for FRC and WPILib Java. Surfaces issues worst-first and guides the student to fix them instead of rewriting the file.
- `/create-hawk-app`: guides a non-programmer through preflight checks, creating a safe copy of `hawk-app-template`, describing the app, verifying it, and opening it locally.
- `/org-summary [duration]`: summarizes GitHub issue and pull request activity across all active `FRC2713` repos tracked in this repo into a Slack-ready update. Asks for a duration if omitted.
- `/simulate-game`: turns an FRC game manual into a simulated game in `../hawk-match-sim`, evolves robots to find what wins, and iterates on the assumptions with the user.

When a student asks to learn a concept or wants a teaching review of their robot code, use `/teach-me` or `/review-my-code`.

## Shared docs

Read these on demand rather than loading everything upfront:

- [docs/branding.md](docs/branding.md): quick summary of Red Hawk Robotics 2713 branding rules (canonical source: `FRC2713/hawk-brand` in `../hawk-brand`).
- [docs/coding-standards.md](docs/coding-standards.md): WPILib/Java, Hawk web app, Docker, and git conventions.
- [docs/setup.md](docs/setup.md): macOS, Windows, and multi-harness setup instructions.
- [docs/agents/issue-tracker.md](docs/agents/issue-tracker.md): GitHub Issues and Wayfinder commands via `gh`.
- [docs/agents/triage-labels.md](docs/agents/triage-labels.md): canonical 5-label triage mapping.
- [docs/agents/domain.md](docs/agents/domain.md): lazy `CONTEXT.md` glossary and ADR conventions.
