# Guide

Recipes, analytics reference, and named errors — all in one place.
Three sections: [Recipes](#recipes), [Analytics](#analytics),
[Troubleshooting](#troubleshooting).

---

## Recipes

Copy-paste patterns for the questions you'll hit while building.

### Add a new page

Create `app/<route>/page.tsx`:

```tsx
// app/about/page.tsx
export default function About() {
  return <main className="p-8">About this product.</main>;
}
```

Available at `/<route>`. Server component by default; add `"use client"`
at the top for interactivity.

### Show today's verse

```tsx
// app/page.tsx (server component)
import { getDailyVerse } from "@bil/launchpad/bible";

export default async function Home() {
  const passage = await getDailyVerse(new Date());
  return (
    <main className="p-8">
      <p>{passage.content}</p>
      <p>— {passage.reference}</p>
    </main>
  );
}
```

`passage` has the shape `{ id, reference, content }`.

### Look up a specific verse or range

```tsx
import { getVerse, getRange } from "@bil/launchpad/bible";

const v = await getVerse("John 3:16");
// → { id: "JHN.3.16", reference: "John 3:16", content: "For God so loved..." }

const r = await getRange("Romans 8:38-39");
// → single Passage with the full range as one content blob
```

Bad refs throw `BibleRefError`; upstream API failures throw
`YouVersionError`. Backed by YouVersion Platform (NIV 2011).

### Track a custom analytics event

```tsx
"use client";
import { track } from "@bil/launchpad/analytics/client";

export default function StartButton() {
  return <button onClick={() => track("game_started")}>Start</button>;
}
```

Events are snake_case verbs (`game_started`, `puzzle_complete`,
`share_clicked`). Props are flat key/value.

Page views are auto-tracked by `<PageViewTracker />` in `app/layout.tsx`
— you only need `track()` for custom events on top of that.

### Add a daily-content slot

Hash today's date to a deterministic index into a fixed list of refs.
Same day → same content globally.

```tsx
// lib/daily-proverb.ts
import { getVerse } from "@bil/launchpad/bible";

const PROVERB_REFS = [
  "Proverbs 1:7",
  "Proverbs 3:5",
  "Proverbs 4:23",
  // ... your curated list
];

export async function getDailyProverb(date: Date) {
  const ord = Math.floor(date.getTime() / 86400000);
  return getVerse(PROVERB_REFS[ord % PROVERB_REFS.length]);
}
```

Curate the list; don't try to pull "all proverbs" — YouVersion Platform
doesn't return whole books.

### Share a result (native share + clipboard fallback)

```tsx
"use client";

async function share(text: string) {
  if (navigator.share) {
    try {
      await navigator.share({ text });
      return;
    } catch {
      // user cancelled or share sheet failed — fall through
    }
  }
  await navigator.clipboard?.writeText(text);
}
```

Apps own their share UI — the platform doesn't ship a one-size share
helper. Spoiler safety is on you: describe the result, don't include
the answer.

### Auth (sign-in) and web push

Not in the launchpad today. Both are queued in
`@bil/launchpad/docs/ROADMAP.md` with re-add criteria. If your product
needs auth or push, build it in this app — the roadmap doc lists the
known hidden complexity (Apple Developer fees, Safari ITP, iOS push
gating) you'll want to design around.

### Add Vercel KV (state, leaderboards, saved progress)

1. In the Vercel dashboard, your project → Storage → Connect → KV.
2. Vercel injects `KV_REST_API_URL` and `KV_REST_API_TOKEN` env vars.
3. Install: `bun add @vercel/kv`.
4. Use:
   ```ts
   import { kv } from "@vercel/kv";
   await kv.set(`streak:${userId}`, currentStreak);
   ```

### Add an OG card for social previews

The launchpad doesn't ship an OG card — design your own:

```bash
bun add @vercel/og
```

```tsx
// app/api/og/route.tsx
import { ImageResponse } from "@vercel/og";

export const runtime = "edge";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const score = url.searchParams.get("score") ?? "?";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex" }}>
        {/* your design */}
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
```

Reference it from your page metadata:

```tsx
// app/page.tsx
export const metadata = {
  openGraph: {
    images: ["https://<app-id>.bibleinnovationlab.org/api/og?score=3/5"],
  },
};
```

### Bump the launchpad

```bash
bun update @bil/launchpad
git add bun.lock package.json
git commit -m "chore: bump @bil/launchpad"
git push
```

Vercel auto-deploys.

---

## Analytics

This template ships with server-side analytics via `@bil/launchpad`. The
client beacon is ~1KB; there is no client-side PostHog SDK. Why:

- Faster first paint (no 50KB SDK bundle).
- Ad-blocker proof (first-party endpoint, not a third-party script).
- Privacy-friendlier (anonymous httpOnly cookie, no fingerprinting).
- Simpler debug surface for students.

### How it works

1. **First page load.** `proxy.ts` runs at the edge (the actual logic
   lives in `@bil/launchpad/proxy`):
   - Filters known bots.
   - Mints an httpOnly anon-id cookie (`_lp_aid` = random UUID, 2-year TTL).
   - Sets a one-shot `_lp_fv=1` signal cookie.

2. **Client beacon.** `<PageViewTracker />` mounted in `app/layout.tsx`
   auto-fires `$pageview` on every route change. Custom events go
   through `track()`:
   ```ts
   import { track } from "@bil/launchpad/analytics/client";
   track("puzzle_complete", { attempts_used: 3, won: true });
   ```
   Both POST to `/api/analytics`.

3. **Server route handler** at `app/api/analytics/route.ts` (one-line
   re-export from `@bil/launchpad/routes/analytics`):
   - Reads `_lp_aid` cookie.
   - If `_lp_fv=1` is present (first visit), emits `first_visit` event to
     PostHog *before* the inbound event. Then deletes `_lp_fv`.
   - Forwards the raw client `User-Agent` as `$useragent` and the client
     IP (from `x-forwarded-for`) as `$ip`. PostHog auto-derives
     `$browser`, `$browser_version`, and the `$geoip_*` family server-side.
   - POSTs directly to PostHog's `/capture/` HTTP endpoint — no SDK.
   - Returns 204. Analytics failures never break the user-facing app.

### Required events (you get these for free)

| event | when | properties |
|---|---|---|
| `first_visit` | server-emitted on cookie mint | `app_id`, `$useragent`, `$ip` (→ `$browser`, `$os`, `$geoip_*` after PostHog enrichment) |
| `$pageview` | client-side, on every route change | `path`, `app_id`, `$useragent`, `$ip` (→ enriched) |

### Adding your own events

Snake-case, verb-shaped, flat props:

```tsx
"use client";
import { track } from "@bil/launchpad/analytics/client";

<button onClick={() => track("share_clicked", { result: "shared" })}>
  Share
</button>
```

Recommended naming:
- `<noun>_<verb>` (e.g. `puzzle_complete`, `guess_submitted`)
- Past tense for actions that happened (`shared`, `loaded`, `failed`)
- Don't repeat the app name — it's already on the event as `app_id`.

### Day-2 retention query

In PostHog, build a Retention insight:
- Cohortizing event: `first_visit`
- Returning event: `$pageview`
- Filter by `properties.app_id = <your-app-id>` to slice per product.

The program team's aggregated dashboard shows D2 retention across all
products with `app_id` as a breakdown dimension.

### Known limitations

- **Cookie clearing under-counts D2.** Safari ITP wipes first-party
  cookies after 7 days of inactivity; users who clear cookies between
  day 1 and day 2 appear as new users. Expect 10-30% undercount on
  consumer mobile traffic. Not fixable without auth — see launchpad's
  `docs/ROADMAP.md`.
- **`first_visit` requires a beacon firing.** If a user lands and
  navigates away before any event fires, `first_visit` never emits. The
  auto `$pageview` from `<PageViewTracker />` covers the common case.
- **No rate limit at the edge in v0.** For small-traffic products this
  isn't an issue; if your product blows up, ping the BIL platform team.

### Local dev vs production

Local dev never sends to PostHog — by design. Events log to the terminal:
```
[bil-analytics] (dev) puzzle_complete { app_id: "bible-trivia", ... }
```
Developer test events would pollute the central dashboard.

Production deploys (`NODE_ENV=production` on Vercel) POST to PostHog
using the `POSTHOG_KEY` that bil-provisioning injects when you ran
`setup.sh`. Nothing to configure locally — the gate is automatic.

To test the full PostHog wire path: deploy a preview build via
`git push` and trigger the event from the preview URL.

### Reset the local anon-id cookie (test first-visit flow)

In Chrome devtools → Application → Cookies → delete `_lp_aid` and
`_lp_fv`. Reload the page. Proxy will mint a fresh cookie + signal
`first_visit` on the next beacon.

---

## Troubleshooting

Named errors and how to fix them.

### `bun: command not found`

You need bun installed:
```bash
curl -fsSL https://bun.sh/install | bash
```
Restart your shell. Verify with `bun --version`.

### `Cannot find module '@bil/launchpad/...'`

The package isn't installed. Run:
```bash
bun install
```
If it's still missing, check that `package.json` lists
`"@bil/launchpad": "github:Bible-Innovation-Lab/launchpad#main"` and that
you have access to the BIL org on GitHub (the package is a private git
dep).

### Why don't I see my local dev events in PostHog?

By design — local dev logs to the terminal instead. See the [Local dev
vs production](#local-dev-vs-production) section above.

If a production deploy isn't appearing either:
- Check the Vercel function logs for `POSTHOG_KEY missing in production` —
  bil-provisioning should have injected it.
- PostHog Live Events tab: paste your project's live URL.
- Wait ~30 seconds; PostHog ingestion isn't instant.

### `BibleRefError: Invalid Bible reference`

The reference didn't parse. Common causes:
- Typo in book name (e.g. `"Jhn 3:16"`).
- Bad format: must be `"<Book> <chapter>:<verse>"` (optionally
  `-<verse>`). Whole-chapter and whole-book queries are not supported.

Catch it explicitly:
```ts
import { getVerse, BibleRefError } from "@bil/launchpad/bible";
try {
  const v = await getVerse(userInput);
} catch (err) {
  if (err instanceof BibleRefError) {
    console.warn(err.message);
  }
}
```

### `YouVersionError`

The YouVersion Platform API returned an error. Causes:
- `404 — passage not found`: the ref parsed but the verse doesn't exist
  (e.g. `"John 99:99"`).
- `401`: `YOUVERSION_API_KEY` is missing or wrong. bil-provisioning
  injects it; if you're hitting this in production, file a bug.

### `PROVISIONING_403` from setup.sh

The provisioning service rejected your call. Causes:
- Not a member of the `Bible-Innovation-Lab` GitHub org. Ask the program
  admin to add you.
- You authorized the wrong GitHub account in the device-flow browser
  step. Re-run `./scripts/setup.sh` and authorize with your BIL-org
  account.
- Your repo isn't owned by the BIL org. Re-create from the template
  under the org.

### `APPID_TAKEN`

Another product already claimed that app-id. Pick a different one:
- Subdomain-safe: `^[a-z][a-z0-9-]{2,30}$` (lowercase letters, numbers,
  dashes; starts with letter; 3-31 chars).
- Avoid reserved names like `www`, `api`, `admin`, `bil`, `staging`,
  `dev`, `test`. `setup.sh` rejects these before the round-trip.

### `DNS_PENDING` after first deploy

The wildcard cert at Vercel can take 5-60 minutes on first attach. Check
the Vercel dashboard for your project → Domains. Look for "Pending DNS"
or "Provisioning certificate." If it's been longer than an hour, ping
the BIL platform team.

### `BUILD_FAILED_TS` — typecheck fails on push

To run locally before pushing:
```bash
bunx tsc --noEmit
```
Common fixes:
- Missing return type → add it.
- `any` from an external lib → `unknown` + narrow with a type guard.

### Vercel auto-deploy didn't trigger

After `git push`, Vercel should pick up the change in ~30 seconds. If
nothing happens:
- Check Vercel project → Deployments tab.
- Confirm the GitHub integration is connected (project Settings → Git).
- Check Vercel's status page: status.vercel.com.

### Next.js complains about `proxy.ts` or `runtime`/`config`

Next 16 has a few constraints:
- The file is `proxy.ts` (not `middleware.ts`) and must live at the
  project root.
- `runtime = "edge"` and `config = {...}` must be **literal** exports in
  the route file — they can't be re-exported through a package. If you
  add a custom OG card (`app/api/og/route.tsx`), declare
  `export const runtime = "edge"` directly in that file.
