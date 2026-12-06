# Issue tracker: GitHub

Issues and specs across `FRC2713` repos live as GitHub issues. Use the `gh` CLI for all operations.

When running from `FRC2713/hawk-home`, pass `-R FRC2713/<repo>` explicitly (or run `gh` inside the target repo's checkout so `gh` infers the remote from `git remote -v`).

## Conventions

- **Create an issue:** `gh issue create -R FRC2713/<repo> --title "..." --body "..."`. Use a heredoc for multi-line bodies.
- **Read an issue:** `gh issue view <number> -R FRC2713/<repo> --comments`, filtering comments with `jq` and fetching labels.
- **List issues:** `gh issue list -R FRC2713/<repo> --state open --json number,title,body,labels,comments --jq '[.[] | {number, title, body, labels: [.labels[].name], comments: [.comments[].body]}]'` with `--label` and `--state` filters as needed.
- **Comment on an issue:** `gh issue comment <number> -R FRC2713/<repo> --body "..."`
- **Apply or remove labels:** `gh issue edit <number> -R FRC2713/<repo> --add-label "..."` / `--remove-label "..."`
- **Close:** `gh issue close <number> -R FRC2713/<repo> --comment "..."`

## Pull requests as a triage surface

**PRs as a request surface: no.** Check the target repo's `docs/agents/issue-tracker.md` if it overrides this default.

GitHub shares one number space across issues and PRs, so a bare `#42` may be either. Resolve with `gh pr view 42` and fall back to `gh issue view 42`.

## Skill hooks

- When a skill says "publish to the issue tracker", create a GitHub issue in the target repo.
- When a skill says "fetch the relevant ticket", run `gh issue view <number> --comments`.

## Wayfinding operations

Used by `/wayfinder`. The **map** is a single issue with **child** issues as tickets.

- **Map:** a single issue labelled `wayfinder:map`, holding the Notes, Decisions-so-far, and Fog sections (`gh issue create --label wayfinder:map`).
- **Child ticket:** linked to the map as a GitHub sub-issue via `gh api` on the sub-issues endpoint. Where sub-issues are not enabled, add the child to a task list in the map body and put `Part of #<map>` at the top of the child body. Labels: `wayfinder:research`, `wayfinder:prototype`, `wayfinder:grilling`, or `wayfinder:task`. Assign to the driving dev once claimed.
- **Blocking:** use GitHub's native issue dependencies: `gh api --method POST repos/FRC2713/<repo>/issues/<child>/dependencies/blocked_by -F issue_id=<blocker-db-id>`, where `<blocker-db-id>` is the numeric database ID from `gh api repos/FRC2713/<repo>/issues/<n> --jq .id` (not `#number` or `node_id`). Fall back to a `Blocked by: #<n>` line at the top of the child body if dependencies are unavailable.
- **Frontier query:** list open children of the map, drop any with an open blocker (`issue_dependencies_summary.blocked_by > 0` or an open issue in `Blocked by`) or an assignee; first in map order wins.
- **Claim:** `gh issue edit <n> --add-assignee @me` as the session's first write.
- **Resolve:** `gh issue comment <n> --body "<answer>"`, close the issue with `gh issue close <n>`, and append a context pointer (summary and link) to the map's Decisions-so-far section.
