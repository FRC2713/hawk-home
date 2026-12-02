# Triage labels

Default mapping between the five canonical triage roles and GitHub issue labels across `FRC2713` repos. Check a target repo's own `docs/agents/triage-labels.md` if it defines custom overrides.

| Role in skills    | Label in tracker  | Meaning                                  |
| ----------------- | ----------------- | ---------------------------------------- |
| `needs-triage`    | `needs-triage`    | Maintainer needs to evaluate this issue  |
| `needs-info`      | `needs-info`      | Waiting on reporter for more information |
| `ready-for-agent` | `ready-for-agent` | Fully specified, ready for an AFK agent  |
| `ready-for-human` | `ready-for-human` | Requires human implementation            |
| `wontfix`         | `wontfix`         | Will not be actioned                     |

When a skill refers to a role (such as applying the AFK-ready triage label), use the corresponding label string in the middle column.
