import { SiteShell } from "./site-shell";

export default function Home() {
  return (
    <SiteShell active="mission" title="Mission">
      <p className="mx-auto max-w-5xl text-center font-serif text-2xl font-bold leading-relaxed text-[#e8dbc3] sm:text-3xl">
        We are a group of Christian developers creating apps to help people grow
        closer to God&apos;s word so that they may experience the peace and the
        hope that we have found in Christ! We are actively looking for feedback
        and ideas. This is a place for those who are Christians or curious to
        join us on our journey as we try to create apps to make a difference!
      </p>
    </SiteShell>
  );
}
