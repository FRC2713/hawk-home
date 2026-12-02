# Domain docs

Default convention for how engineering skills read domain documentation inside any child repo. Check the target repo's own `docs/agents/domain.md` first for exceptions (for example, `hawk-shop` forbids ADRs).

## Before exploring a repo

Check for these files at the target repo root:

- `CONTEXT.md` (or `GLOSSARY.md` in `hawk-eye`)
- `docs/adr/`

If they do not exist, proceed silently. Do not flag their absence or suggest creating them upfront. The `/domain-modeling` skill creates the glossary lazily when terms need resolution.

## Vocabulary and ADRs

- Use the exact terms defined in the repo's `CONTEXT.md` in issue titles, PRs, code comments, and test names. Avoid inventing synonyms the glossary rejects.
- When a proposal conflicts with an existing ADR in `docs/adr/`, flag the conflict explicitly before editing.
- Never create ADRs in repos that explicitly opt out (such as `hawk-shop`, which records lasting decisions inside area docs and `CONTEXT.md`).
