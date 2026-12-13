# Production hosting

Seven independent Next.js containers run on one Linux VPS. Caddy handles host-based routing, HTTP-to-HTTPS redirects, certificate renewal and compression. A private Nginx gateway rate-limits contact submissions; all other traffic goes directly from Caddy to the relevant application. There is no shared application database or public administration panel.

## Release boundaries

- Build from a reviewed, checked commit. Production changes follow the same PR and squash-merge workflow as application changes. Collaborator-authored PRs require owner approval; owner-authored PRs do not depend on collaborator approval. Required CI and conversation resolution apply to everyone.
- Merge does not deploy. Before switching public traffic, perform the separate release check in [CONTRIBUTING](../CONTRIBUTING.md): confirm the exact merged revision, application scope, production configuration, candidate verification and rollback source, and obtain explicit owner authorization for that release. Repository write access alone does not grant VPS access.
- Build Linux/amd64 images outside the VPS using `deployment/build.py`. Runtime Resend and Turnstile secrets never enter Docker build arguments or image layers.
- Each brand has its own process, network, cache volume, resource limit and environment file. A compromised container is not equivalent to a separate VPS; move customers requiring stronger isolation to their own host.
- Applications run as the unprivileged Node user with a read-only root filesystem. Only cache volumes and temporary directories are writable. Application ports bind to loopback, not the public interface.
- Each application has a `/nl` health check and restarts after process failure or host reboot. A health check alone does not automatically restart an unhealthy but running process; investigate unhealthy status.
- Keep release-tagged images and the previous release selector for rollback. Deployments can briefly restart a brand; this is not a highly available or zero-downtime platform.

## Environment and builds

Prepare one private `env/BRAND.env` per brand using the documented [contact variables](contact-delivery.md). Keep this directory outside Git and build contexts, with directory mode 700 and file mode 600. Production origins must be the exact HTTPS origins from `common/config/index.ts`. Set `NEXT_PUBLIC_CONTACT_EMAIL` to the brand's existing forwarding alias, `NEXT_PUBLIC_CONTACT_DELIVERY=enabled`, `NEXT_PUBLIC_SITE_INDEXING=enabled`, and `CONTACT_ALLOW_PREVIEW=false`.

```sh
python3 deployment/build.py --release RELEASE --env-dir /absolute/private/env
# Optional: build only one independently releasable brand.
python3 deployment/build.py --release RELEASE --env-dir /absolute/private/env --brand construct
```

Only the public Turnstile site key, contact email alias, delivery mode, canonical origin, indexing flag and release identifier are embedded during builds. A change to a public value needs a new build. Server secrets are supplied at runtime using Compose environment files. Do not copy `.env.local` unchanged: its localhost origin would break form verification and public metadata.

The builder uses a frozen pnpm lockfile and Node.js 24. Record Docker image IDs and the exact Git commit in a release manifest. Base-image tags resolve to image digests during the build; retained release images are the rollback source. Rebuild intentionally to receive base-image security updates.

Transfer the images, `deployment/` configuration and private environment directory to the deployment directory using SSH. Do not upload `.git`, local previews, raw environment files inside archives intended for publication, or unrelated project files. Use `docker load` for the transferred images. Inspect configuration without printing interpolated secrets (`docker compose config --quiet`, not the complete config output).

```sh
sh deployment/deploy.sh RELEASE
# On the VPS, verify each actual production build before DNS changes.
python3 deployment/verify.py
# After public DNS and TLS are ready, verify the real hosts.
python3 deployment/verify.py --public
```

The deploy script runs inside its own directory, records `release.env`, retains `release.previous.env` and waits for container health. It expects `env/` alongside `compose.yaml`. For explicit rollback, run the script with the previously verified release tag. Keep the matching Compose/proxy configuration with the release; incompatible configuration changes cannot be reverted using only an image tag. Do not prune the current or previous release's images or certificate/cache volumes.

## DNS and TLS

The canonical hosts are `coreinitiative.nl`, `construct.coreinitiative.nl`, `cookie.coreinitiative.nl`, `tool.coreinitiative.nl`, `agent.coreinitiative.nl`, `reflection.coreinitiative.nl`, and `spoon.coreinitiative.nl`. Use explicit A records for these hosts and a `www` CNAME to the root. Caddy permanently redirects `www` to the canonical Core domain. Only publish AAAA after verifying the server's actual IPv6 address and external HTTPS reachability; the allocated `/64` is not a host address.

Replace Porkbun parking web records only after application checks pass. Preserve the root MX records and SPF, Resend DKIM and sending CNAMEs, and `_dmarc.mail`. Nameservers and mail forwarding do not need to change. Save the previous web records for DNS rollback. TTL 600 means resolver caches can retain the old parking destination for approximately ten minutes, sometimes longer.

Allow public TCP 80/443 at the cloud firewall for HTTP validation and HTTPS, retain key-only SSH and necessary ICMP, and keep application ports private. Caddy stores certificates in persistent `caddy_data`; do not delete that volume during redeployment. The Caddy administration endpoint is container-local and not published.

## Search and AI discovery

- All 21 locale pages must return rendered HTML, one H1, an accurate title/description, a self-referencing HTTPS canonical, reciprocal NL/EN/TR alternates and Dutch `x-default`.
- Each brand owns its sitemap, robots rules, Open Graph images and structured data. Invalid locales return a real 404. The root redirects permanently to `/nl`.
- Private previews must use `NEXT_PUBLIC_SITE_INDEXING=disabled` at build time and access protection. Noindex and robots exclusions are not authentication. Never point production DNS at a disabled or localhost build.
- Preserve Next.js streaming and cache headers. The proxy does not cache contact responses, rewrite locale URLs or serve an SPA fallback for missing pages.
- Verify DNS, TLS, redirects, canonical URLs, robots, sitemap, metadata, assets and live forms after deployment. Provider acceptance alone does not prove inbox delivery.
- Submit the seven sitemaps in Search Console after establishing a DNS-verified domain property. This is separate from launch and requires access to the intended Google account.
- AEO builds on crawlable, useful, factual content and clear entity relationships. Structured data, linked brands and hosting choices do not guarantee rankings, citations or inclusion in AI answers. Do not add fabricated projects, reviews or business information.

## Abuse, privacy and operations

The contact gateway allows five requests per minute per client IP with a burst allowance, and an aggregate 30 per minute limit. It returns localized-compatible `429` JSON and `Retry-After`. Rate limits and Turnstile are complementary, not a daily quota or a guarantee against spam. Caddy overwrites the client-IP header; the gateway has no public port. Request bodies are limited to approximately 24 KB at the proxy and 24,000 bytes by the application.

Nginx access logging is off, and no contact body or token is intentionally logged. Docker logs rotate. Mailbox/Resend access and retention still need ongoing management; visitor privacy information must reflect the actual operator and processors. Do not treat a short contact notice as a complete legal policy.

Daily provider disk backups are enabled with seven slots. Check backup completion and perform a restore test to a temporary host when needed. This is not an independent off-provider backup strategy; databases or customer uploads added later require application-consistent backups and an agreed recovery objective. Git preserves source, not secrets, certificates or future customer data.

Monitor container health, RAM/swap, disk, image-cache growth, restarts, contact/provider errors, certificate expiry and the public URLs. Resource limits do not increase the VPS's total capacity. Upgrade or separate workloads before sustained memory pressure; do not assume a fixed number of customer sites will fit. Provider spend alerts do not impose a hard traffic spending cap.

SSH uses a dedicated operator key; never put the private key in Git or a Docker image. Enable account 2FA and retain an independent recovery route. OS security updates are enabled. Runtime/container dependencies still require intentional rebuilds and rollout; an OS update does not patch existing container images.

References: [Next.js self-hosting](https://nextjs.org/docs/app/guides/self-hosting), [standalone output](https://nextjs.org/docs/app/api-reference/config/next-config-js/output), [Docker on Ubuntu](https://docs.docker.com/engine/install/ubuntu/), [Caddy HTTPS](https://caddyserver.com/docs/automatic-https), [Nginx request limits](https://nginx.org/en/docs/http/ngx_http_limit_req_module.html), [Hetzner backups](https://docs.hetzner.com/cloud/servers/backups-snapshots/overview/).
