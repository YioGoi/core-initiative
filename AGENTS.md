# Repository guidance

## Language

Write documentation, code comments, identifiers, and development guidance in English. Keep translated website copy in the appropriate locale dictionaries; Dutch, English, and Turkish are supported product languages.

## Current scope

This repository contains the Core, Construct, Cookie, Tool, Agent, Reflection and Spoon Next.js applications and shared configuration. Preserve each brand's independent visual direction. Shared form components are planned under `common/component/`; avoid adding styling or backend features without a task that calls for them.

## Validation

Use the root README for setup and commands. Run `pnpm check` after application or shared-config changes. Check documentation links and regenerate the PDF/HTML brief when its source content changes.

## Branches and pull requests

Follow [CONTRIBUTING.md](CONTRIBUTING.md). Create a task branch before editing; use `codex/<scope>-<task>` for agent-created branches. Push work to that branch and open a PR targeting `main` when publication is authorized.

Do not push directly to `main`, self-approve a PR, bypass branch protection, or dismiss required reviews to complete a task. Shared review is active in CONTRIBUTING.md: every PR requires approval from at least one other human collaborator with write access. Automated and AI-assisted reviews do not replace required human approval. When a merge is authorized, merge only after passing required checks, resolved review conversations and any approval required by the active phase; use squash merge. Leave the PR open if a required reviewer is unavailable.

Production deployment is separate from merging. Follow the second release check in CONTRIBUTING.md and obtain explicit owner authorization for the intended release before changing live traffic. Preserve rollback and verify the deployed pages afterward.
