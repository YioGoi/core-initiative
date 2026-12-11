# Production launch verification

Verified on 11 December 2026. All seven canonical hosts are live on the Core Initiative Linux VPS. The initial production infrastructure was reviewed in [PR #9](https://github.com/YioGoi/core-initiative/pull/9), following contact delivery in [PR #8](https://github.com/YioGoi/core-initiative/pull/8). The initial release is `launch-20261211-02`; its server-side manifest records the source commit and exact Docker image IDs. Publication-state copy is being aligned with the live sites in a follow-up release.

## Verified

- All seven authoritative A records point to the new VPS. The `www` CNAME targets the root domain. Mail forwarding MX, SPF, Resend sending CNAMEs, DKIM and DMARC records were preserved; nameservers were unchanged.
- Trusted HTTPS certificates were issued for the seven canonical hosts and `www`. All seven hosts returned HTTPS 200 from an external client using the correct hostname/SNI and normal certificate validation.
- All 21 NL/EN/TR pages passed the production smoke tool on the VPS, including self-referencing canonical URLs, reciprocal language alternates, Dutch default redirects, indexable robots metadata, structured data, social images, stylesheets, robots/sitemaps and real invalid-locale 404 responses.
- Optimized images were fetched successfully from the Linux runtime. Read-only application filesystems, unprivileged runtime users, writable cache volumes and memory bounds did not prevent image rendering.
- All seven real English production forms passed Turnstile verification and showed successful submission. Each distinct synthetic notification was observed in the configured Gmail inbox. Source brands were Core Initiative, Construct, Cookie, Tool, Agent, Reflection and Spoon. No real client information was used.
- Negative tests rejected invalid enquiries and foreign origins before email delivery. The actual request gateway returned JSON 429 with Retry-After for rate limits and 413 for oversized requests.
- GitHub CI, root `pnpm check` (49 contact tests, type checks, seven production builds), dependency audit, proxy syntax, documentation links and staged secret checks passed for the hosting release.
- Key-only SSH, a cloud firewall for SSH/ICMP/HTTP/HTTPS, loopback-only application ports, Docker log rotation and OS unattended security updates were verified. Daily provider disk backups remain enabled.

## Limits and follow-up

- Local resolver caches briefly retained old parking DNS after the authoritative records changed. This can temporarily produce an old page or handshake failure; certificate validation was never disabled to work around it. The VPS resolver and direct external hostname/SNI checks confirmed the new endpoints.
- The old wildcard CNAME to Porkbun parking remains. Its deletion prompt was cancelled by the user; no further deletion was attempted. Explicit records for the seven sites and `www` override it, so it does not prevent this launch. Removing it is optional cleanup and must preserve mail records.
- Inbox receipt depends on the existing narrowly scoped Gmail notification rule, particularly for Spoon. It is not proof of unaided sender reputation for other recipients.
- Physical-phone and native screen-reader checks were not completed. Automated checks and browser snapshots do not establish WCAG certification.
- Search Console domain verification/submission, ongoing SEO/AEO content work, uptime alerts, independent off-provider backups and a full restore exercise are subsequent work. Hosting does not guarantee rankings or AI citations.
- The server is a single point of failure. Resource limits do not provide high availability or the isolation of separate customer VPS instances. Follow [production hosting](production-hosting.md) for rollback and capacity guidance.
