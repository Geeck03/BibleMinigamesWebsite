import { SiteShell } from "./site-shell";
import labrador from "../assets/Laborador.png";

const DISCORD_URL = "https://discord.gg/banaTv9NY";

export default function Home() {
  return (
    <SiteShell active="mission" title="Mission">
      <div className="-mt-10 flex flex-col">
        <p className="mx-auto max-w-5xl text-center font-serif text-2xl font-bold leading-relaxed text-[#e8dbc3] sm:text-3xl">
          We are a group of Christian developers creating apps to help people grow
          closer to God&apos;s word so that they may experience the peace and the
          hope that we have found in Christ! We are actively looking for feedback
          and ideas. This is a place for those who are Christians or curious to
          join us on our journey as we try to create apps to make a difference!
        </p>

        <div className="mt-8 flex flex-col items-center gap-6 rounded-xl border-4 border-[#6b1414] bg-[#e8dbc3] p-6 shadow-lg shadow-black/40 sm:flex-row sm:gap-8 sm:p-8">
          <img
            src={labrador.src}
            alt="Labrador mascot"
            className="size-24 shrink-0 rounded-lg object-cover sm:size-28"
          />
          <p className="flex-1 text-center font-serif text-xl font-bold leading-relaxed text-[#271212] sm:text-left sm:text-2xl">
            Wanna keep updated on our projects, test new apps, or just hang out?
            Keep in the loop, join the discord!
          </p>
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noreferrer"
            className="shrink-0 rounded-lg bg-[#5865f2] px-6 py-3 text-lg font-bold text-white shadow-md shadow-black/30 transition hover:-translate-y-0.5 hover:bg-[#6571ff] focus:outline-none focus:ring-2 focus:ring-[#271212] focus:ring-offset-2 focus:ring-offset-[#e8dbc3]"
          >
            Join the Discord
          </a>
        </div>
      </div>
    </SiteShell>
  );
}
