# BIL app template

Thin Next.js 16 scaffold for Bible Innovation Lab summer-program
products. Every student starts here. The interesting code (proxy,
analytics, Bible wrapper) lives in the
[`@bil/launchpad`](https://github.com/Bible-Innovation-Lab/launchpad)
package; this template just wires it up.

Each product ships at its own subdomain:
`<app-id>.bibleinnovationlab.org`.

---

## Quick start

1. Click **"Use this template" → Create a new repository** on this repo.
   Pick an owner (`Bible-Innovation-Lab`) and a name (matches your
   product slug — e.g. `bible-trivia`).
2. Clone your new repo and `cd` into it.
3. Install + provision:
   ```bash
   bun install
   ./scripts/setup.sh
   ```
4. After ~1 minute, your app is live at
   `<app-id>.bibleinnovationlab.org`. Open `app/page.tsx` and start
   building.

> **You need to be a member of the `Bible-Innovation-Lab` GitHub org.**
> Ping the program admin if you aren't.

## What you get out of the box

- **Anonymous server-side analytics** via PostHog. ~1KB client beacon,
  anonymous httpOnly cookie, no fingerprinting. Page views are auto-tracked.
- **YouVersion Bible text** via `getVerse`, `getRange`, `getDailyVerse`.
  NIV 2011.
- **Daily-content scaffolding** — `getDailyVerse(date)` is deterministic
  per UTC day.
- **Anti-bot filter** at the edge so analytics aren't polluted.
- **CI-ready** — typecheck on every push.

## File map

```
app/
├── layout.tsx             root layout (PageViewTracker mounted here)
├── page.tsx               home page — REPLACE THIS with your product
├── globals.css            Tailwind imports
└── api/
    └── analytics/route.ts analytics ingestion (re-export)
proxy.ts                   Next 16 proxy: bot filter + anon cookies
next.config.ts             withLaunchpad(nextConfig) wrapper
scripts/
└── setup.sh               first-time provisioning (run once)
docs/
└── GUIDE.md               recipes + analytics + troubleshooting
```

## Required env vars

`bil-provisioning` injects these into your Vercel project when you run
`./scripts/setup.sh`. You don't set them by hand.

| Env var | Purpose |
|---|---|
| `APP_ID` | your subdomain slug (e.g. `bible-trivia`) |
| `POSTHOG_KEY` | shared BIL PostHog project key |
| `POSTHOG_HOST` | optional; defaults to `https://us.i.posthog.com` |
| `YOUVERSION_API_KEY` | shared YouVersion Platform API key |

For local dev only: copy `.env.example` to `.env.local` and fill in what
you need. Analytics never sends to PostHog from local dev regardless of
keys (see `docs/GUIDE.md`).

## Common tasks

```bash
bun run dev            # local dev server
bun run typecheck      # tsc --noEmit
bun update @bil/launchpad   # pull launchpad updates
```

## Pulling launchpad updates

Bug fixes and new features land in `@bil/launchpad`. To pull them:

```bash
bun update @bil/launchpad
git add bun.lock package.json
git commit -m "chore: bump @bil/launchpad"
git push
```

Vercel auto-deploys.

## Where to go next

- `docs/GUIDE.md` — recipes, analytics reference, named errors.
- [`bible-trivia`](https://github.com/Bible-Innovation-Lab/bible-trivia)
  — first product built on this template; reference implementation.

## License

Internal program. Not open source. Not open source.
