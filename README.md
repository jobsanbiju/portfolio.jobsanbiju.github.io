# Trades — Job San Biju

Independent Next.js site for https://trades.jobsanbiju.com.
Production branch: `codex/trades-independent`. Use a separate Vercel project named `jobsanbiju-trades`; set its Production Branch to this branch before deploying. Do not attach the apex or www domains to this project.

## Development

Use Node.js 24 and pnpm. Run `pnpm install --frozen-lockfile`, `pnpm dev`, `pnpm lint`, and `pnpm build`.

## Scope

The root serves the approved Trades page and `/privacy` provides the concise, About-styled notice. Portfolio and other niche routes are absent. Canonical, Open Graph, Twitter, robots and sitemap URLs use the Trades subdomain. The footer explicitly links to https://jobsanbiju.com. The calendar uses `jobsanbiju/trades-book` unchanged and loads only after the disclosed booking action. Personal Instagram is excluded. Search crawling is allowed; GPTBot training crawling is blocked.

The December 1 update carries the approved privacy notice and booking disclosure into this independent deployment. Hero and business-introduction delivery videos are compressed; originals remain in the main checkout's ignored `source-originals/` directory. No first-party tracking or cookies are added. Preview deployments use noindex metadata and headers.

## Deployment and DNS

The live subdomain is served by Vercel. Retain the separate Trades project, the Next.js preset, repository root and `codex/trades-independent` Production Branch. The project must own only the Trades subdomain and its generated Vercel hostname; keep the apex and www outside this project. Confirm the live project mapping before releasing a branch update.

Cloudflare is authoritative (`athena.ns.cloudflare.com`, `viddy.ns.cloudflare.com`). Add a CNAME named `trades` with the exact Vercel target, TTL Auto, initially DNS only. Any ownership verification record must also come from Vercel. Do not change nameservers, apex/www, MX, SPF, DKIM or DMARC records. No DNS changes have been made yet.

After deploying, verify HTTPS, root content, all four films, service choices, calendar, canonical/social tags and sitemap. Check `/about`, `/work`, `/contact`, `/design-study` and `/production/trades` return 404. Keep the existing GitHub Pages apex site until all niche sites are deployed.

