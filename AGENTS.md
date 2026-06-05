# Build notes for AI assistants

This is a Bible Innovation Lab summer-program product, created from the
`bil-app-template` repo. The interesting code lives in the
`@bil/launchpad` npm package; this app is a thin Next.js 16 scaffold
that wires it up.

## How this template relates to the package

- Your app imports from `@bil/launchpad/...` (proxy, bible, analytics,
  routes, config).
- `app/api/analytics/route.ts` re-exports `POST` from
  `@bil/launchpad/routes/analytics`. This is the only pre-made route in
  the package — everything else (Bible HTTP endpoint, OG card, health
  check) is the app's responsibility now.
- `next.config.ts` wraps the user's config with `withLaunchpad`, which
  sets `transpilePackages: ["@bil/launchpad"]`, adds BIL security
  headers, and asserts required env vars at build time in production.
- `proxy.ts` imports `proxy` from `@bil/launchpad/proxy` and re-exports
  it as default, plus a literal `config` matcher.

If a behavior you need lives in `@bil/launchpad`, prefer importing it
over reimplementing. If something is missing, open an issue against
the launchpad repo.

### Scope reminder

The package does three things: quick spinup, Bible text access, and
auto-tracked analytics. Share cards, OG images, auth, push, and any
custom API routes live in **this app**, not in `@bil/launchpad`. See
the package's `docs/ROADMAP.md` for the re-add criteria if a pattern
seems platform-worthy.

## File-by-file map

- `app/layout.tsx` — root layout. Plain Tailwind shell with 
  `<PageViewTracker />` mounted once for auto page-view analytics.
- `app/page.tsx` — home page placeholder showing today's verse. Replace
  with the product UI.
- `app/api/analytics/route.ts` — analytics ingestion. Re-exports `POST`
  from `@bil/launchpad/routes/analytics`. The only pre-made route the
  package ships.
- `proxy.ts` — Next 16 proxy. Imports `proxy` from
  `@bil/launchpad/proxy`, default-exports it, declares `config` matcher
  literally.
- `next.config.ts` — `withLaunchpad({})`.
- `scripts/setup.sh` — runs once. GitHub device flow → calls
  bil-provisioning to import the repo into Vercel, attach the subdomain,
  set env vars.
- `docs/GUIDE.md` — recipes, troubleshooting, and analytics reference,
  all in one file.

## Canonical patterns

**Add a new page:**
```tsx
// app/<route>/page.tsx
export default function Page() {
  return <main>...</main>;
}
```

**Look up a verse:**
```tsx
import { getVerse } from "@bil/launchpad/bible";
const v = await getVerse("John 3:16");
// v = { id, reference, content }
```

**Track an event:**
```tsx
"use client";
import { track } from "@bil/launchpad/analytics/client";
track("event_name", { some_prop: "value" });
```

**Style:** Tailwind 4 via `@tailwindcss/postcss`. Utility classes; keep
the palette neutral by default.

## What NOT to do

- Don't recreate `middleware.ts`. The file is `proxy.ts` in Next 16.
- Don't try to re-export `runtime` or `config` through a package. Next 16
  rejects it. Always declare them literally in the route file.
- Don't add a client-side PostHog SDK. The server-side beacon at
  `/api/analytics` is the whole point.
- Don't bundle Bible JSON. Use `@bil/launchpad/bible` — YouVersion
  Platform API is the source.
- Don't edit `node_modules/@bil/launchpad/` directly. To change package
  behavior, send a PR to the launchpad repo and `bun update`.
- Don't commit secrets. `.env.local` is gitignored.

## Bumping the launchpad

```bash
bun update @bil/launchpad
git commit -am "chore: bump @bil/launchpad"
git push
```

Vercel auto-deploys.

## When you're stuck

1. `docs/GUIDE.md` — recipes, troubleshooting, analytics reference.
2. Read the package source: `node_modules/@bil/launchpad/src/...`
3. Look at [`bible-trivia`](https://github.com/Bible-Innovation-Lab/bible-trivia)
   for a real product built on this template.
