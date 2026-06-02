import { SiteShell } from "../site-shell";

const projects = [
  "Bible Trivia",
  "Verse Match",
  "Scripture Sprint",
  "Prayer Prompts",
  "Daily Challenge",
  "Faith Arcade",
];

export default function ProjectsPage() {
  return (
    <SiteShell active="projects" title="Projects" className="min-h-[900px]">
      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project}
            className="min-h-60 rounded-sm border border-[#14ba40]/40 bg-[#8b4b18]/45 p-7 shadow-lg shadow-black/20"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-[#dac69f]/80">
              Coming soon
            </p>
            <h2 className="mt-5 text-3xl font-bold text-[#fff3d8]">
              {project}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#e8dbc3]/90">
              A placeholder for one of the Bible-focused minigames and
              experiments this team is building.
            </p>
          </article>
        ))}
      </div>
    </SiteShell>
  );
}
