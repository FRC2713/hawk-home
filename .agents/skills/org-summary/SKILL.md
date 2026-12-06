---
name: org-summary
description: Summarize GitHub issue and pull request activity across all active FRC 2713 repos (as tracked in FRC2713/hawk-home) into a Slack-ready update for a given time window. Use when someone invokes /org-summary (with or without a duration like "7d", "2 weeks", "since 2026-11-01") or asks for a Slack summary of what happened across the FRC 2713 org.
---

# org-summary

Build a concise, Slack-ready summary of GitHub issue and pull request activity across every active `FRC2713` repository tracked in `FRC2713/hawk-home`.

## 1. Resolve the duration

Check the user's invocation for a time window (for example `7d`, `24h`, `2 weeks`, `last month`, `since 2026-11-15`).

- **If no duration was provided, stop and ask before fetching anything.** Offer common options (`7d`, `14d`, `30d`, or a custom date/range).
- Once you have a duration, compute the exact UTC cutoff timestamp (`YYYY-MM-DDTHH:MM:SSZ`) from the current date and time. Keep both the cutoff timestamp (for API queries) and the human-readable date range (for the Slack header, e.g. `Nov 24 - Dec 1`).

## 2. Find the active repos

A repository counts as active if it is listed in the active sections of `repos/*.md` inside `FRC2713/hawk-home`. Always include `FRC2713/hawk-home` itself as well. Skip sections titled "Replaced and archived repos" or repos explicitly marked archived.

How to read `repos/*.md`:

1. If the current working directory is `FRC2713/hawk-home`, read `repos/*.md` directly.
2. Otherwise check sibling folders (`../hawk-home/repos/*.md`, `../frc2713-home/repos/*.md`, or `../home/repos/*.md` if its git remote is `FRC2713/hawk-home`).
3. If no local clone is found, fetch the list from GitHub via `gh api repos/FRC2713/hawk-home/contents/repos` and read each `.md` file.

## 3. Fetch issue and PR activity

Verify GitHub CLI access first with `gh auth status`. If the user is not signed in, tell them to run `gh auth login` and stop.

For each active repo `FRC2713/<repo>`:

1. **Issues** updated on or after the cutoff timestamp (filtering out PRs via `.pull_request == null`):
   ```bash
   gh api --paginate "repos/FRC2713/<repo>/issues?state=all&since=<CUTOFF_ISO>&per_page=100" \
     --jq '[.[] | select(.pull_request == null) | {number, title, state, html_url, created_at, closed_at, updated_at, labels: [.labels[].name], comments, user: .user.login, assignees: [.assignees[].login]}]'
   ```
2. **Pull requests** updated on or after the cutoff timestamp (using `/pulls` so `merged_at` and `draft` are available):
   ```bash
   gh api "repos/FRC2713/<repo>/pulls?state=all&sort=updated&direction=desc&per_page=100" \
     --jq '[.[] | select(.updated_at >= "<CUTOFF_ISO>") | {number, title, state, draft, html_url, created_at, merged_at, closed_at, updated_at, labels: [.labels[].name], user: .user.login}]'
   ```
3. For issues that have comments (`comments > 0`) and were updated inside the window, fetch comments since the cutoff when needed to understand what actually changed:
   ```bash
   gh api "repos/FRC2713/<repo>/issues/<number>/comments?since=<CUTOFF_ISO>&per_page=100" \
     --jq '[.[] | {user: .user.login, created_at, body}]'
   ```
4. Classify activity inside the window:
   - **Merged PRs:** `merged_at >= CUTOFF_ISO`
   - **Open / active PRs:** open PRs created or updated in the window (note if `draft: true`)
   - **Closed issues:** `closed_at >= CUTOFF_ISO`
   - **Opened issues:** `created_at >= CUTOFF_ISO` (and still open)
   - **Active issues:** opened earlier, still open, with comments or updates inside the window
5. **Deduplicate overlapping work:** if a merged PR closed an issue in the same window, combine them into one bullet (for example `Merged <pr|#43> (closed <issue|#42>)`) instead of repeating the same change twice.
6. **Private repos:** if a repo returns `404` or `403`, do not fail the run. Record the repo name and mention it in a short note at the end of your response (not inside the Slack message unless helpful).

## 4. Write the Slack summary

Format the summary as **rendered standard Markdown** (not inside a fenced code block, and never using Slack API `<url|label>` syntax). Slack's composer preserves bold text, bullet lists, and clickable `[label](url)` links when you copy-paste rendered Markdown, whereas pasting raw Slack API mrkdwn (`*bold*`, `<url|label>`) breaks links and turns headings italic.

- Use `**bold**` for the title and repo headings, and `*italic*` for the top-line count.
- Use `[PR #43](https://github.com/FRC2713/repo/pull/43)` for PRs and `[#12](https://github.com/FRC2713/repo/issues/12)` for issues.
- Use standard `- ` bullet lists. Do not use `#` Markdown headings or Markdown tables (Slack does not render tables cleanly on paste).
- Keep it tight and scannable. A mentor or student should understand the week in 30 seconds.
- Lead with shipped work (merged PRs and closed issues), then open PRs in progress, then newly opened or active issues.
- Combine closely related PRs or issues into one bullet when that reads cleaner. Skip or collapse routine automated dependency bumps (`dependabot[bot]`) unless they were merged or broke something.
- Omit repos that had zero issue and PR activity in the window.
- Call out open PRs waiting for review, blockers, `needs-triage`, `needs-info`, or `question` items in a short **Needs attention** section at the bottom (omit the section if there are none).
- Never leak secrets or private-repo sensitive details if the user says they are posting to a public channel. If any active private repos had activity, mention that in a brief note outside the summary so the user can review before pasting.

### Output structure

Present the summary between horizontal rules (`---`) as rendered Markdown (no code fence) so the user can highlight and copy-paste it straight into Slack:

---

**FRC 2713 Org Update (Nov 24 - Dec 1)**
*X PRs merged, Y PRs open, Z issues opened/closed across N repos*

**hawk-shop**
- Merged [PR #43](https://github.com/FRC2713/hawk-shop/pull/43) (closed [#42](https://github.com/FRC2713/hawk-shop/issues/42)): short plain-English summary of what shipped.
- Opened [#45](https://github.com/FRC2713/hawk-shop/issues/45): short summary.

**Robot2026**
- Open [PR #19](https://github.com/FRC2713/Robot2026/pull/19): brief summary of work in progress.

**Needs attention**
- [#9](https://github.com/FRC2713/hawk-bot/issues/9) (`needs-triage`): short summary.

---

If zero issues and PRs had activity across all active repos during the window, say so plainly instead of padding the summary.
