import { SiteShell } from "../site-shell";
import minigames from "../../assets/minigames.png";

const DEFAULT_BORDER = "#000000";

type Project = {
  name: string;
  image?: string;
  link?: string;
  description?: string;
  borderColor?: string;
};

const projects: Project[] = [
  {
    name: "MiniGames.Bible",
    image: minigames.src,
    link: "https://www.minigames.bible/",
    description: "Minigames that help you engage with God's word",
  },
  { name: "Coming Soon!" },
  { name: "Coming Soon!" },
  { name: "Coming Soon!" },
  { name: "Coming Soon!" },
  { name: "Coming Soon!" },
];

export default function ProjectsPage() {
  return (
    <SiteShell active="projects" title="Projects">
      <div className="flex flex-col gap-8">
        {projects.map((project, index) => (
          <article
            key={`${project.name}-${index}`}
            style={{ borderColor: project.borderColor ?? DEFAULT_BORDER }}
            className="w-full rounded-sm border bg-[#8b4b18]/45 p-7 shadow-lg shadow-black/20"
          >
            <h2 className="text-3xl font-bold text-[#fff3d8]">{project.name}</h2>

            {project.image && (
              <img
                src={project.image}
                alt={project.name}
                className="mt-5 h-auto w-full rounded-md object-contain"
              />
            )}

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block font-semibold text-[#9db8ff] underline transition hover:text-[#c2d2ff]"
              >
                View project
              </a>
            )}

            {project.description && (
              <p className="mt-4 text-lg leading-relaxed text-[#e8dbc3]/90">
                {project.description}
              </p>
            )}
          </article>
        ))}
      </div>
    </SiteShell>
  );
}
