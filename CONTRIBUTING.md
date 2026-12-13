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

### Current policy: owner-led review

`YioGoi` is the repository owner and release decision maker. `vtozkan` contributes through task branches and pull requests.

- PRs authored by `vtozkan` require an approving human review from `YioGoi` before merge.
- PRs authored by `YioGoi` do not require approval from `vtozkan`. The owner may merge an owner-authored PR after the required checks and review conversations are complete and a merge is authorized.
- `.github/CODEOWNERS` assigns the whole repository, including the ownership file itself, to `@YioGoi`. Required code-owner review identifies the reviewer for collaborator changes.
- AI-assisted reviews and automated checks support review; they do not supply the human approval required for a collaborator's PR.
- New reviewable commits dismiss earlier approvals. Keep a collaborator's PR open until the owner has approved the latest reviewable version.

The GitHub configuration separates the owner review exception from the protections that apply to everyone:

1. Branch protection requires a PR, a successful GitHub Actions `check` from the expected app, an up-to-date branch, resolved conversations and linear history. It applies to administrators; force pushes and deletion of `main` remain disabled. The baseline PR approval count is zero because review is enforced by the separate ruleset.
2. The `Owner review for collaborator PRs` branch ruleset requires one approval, code-owner review and stale-approval dismissal on `main`. Only `YioGoi` has its PR-only review exception. It grants no exception to the independent CI or direct-push protections.

GitHub applies that exception to the account performing the merge, rather than filtering by PR author. Use it only for owner-authored PRs. When merging a collaborator's PR, `YioGoi` must submit an actual approving review first; do not use the exception to skip that review. Never self-approve a PR.

The reviewer should inspect the latest diff, verify the intended behavior and relevant checks, and raise actionable questions. Use Request changes when a change needs correction.

### Merge requirements

Merge only when:

1. The GitHub Actions `check` job has passed and the branch is up to date with `main`.
2. All review conversations have been resolved.
3. For a collaborator-authored PR, `YioGoi` has approved the latest reviewable version. Owner-authored PRs do not depend on collaborator approval.

Use **Squash and merge**, then delete the task branch. The resulting commit should describe the complete change. Start the next task from the updated `main`.

`main` requires pull requests, status checks, and conversation resolution. These requirements apply to administrators too. Direct pushes, force pushes and deletion of `main` are prohibited. The documented owner review exception is the only permitted exception; do not relax any other protection to complete a task.

## Separate release review

Merging a PR does not deploy it. Production remains a manual operation performed by the owner or an explicitly authorized release operator. Repository write access does not grant VPS access.

Use two distinct checkpoints:

1. **Before merge:** inspect the latest diff, run the relevant local/browser checks, wait for the required GitHub `check` job, resolve review conversations and obtain owner approval when the PR is collaborator-authored. Squash merge only after these requirements are met.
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
