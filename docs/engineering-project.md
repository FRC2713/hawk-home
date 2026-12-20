# Engineering project sync

[Engineering](https://github.com/orgs/FRC2713/projects/2) receives missing open issues and pull requests from non-archived FRC2713 repositories. The sync scans all accessible repositories each time, including new ones. It does not change existing statuses, assignees or priorities. The hawk-net auto-add rule can stay enabled. Removing an open item manually can cause it to be added again.

## One-time setup by an organization owner

1. Register a dedicated private [GitHub App](https://github.com/organizations/FRC2713/settings/apps/new) owned by FRC2713. Use hawk-home as the homepage, disable webhooks and leave user authorization off. Grant organization **Projects** read and write, repository **Issues** read and **Pull requests** read, plus required metadata. Install on **all FRC2713 repositories** so private and future repositories are covered. Project write access covers other org projects too, though the script targets only number 2.
2. In [hawk-home environments](https://github.com/FRC2713/hawk-home/settings/environments), create `engineering-sync`. Limit deployments to the selected branch `main` only. Add the App client ID as environment variable `ENGINEERING_APP_CLIENT_ID`. Generate an App private key and store it directly as environment secret `ENGINEERING_APP_PRIVATE_KEY`. Never paste it into source, chat or a PR.
3. After merge, open [Sync Engineering project](https://github.com/FRC2713/hawk-home/actions/workflows/engineering-project.yml), select Run workflow on main and leave dry_run checked. Compare repository and open counts with the organization. A partial App installation can silently omit private work. Only counts are reported because this repository is public.
4. After verifying coverage, set the **repository** [Actions variable](https://github.com/FRC2713/hawk-home/settings/variables/actions) `ENGINEERING_SYNC_ENABLED` to `true`. Runs are scheduled at minutes 07, 22, 37 and 52 UTC and can be delayed by GitHub. To apply immediately, run manually with dry_run unchecked. Verify a subsequent dry run reports zero missing items. Set the variable to false to pause scheduled writes.

If a run fails, check installation access, key validity and API limits. The next run recomputes missing items. GitHub may disable scheduled workflows in inactive public repositories after 60 days. Check the Actions tab if updates stop.

Run local tests with `node --test scripts/engineering-project.test.mjs`. No credentials required.
