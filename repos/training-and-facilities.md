# FRC 2713 training and facilities repos

Student software onboarding curriculum, supporting Java libraries, and facilities proposals.

## Active repos

- **software_training** (Interactive browser Java onboarding curriculum using CheerpJ, Vite + React 19 + CodeMirror 6, public): `../software_training`. Clone from `https://github.com/FRC2713/software_training.git` if missing. Read `AGENTS.md`, `CONTEXT.md`, and `docs/adr/0001-derive-lesson-order-from-position.md` first. Run all `npm` commands inside `site/`. Uses gapped `order` multiples of 10, concept-only titles, `{n}` link tokens, and `HashRouter`.
- **maze-solver-java** (Pure Java 8 maze solver library compiled to `.jar` for CheerpJ in `software_training`, Maven, public): `../maze-solver-java`. Clone from `https://github.com/FRC2713/maze-solver-java.git` if missing. Read `CONTRACT.md` and `README.md` first. Must target Java 8 bytecode (`--release 8`) with zero runtime dependencies; update `CONTRACT.md` in lockstep with `software_training/site/src/lib/mazeHarness.ts`.
- **garage-proposal** (Static proposal site with Three.js 3D viewer for the Melrose robotics lab, Astro 7 + React 19, public): `../garage-proposal`. Clone from `https://github.com/FRC2713/garage-proposal.git` if missing. Read `AGENTS.md` first. Keep `output: "static"`, prefix links with `import.meta.env.BASE_URL`, never hand-edit `.glb` models, never invent unconfirmed district figures, and run `npm run check` before pushing to `main` (auto-deploys to GitHub Pages).

## Replaced and archived repos

- **skills** (`FRC2713/skills`): consolidated into this repo (`FRC2713/hawk-home`). Team skills now live in `plugins/frc2713-skills/skills/`.
- **rhr-mfg** (`FRC2713/rhr-mfg`, archived): legacy Next.js + Supabase manufacturing tracker, superseded by `hawk-shop`.
