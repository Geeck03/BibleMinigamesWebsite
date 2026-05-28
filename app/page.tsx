import { getDailyVerse } from "@bil/launchpad/bible";

// Render per-request so the verse rotates daily without a rebuild.
export const dynamic = "force-dynamic";

export default async function Home() {
  const passage = await getDailyVerse(new Date());

  return (
    <main className="mx-auto max-w-xl px-6 py-16">
      <h1 className="text-2xl font-semibold">Hello from BIL Launchpad</h1>
      <p className="mt-2 text-zinc-500">
        This is the starting page. Edit{" "}
        <code className="rounded bg-zinc-100 px-1 py-0.5 text-sm">
          app/page.tsx
        </code>{" "}
        to build your product.
      </p>

      <section className="mt-12">
        <p className="text-sm uppercase tracking-wide text-zinc-500">
          Today&apos;s verse
        </p>
        <blockquote className="mt-3 text-lg leading-relaxed text-zinc-900">
          {passage.content}
        </blockquote>
        <p className="mt-3 text-sm text-zinc-500">— {passage.reference}</p>
      </section>
    </main>
  );
}
