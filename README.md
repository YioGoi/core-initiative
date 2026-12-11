# Core Initiative

A monorepo for independently deployable brand sites. Core Initiative connects six specialist directions; each brand owns its content, typography, styling and interaction design.

## Current state

- **Construct:** a working, multilingual web studio frontend with a layered ceramics scroll scene, an immersive instrument e-commerce concept, a Core family directory and an elastic particle reveal beneath the footer.
- **Core Initiative:** a multilingual umbrella site with a native 3D kernel, six-studio explorer and convergence/iris motion.
- **Cookie:** a multilingual design studio concept with its own typography, tactile brand study and two scroll-driven transitions.
- **Tool:** a software and systems studio with a phase instrument, an assembling workflow and layered architecture motion.
- **Agent:** an AI studio with an opening aperture, selectable workflow study and human-handoff motion.
- **Reflection:** a visibility studio with a panoramic reflected-light field, layered product parallax and three discovery perspectives.
- **Spoon:** a creative workshop with sunrise/glass depth scenes, material studies and an interactive SVG playground.
- **Contact:** All seven forms support a shared server-side delivery path using Resend and server-validated Turnstile. It stays disabled until credentials, sender DNS and the destination inbox are configured. Disabled mode preserves the email-draft/local-preview behavior.
- **Backend:** same-origin Next.js contact endpoints reuse one validation and email-delivery module. No database or dashboard is required. A separate .NET service remains an option if the workflow later needs it.
- **Deployment:** local development and production builds work. All seven canonical domains run on a Linux VPS with independent Docker applications, Caddy HTTPS and working contact delivery. See the production hosting guide for environment, DNS, validation and rollback.

## Run locally

Use Node.js 24 and pnpm 10.28.2, pinned in `.nvmrc` and `package.json`.

```sh
git clone https://github.com/YioGoi/core-initiative.git
cd core-initiative
nvm use
npm install --global pnpm@10.28.2
pnpm install --frozen-lockfile
pnpm dev:construct
```

Skip the global installation if pnpm is already installed. You can use Node.js 24 directly without nvm.

| Application | Local URL | Directory |
| --- | --- | --- |
| Core Initiative | http://localhost:3000/nl | `core-initiative-site/` |
| Construct | http://localhost:3001/nl | `construct-site/` |
| Cookie | http://localhost:3002/nl | `cookie-site/` |
| Tool | http://localhost:3003/nl | `tool-site/` |
| Agent | http://localhost:3004/nl | `agent-site/` |
| Reflection | http://localhost:3005/nl | `reflection-site/` |
| Spoon | http://localhost:3006/nl | `spoon-site/` |

All applications support `/nl`, `/en` and `/tr`; `/` redirects to Dutch. No external accounts or environment variables are required to start. For optional configuration, copy the relevant application's `.env.example` to `.env.local`. Local environment files are ignored by Git.

## Commands

```sh
pnpm dev            # Run all sites
pnpm dev:core       # Run Core only
pnpm dev:construct  # Run Construct only
pnpm dev:cookie     # Run Cookie only
pnpm dev:tool       # Run Tool only
pnpm dev:agent      # Run Agent only
pnpm dev:reflection # Run Reflection only
pnpm dev:spoon      # Run Spoon only
pnpm typecheck      # Type-check shared config and all sites
pnpm build          # Build all sites for production
pnpm test:contact   # Contact validation and delivery tests with mocked providers
pnpm check          # Contact tests, type checks and production builds
```

## Repository map

```text
core-initiative/
├── core-initiative-site/  # Umbrella site and six-direction collective explorer
├── construct-site/       # Web studio implementation and brand-specific components
├── cookie-site/          # Design studio concept and independent motion language
├── tool-site/            # Software studio prototype and phase/depth motion studies
├── agent-site/           # AI studio prototype and aperture/workflow motion
├── reflection-site/      # Visibility studio and panoramic reflected-light motion
├── spoon-site/           # Creative workshop and interactive light playground
├── common/
│   ├── config/           # Brand registry and locale definitions
│   ├── component/        # Shared Core signature; future unstyled form elements
│   └── contact/          # Shared form delivery, verification and locale feedback
└── docs/
    ├── onboarding.md     # File-level orientation and first integration
    └── architecture.md   # Current behavior and planned boundaries
```

Each site consumes `@core-initiative/common/config`. Brand-specific styles stay inside the relevant application. The unstyled Core signature is shared through `@core-initiative/common/component/core-mark`. Shared form components have not been extracted yet.

| Brand | Focus |
| --- | --- |
| Core Initiative | Shared origin and brand family |
| Construct | Websites and e-commerce |
| Cookie | Brand and digital design |
| Tool | Software and systems |
| Agent | AI and automation |
| Reflection | Visibility and content |
| Spoon | Creative workshop |

## Development references

Changes go through task branches and reviewed pull requests. Read the [contribution workflow](CONTRIBUTING.md) before starting work.

- [Quick onboarding](docs/onboarding.md)
- [Contact delivery setup and launch verification](docs/contact-delivery.md)
- [Production hosting, deployment and SEO checks](docs/production-hosting.md)
- [Production launch verification](docs/production-launch.md)
- [Architecture and integration boundaries](docs/architecture.md)
- [Family identity and integration review](docs/family-review.md)
- [Core umbrella prototype, motion and local setup](core-initiative-site/README.md)
- [Construct implementation, contact setup and image provenance](construct-site/README.md)
- [Cookie concept, motion behavior and asset provenance](cookie-site/README.md)
- [Tool prototype, motion direction and local setup](tool-site/README.md)
- [Agent prototype, workflow illustration and local setup](agent-site/README.md)
- [Reflection prototype, broad parallax fields and local setup](reflection-site/README.md)
- [Spoon prototype, creative playground and local setup](spoon-site/README.md)

Current collaboration briefs are shared separately. Historical generated snapshots under `output/` are not the current setup reference.

Documentation, code comments, identifiers and development guidance use English. Translated website copy belongs in the Dutch, English and Turkish locale dictionaries.
