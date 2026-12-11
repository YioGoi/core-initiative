# Contact delivery

Seven brand-owned forms use same-origin Next.js endpoints and one shared server implementation. No separate .NET host, database or admin panel is needed for the initial launch. The integration is implemented. Sender-domain verification, forwarding addresses and local credentials are configured; production deployment is now live. All seven local forms have real provider-accepted test submissions, and all seven notifications were found in the destination Gmail account. Local end-to-end delivery is verified for all seven brands. Six brands reached the inbox after sender authentication and subject corrections. Spoon required a user-approved, narrowly scoped Gmail notification rule; a new submission after that rule was saved reached the inbox automatically. Real HTTPS-domain submissions and inbox receipt are now verified for all seven brands; see [production launch verification](production-launch.md).

## Accounts and DNS

1. Select the destination inbox (`CONTACT_TO`). All seven sites can use the same inbox; subjects and provider tags identify the brand and locale. Configure inbox filters later if useful.
2. In Resend, verify a sending domain you own. Prefer a dedicated subdomain such as `mail.coreinitiative.nl` so its sending records do not replace Porkbun’s root-domain receiving/forwarding records. Use the exact DNS records supplied by Resend. The sender (`CONTACT_FROM`) could then be `forms@mail.coreinitiative.nl`; it is a server notification identity, not a purchased mailbox.
3. Publish a DMARC policy for the actual From domain. The local integration uses TXT `_dmarc.mail.coreinitiative.nl` with `v=DMARC1; p=none;` and TTL 600. This initial non-enforcing policy allows authentication to be evaluated; it does not guarantee inbox placement. Preserve root receiving records and review authentication before enforcing rejection.
4. Create a sending-scoped Resend API key for that verified domain. Keep open/click tracking off for these enquiry notifications.
5. Create a Cloudflare Turnstile widget with the seven production hostnames allowed. The domain can keep its existing DNS provider; moving nameservers is not required for Turnstile. Use its public site key and private verification secret.
6. The initial production host is a Linux VPS with independently deployed Node.js containers. Follow [production hosting](production-hosting.md) for private runtime environment files, TLS, rate limits and public validation. The API requires a server runtime, not static-only export.

Sources: [Resend domains](https://resend.com/docs/dashboard/domains/introduction), [sending API](https://resend.com/docs/api-reference/emails/send-email), [DMARC and subdomains](https://resend.com/blog/how-dmarc-applies-to-subdomains), [Turnstile setup](https://developers.cloudflare.com/turnstile/get-started/), [Vercel Hobby scope](https://vercel.com/docs/plans/hobby).

## Environment

Copy the relevant `.env.example` locally, or set these in the production host’s environment. Never commit actual secrets or post them in chat.

| Variable | Visibility | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_CONTACT_DELIVERY` | Public, build-time | `enabled` activates actual form submission; other values preserve draft/preview mode |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Public, build-time | Turnstile site key |
| `NEXT_PUBLIC_SITE_ORIGIN` | Public, build-time | Exact canonical origin for that brand, with no path/query |
| `RESEND_API_KEY` | Server only | Sending key for the verified domain |
| `TURNSTILE_SECRET_KEY` | Server only | Turnstile verification secret |
| `CONTACT_FROM` | Server only | Single sender email address, without a display name |
| `CONTACT_TO` | Server only | Single destination inbox, without a display name |
| `CONTACT_ALLOW_PREVIEW` | Server only | Keep `false`; explicitly set `true` only for a controlled preview test |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public, optional | Existing email draft/direct-contact address when delivery is disabled |

Use the same sender and inbox for all seven projects initially. The route fixes its own brand and `contact_<brand>` challenge action. It rejects browser-supplied recipient/brand fields and does not send copies or acknowledgements to visitor-provided addresses. Each production origin must match its Turnstile hostname and project setting.

Public mode and site-key values are embedded at build time. Rebuild after changing them. Do not copy production keys into browser fixtures. Keep delivery disabled on uncontrolled preview environments.

## Before enabling public forms

- Run `pnpm check`: contact behavior tests, shared/app type checks and seven production builds.
- Confirm the sender domain is verified, all Turnstile hostnames are listed, and the destination inbox receives messages.
- In a controlled environment, send an explicitly authorized test enquiry from each brand and check both inbox and spam folder. Confirm the subject identifies the source brand and Reply-To reaches the test sender. Provider acceptance alone is not proof of receipt.
- Check the pending, accepted, validation, verification, timeout and provider-error states on the deployed forms. Failed submissions must retain the visitor’s text; retries must not create duplicate notifications.
- Confirm secrets and destination routing are absent from public bundles, response bodies and application logs.
- Set hosting request/abuse limits for `/api/contact` and provider usage alerts. Turnstile and input bounds reduce automated abuse; they are not a guarantee against spam or quota exhaustion. The app deliberately does not pretend an in-memory counter is a distributed rate limit.
- Confirm the visitor-facing privacy information, mailbox retention and operator contact details match the actual launch setup. The current short form notice explains its purpose and providers; it is not a complete organization privacy policy.

## Verification and limits

`pnpm test:contact` uses Node.js 24’s built-in test runner, TypeScript stripping and mocked provider responses. It exercises validation, fixed routing, origin checks, verification hostname/action matching, request size limits, retry keys and failure semantics without sending mail.

Local verification on 11 December 2026 passed 49 server tests, seven production builds, type checks, documentation-link and whitespace checks, and a public-bundle scan for server configuration markers. All seven built endpoints returned `503 unavailable` without credentials.

An isolated delivery-enabled build used a fake public site key, a browser verification stub and simulated `/api/contact` responses. Thirteen UI scenarios covered all seven brand forms, NL/EN/TR copy, 320/390px and desktop layouts, duplicate pending submissions, provider/network failures, unavailable/busy responses, unchanged-enquiry retries and expired-verification recovery. Final checks reported no horizontal overflow or automated axe violations. These simulations do not verify external providers, physical touch devices or native screen readers.

Real local integration checks on 11 December 2026 established the following:

- All seven brand forms passed real Turnstile verification and returned `202 accepted` after Resend accepted the notification. Construct was tested in Dutch; the other brands were tested in English. A managed challenge on Agent was completed by the user.
- All seven original notifications were found in the target Gmail account, and Resend reported them as delivered. Core and Construct initially reached the inbox; the other five reached spam.
- The Cookie original showed SPF and DKIM passing but no published DMARC policy. With the user's approval, the sender-subdomain DMARC policy above was added and verified in public DNS. Subsequent Cookie and Spoon originals showed SPF, DKIM and DMARC all passing.
- Gmail initially grouped six English notifications despite bracketed brand prefixes. Subjects now use a plain brand name and a stable short enquiry reference; the full reference is in the body. A regression test verifies distinct subjects for separate enquiries and a stable reference for retries. Fresh Gmail messages were observed as separate conversations.
- After these corrections, fresh Core, Construct, Cookie, Tool, Agent and Reflection messages reached the inbox automatically. Spoon still reached spam. Its authenticated notification was marked as not spam, but a further independent Spoon submission still reached spam. Moving an existing message does not count as a successful automatic placement test.
- With explicit user approval, a Gmail rule was saved for sender `forms@mail.coreinitiative.nl`, one of the seven exact brand recipients, subject phrase `New enquiry`, and content marker `Reference`. Its only action is to never classify matching messages as spam. It does not archive, delete, mark as read or forward messages, and was not applied retroactively to old conversations. Gmail confirmed creation of the rule. A separate new Spoon form submission after the save reached the inbox automatically; all seven brands now have verified inbox receipt in this local setup.

The preceding observations describe the local integration stage. Subsequent production verification is recorded separately in [production launch verification](production-launch.md). Authentication passing and provider delivery do not guarantee inbox placement. Spoon's final placement result depends on the approved rule in the destination mailbox; it is not evidence that unaided spam classification was resolved for other recipients. The initial test messages used the brand recipient as Reply-To; forwarding headers assigned a spam-score penalty to that artificial equality. Later tests used a different owned address where applicable. These observations do not identify the sole cause of Gmail's classifications.

The application stores no enquiry database. Resend and the destination mailbox process the notification; manage access and retention in those services. A lost provider response may leave the client unsure whether sending succeeded; retries use the same enquiry key with a fresh verification token. Actual bounces, delivery webhooks, retries and a staff dashboard are later work.

## After launch

Verify canonical URLs, reciprocal language alternates, production indexing, sitemap/robots and real domain links. Submit the production properties/sitemaps to Search Console. Establish a baseline for impressions, relevant visits and enquiries; add real service examples and useful answer-focused content before expanding automation. Cross-linking the family is navigation, not a ranking guarantee.
