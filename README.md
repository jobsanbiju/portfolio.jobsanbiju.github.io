# Trades — Job San Biju

Independent Next.js site for https://trades.jobsanbiju.com.
Production branch: `codex/trades-independent`. Use a separate Vercel project named `jobsanbiju-trades`; set its Production Branch to this branch before deploying. Do not attach the apex or www domains to this project.

## Development

Use Node.js 24 and pnpm. Run `pnpm install --frozen-lockfile`, `pnpm dev`, `pnpm lint`, and `pnpm build`.

## Scope

The root serves the approved Trades page. Portfolio and other niche routes are absent. Canonical, Open Graph, Twitter, robots and sitemap URLs use the Trades subdomain. The footer explicitly links to https://jobsanbiju.com. The calendar uses `jobsanbiju/trades-book` unchanged.

## Deployment and DNS

The intended host is Vercel; account setup and deployment remain pending. Create a separate project from this branch, use the Next.js preset and repository root, and set this branch as Production Branch. Add only `trades.jobsanbiju.com` in Domains. Copy the project-specific CNAME value displayed by Vercel.

Cloudflare is authoritative (`athena.ns.cloudflare.com`, `viddy.ns.cloudflare.com`). Add a CNAME named `trades` with the exact Vercel target, TTL Auto, initially DNS only. Any ownership verification record must also come from Vercel. Do not change nameservers, apex/www, MX, SPF, DKIM or DMARC records. No DNS changes have been made yet.

After deploying, verify HTTPS, root content, all four films, service choices, calendar, canonical/social tags and sitemap. Check `/about`, `/work`, `/contact`, `/design-study` and `/production/trades` return 404. Keep the existing GitHub Pages apex site until all niche sites are deployed.

