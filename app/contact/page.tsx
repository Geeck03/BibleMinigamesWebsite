import { SiteShell } from "../site-shell";

const DISCORD_URL = "https://discord.gg/banaTv9NY";

export default function ContactPage() {
  return (
    <SiteShell active="contact" title="Contact">
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <p className="font-serif text-3xl font-bold leading-relaxed text-[#e8dbc3] sm:text-5xl">
          Wanna try our projects as they are being developed and give us
          feedback? You&apos;re in the right place!
        </p>
        <a
          href={DISCORD_URL}
          target="_blank"
          rel="noreferrer"
          className="mt-12 rounded-lg bg-[#5865f2] px-8 py-4 text-xl font-bold text-white shadow-lg shadow-black/30 transition hover:-translate-y-0.5 hover:bg-[#6571ff] focus:outline-none focus:ring-2 focus:ring-[#e8dbc3] focus:ring-offset-2 focus:ring-offset-[#271212]"
        >
          Join us on Discord
        </a>
      </div>
    </SiteShell>
  );
}
