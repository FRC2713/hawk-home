# Machine and harness setup

How to clone `FRC2713/home` and configure your coding agent on macOS or Windows.

## 1. Folder layout

Pick one parent folder for your FRC 2713 repos, such as `~/code` on macOS/Linux or `C:\code` on Windows. Clone `FRC2713/home` alongside your other clones:

```text
code/
  home/                 # or frc2713-home/ if you have a personal home repo
  Robot2026/
  software_training/
  hawk-shop/
  ...
```

Because every pointer in `repos/*.md` uses relative sibling paths (`../<repo>`), the folder name of this repo does not matter.

```bash
git clone https://github.com/FRC2713/home.git
```

## 2. GitHub CLI (`gh`)

Install `gh` and sign in so agents can read issues, inspect PRs, and clone private `FRC2713` repos you have access to:

- macOS: `brew install gh`
- Windows: `winget install GitHub.cli`
- Sign in: `gh auth login`

## 3. Coding agent setup

Start your agent session inside this repo folder. Each tool picks up the config automatically:

| Tool | Startup file | Team skills discovery |
| --- | --- | --- |
| Claude Code | `CLAUDE.md` (`@AGENTS.md`) | Install the marketplace plugin below, or use `.agents/skills/` in workspace |
| Codex | `AGENTS.md` | Reads `.agents/skills/` automatically |
| Antigravity / Gemini | `AGENTS.md` | Reads `.agents/skills/` automatically |
| Cursor / Copilot | `AGENTS.md` | Reads `.agents/skills/` or `AGENTS.md` |

### Plugin install (recommended for global skills)

If you want `teach-me`, `review-my-code`, `create-hawk-app`, and `org-summary` available in any repo (not just when starting from `FRC2713/home`), install the plugin:

In Claude Code:

```text
/plugin marketplace add frc2713/home
/plugin install frc2713-skills@frc2713
```

Update later with `/plugin marketplace update frc2713`.

In Codex:

```bash
codex plugin marketplace add frc2713/home --ref main
codex plugin add frc2713-skills@frc2713
```

## 4. Windows notes

- This repo avoids git symlinks on purpose so Windows clones work without Developer Mode.
- Team skills are authored in `plugins/frc2713-skills/skills/` and copied into `.agents/skills/` using Node (`node scripts/sync-skills.mjs`).
- Verify they match at any time with:
  ```bash
  node scripts/sync-skills.mjs --check
  ```
