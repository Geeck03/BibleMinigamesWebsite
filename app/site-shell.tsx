import Link from "next/link";
import type { ReactNode } from "react";
import backgroundTexture from "../assets/felipe-santana-xJkTCbtuqAY-unsplash.jpg";
import pageBackground from "../assets/wilhelm-gunkel-hwtvJzHsR6E-unsplash.jpg";

const DISCORD_URL = "https://discord.gg/banaTv9NY";

const navItems = [
  { href: "/", label: "Mission", key: "mission" },
  { href: "/projects", label: "Projects", key: "projects" },
  { href: "/team", label: "Team", key: "team" },
  { href: "/contact", label: "Contact", key: "contact" },
] as const;

type NavKey = (typeof navItems)[number]["key"];

type SiteShellProps = {
  active: NavKey;
  title: string;
  children: ReactNode;
  className?: string;
};

export function SiteShell({
  active,
  title,
  children,
  className = "",
}: SiteShellProps) {
  return (
    <main
      className="flex min-h-screen flex-col px-4 text-[#e8dbc3] sm:px-6 lg:px-10"
      style={{
        backgroundImage: `linear-gradient(rgba(20, 8, 8, 0.55), rgba(20, 8, 8, 0.55)), url(${pageBackground.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <section
        className={`mx-auto flex w-full flex-1 flex-col overflow-hidden border border-black/20 bg-[#7b3d13] shadow-2xl shadow-black/40 ${className}`}
      >
        <div
          className="site-panel flex flex-1 flex-col"
          style={{
            backgroundImage: `linear-gradient(rgba(39, 18, 18, 0.08), rgba(39, 18, 18, 0.18)), url(${backgroundTexture.src})`,
          }}
        >
          <header className="flex flex-col gap-6 px-5 py-7 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
            <Link
              href="/"
              className="font-brand text-3xl tracking-tight text-[#deccab] drop-shadow-[0_4px_4px_rgba(0,0,0,0.35)] sm:text-4xl"
            >
              Scripture Software
            </Link>

            <div className="flex flex-wrap items-center gap-5 sm:gap-7">
              <nav aria-label="Primary navigation">
                <ul className="flex flex-wrap items-center gap-4 text-lg font-semibold text-[#dac69f] sm:gap-7 sm:text-2xl">
                  {navItems.map((item) => (
                    <li key={item.key}>
                      <Link
                        href={item.href}
                        aria-current={active === item.key ? "page" : undefined}
                        className="transition hover:text-[#fff3d8] aria-[current=page]:text-[#fff3d8]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Join the Bible Innovation Lab Discord"
                className="grid size-11 shrink-0 place-items-center rounded-md bg-[#5865f2] text-white shadow-md shadow-black/30 transition hover:-translate-y-0.5 hover:bg-[#6571ff] focus:outline-none focus:ring-2 focus:ring-[#e8dbc3] focus:ring-offset-2 focus:ring-offset-[#271212] sm:size-12"
              >
                <DiscordIcon />
              </a>
            </div>
          </header>

          <section className="border-y border-black/25 px-5 py-8 text-center sm:px-8 lg:px-10">
            <h1 className="font-display text-5xl leading-none text-transparent sm:text-7xl lg:text-8xl">
              {title}
            </h1>
          </section>

          <section className="flex-1 px-5 py-10 sm:px-8 lg:px-10">
            {children}
          </section>
        </div>
      </section>
    </main>
  );
}

function DiscordIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-7 sm:size-8"
      fill="currentColor"
    >
      <path d="M19.54 5.23a15.45 15.45 0 0 0-3.86-1.2.11.11 0 0 0-.12.06c-.16.29-.35.67-.48.97a14.3 14.3 0 0 0-4.26 0c-.13-.31-.33-.68-.49-.97a.12.12 0 0 0-.12-.06 15.4 15.4 0 0 0-3.86 1.2.1.1 0 0 0-.05.04C3.85 8.94 3.18 12.52 3.5 16.05c0 .02.02.05.04.07a15.53 15.53 0 0 0 4.73 2.39.12.12 0 0 0 .13-.04c.36-.49.68-1.01.96-1.56a.12.12 0 0 0-.06-.16 10.16 10.16 0 0 1-1.48-.7.12.12 0 0 1-.01-.2c.1-.07.2-.15.29-.23a.11.11 0 0 1 .12-.01c3.1 1.42 6.46 1.42 9.53 0a.11.11 0 0 1 .12.01l.3.23a.12.12 0 0 1-.02.2c-.47.27-.96.5-1.48.7a.12.12 0 0 0-.06.16c.28.55.6 1.07.96 1.56.03.04.08.06.13.04a15.49 15.49 0 0 0 4.73-2.39.12.12 0 0 0 .04-.07c.38-4.08-.64-7.63-2.88-10.78a.1.1 0 0 0-.05-.04ZM9.64 13.9c-.93 0-1.7-.86-1.7-1.91s.75-1.91 1.7-1.91c.95 0 1.72.86 1.7 1.91 0 1.05-.75 1.91-1.7 1.91Zm4.74 0c-.93 0-1.7-.86-1.7-1.91s.75-1.91 1.7-1.91c.95 0 1.72.86 1.7 1.91 0 1.05-.75 1.91-1.7 1.91Z" />
    </svg>
  );
}
