# Contributing to Core Initiative

Keep each change focused and reviewable. All brand sites share one repository and one protected `main` branch; each task gets its own short-lived branch.

## Start a task

Start from the latest `main`:

```sh
git switch main
git pull --ff-only
git switch -c feat/contact-validation
```

Use a descriptive branch name:

- `feat/<scope>-<task>` for features.
- `fix/<scope>-<task>` for fixes.
- `docs/<topic>` for documentation.
- `codex/<scope>-<task>` for agent-created work.

For example, `feat/cookie-services` and `feat/contact-validation` are independent tasks. Keep unrelated changes in separate branches and pull requests.

Read the root [README](README.md) for installation and development commands, and [onboarding](docs/onboarding.md) for the application boundaries.

## Commit and open a pull request

Use English commit messages that describe the result, for example `fix: preserve native scrolling during footer closure`.

Commit only the intended files, push the task branch, and open a pull request targeting `main`. Open a draft PR early when feedback would help. Use the PR template to explain the problem, resulting behavior, and validation. Add screenshots or a preview link for visible UI changes when available.

Keep the branch up to date with `main`. Resolve conflicts and rerun relevant validation before requesting another review. Avoid rewriting a branch another person is using.

## Review and merge

### Current phase: shared human review

Shared review is active. Every PR to `main` requires at least **one approving review from another human collaborator with write access**. The author cannot approve their own PR. The current collaborators are `YioGoi` and `vtozkan`: `YioGoi` reviews `vtozkan`'s PRs, and `vtozkan` reviews PRs authored by `YioGoi`.

Automated checks and AI-assisted reviews support the human reviewer; they do not count as the required approval. New reviewable commits dismiss earlier approvals, so request another review after updating the PR. Keep the PR open if the required reviewer is unavailable; do not lower or bypass protection to finish a task.

The reviewer should inspect the latest diff, verify the intended behavior and relevant checks, and raise actionable questions. Use Request changes when a change needs correction.

### Merge requirements

Merge only when:

1. The GitHub Actions `check` job has passed and the branch is up to date with `main`.
2. All review conversations have been resolved.
3. At least one other human collaborator has approved the latest reviewable version.

Use **Squash and merge**, then delete the task branch. The resulting commit should describe the complete change. Start the next task from the updated `main`.

`main` requires pull requests, status checks, and conversation resolution. These requirements apply to administrators too. Direct pushes, force pushes, deletion of `main`, and bypassing protection to finish a task are not part of this workflow.

## Separate release review

Merging a PR does not deploy it. Production remains a manual operation performed by the owner or an explicitly authorized release operator. Repository write access does not grant VPS access.

Use two distinct checkpoints:

1. **Before merge:** inspect the latest diff, run the relevant local/browser checks, wait for the required GitHub `check` job, resolve review conversations and obtain the other human collaborator's approval. Squash merge only after these requirements are met.
2. **Before production:** the owner or authorized release operator reviews the exact merged `main` revision and intended application scope again. Confirm the reviewed source, production origins/indexing, form settings, affected page journeys and rollback version. Build from a clean copy of that revision, test the candidate without public traffic and obtain explicit owner go-ahead for that release before switching live traffic. A general PR approval does not authorize deployment.

A second check is a separate release decision; it does not require a second GitHub approval on the same PR. An explicit owner release request already supplies deployment authorization for its stated scope; do not ask for it again unless that scope materially changes. Keep the existing release live if the release check fails or deployment authorization is missing. Do not copy local preview environment files into production or provide VPS credentials through PRs.

After deployment, verify public HTTPS, affected pages and assets, canonical/hreflang, indexing, sitemaps and relevant form behavior. Record the source commit, image identifiers and verification results; retain the previous known-good release. See [production hosting](docs/production-hosting.md) for the existing build, verification and rollback commands.

## Validation

Run `pnpm check` from the repository root after application or shared-configuration changes. GitHub Actions installs from the frozen lockfile and runs the same command on pushes and pull requests.

For documentation-only changes, check links, examples, and consistency with the implementation. Regenerate a collaboration brief's PDF/HTML only when its source changes. For UI changes, include relevant keyboard, responsive, locale, and reduced-motion checks. Describe what was actually tested and any remaining limits.

## Repository boundaries

- Write documentation, code comments, identifiers, PR descriptions and development guidance in English. Keep translated product copy in the NL, EN and TR dictionaries.
- Keep brand-specific typography, styling and motion inside the relevant application. Share unstyled components only when the task calls for extraction.
- Do not commit secrets, local environment files, generated build output or temporary audit pages. Public example configuration must not contain credentials.
- This repository is public. Keep private collaboration briefs and personal discussions outside it.
- Coordinate changes to shared configuration and API contracts with the other maintainer. Describe any new setup or integration requirements in the PR.
