# FRC 2713 home

Shared Home Repo for Red Hawk Robotics (FRC Team 2713), following [the Home Repo pattern](https://www.aihero.dev/the-home-repo-pattern).

This repo gives students and mentors one entry point for coding agents across our repositories, along with shared team docs, branding rules, and skills.

## Layout

- `AGENTS.md`: session entry point for Codex, Antigravity, Cursor, and other cross-harness tools.
- `CLAUDE.md`: one-line pointer (`@AGENTS.md`) for Claude Code.
- `repos/`: pointers to active `FRC2713` repositories grouped by area, using sibling paths (`../<repo>`).
- `docs/`: shared branding, coding standards, machine setup, and issue-tracker conventions.
- `plugins/frc2713-skills/`: canonical team skills (`teach-me`, `review-my-code`) exposed as a Claude Code plugin marketplace.
- `.agents/skills/`: synced copy of team skills for cross-platform workspace discovery without Windows symlink issues.
- `scripts/sync-skills.mjs`: keeps `.agents/skills/` in sync with `plugins/frc2713-skills/skills/`.

## Quick start

1. Clone this repo into the same parent folder as your other FRC 2713 clones (for example `~/code/hawk-home` or `C:\code\hawk-home`):
   ```bash
   git clone https://github.com/FRC2713/hawk-home.git
   ```
2. Start your coding agent inside this folder. It reads `AGENTS.md` (or `CLAUDE.md`), looks up sibling repos under `../<repo>`, and clones missing ones when needed.
3. For full macOS, Windows, and harness instructions, see [docs/setup.md](docs/setup.md).

## Team skills

| Skill | What it does |
| --- | --- |
| `/teach-me <topic>` | Adaptive Java and FRC tutor aligned with the `software_training` curriculum. Calibrates what you know and guides you one step at a time. |
| `/review-my-code` | Interactive teaching code review for FRC / WPILib Java. Walks through your code worst-first and guides you to fix issues yourself. |
| `/create-hawk-app` | Guides a non-programmer through checking their computer, creating a safe copy of the Hawk app template, describing their app, verifying it, and opening it locally. |
| `/org-summary [duration]` | Scans GitHub issues and pull requests across all active repos tracked in `FRC2713/hawk-home` over a given duration (or asks if omitted) and builds a Slack-ready org update. |
| `/simulate-game` | Turns an FRC game manual into a simulated game in `hawk-match-sim`, evolves robots to find what wins, shows a match in 3D, and reruns as you change assumptions. |

### Installing skills globally

In Claude Code:

```text
/plugin marketplace add frc2713/hawk-home
/plugin install frc2713-skills@frc2713
```

Update later with `/plugin marketplace update frc2713`.

In Codex:

```bash
codex plugin marketplace add frc2713/hawk-home --ref main
codex plugin add frc2713-skills@frc2713
```

Invoke skills with `/skill-name` in Claude Code or `$skill-name` in Codex.

### Adding or editing a skill

1. Edit or create `plugins/frc2713-skills/skills/<skill-name>/SKILL.md`.
2. Run `node scripts/sync-skills.mjs` to update `.agents/skills/`.
3. Bump `version` in `plugins/frc2713-skills/.claude-plugin/plugin.json`, `plugins/frc2713-skills/.codex-plugin/plugin.json`, and `.claude-plugin/marketplace.json`.
4. Update the Skills table above and open a PR.
