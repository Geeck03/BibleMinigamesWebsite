import { SiteShell } from "../site-shell";
import labrador from "../../assets/Laborador.png";

const DEFAULT_ROLE = "Software Engineer";
const DEFAULT_BORDER = "#000000";

type TeamMember = {
  name: string;
  role?: string;
  image?: string;
  borderColor?: string;
};

const teamMembers: TeamMember[] = [
  { name: "Scott Bouma", role: "Lead Engineer", image: "/images/team/coffee.png"},
  { name: "Keenan Clegg", image: "/images/team/Keenan.png"},
  { name: "Cody Tibbetts", image: "/images/team/cody.png" },
  { name: "Aramaea Sewell", image: "/images/team/ara.png" },
  { name: "Jake Scott", image: "/images/team/Jake.png"},
  { name: "Felicity Zhang", role: "Marketing Manager", image: "/images/team/felicity.png"},
  { name: "Joseph Han", image: "/images/team/Joseph.png", role: "Marketing Manager"},
];

export default function TeamPage() {
  return (
    <SiteShell active="team" title="Team">
      <div className="mb-10 flex flex-col items-start gap-6 rounded-xl border-4 border-[#6b1414] bg-[#e8dbc3] p-6 sm:flex-row sm:p-8">
        <img
          src={labrador.src}
          alt="Labrador mascot"
          className="size-28 shrink-0 self-start rounded-lg object-cover sm:size-32"
        />
        <p className="text-center font-serif text-2xl font-bold leading-relaxed text-[#271212] sm:text-left sm:text-3xl">
          Here is the team! We are the Labradorks
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {teamMembers.map((member) => (
          <article
            key={member.name}
            style={{ borderColor: member.borderColor ?? DEFAULT_BORDER }}
            className="flex min-h-60 flex-col items-center justify-center rounded-sm border bg-[#8b4b18]/45 p-7 text-center shadow-lg shadow-black/20"
          >
            <div className="mb-6 size-32 overflow-hidden rounded-full border border-[#e8dbc3]/30 bg-[#271212]/35 sm:size-36">
              {member.image && (
                <img
                  src={member.image}
                  alt={member.name}
                  className="size-full object-cover"
                />
              )}
            </div>
            <h2 className="text-3xl font-bold leading-tight text-[#fff3d8]">
              {member.name}
            </h2>
            <p className="mt-3 text-xl text-[#e8dbc3]/90">
              {member.role ?? DEFAULT_ROLE}
            </p>
          </article>
        ))}
      </div>
    </SiteShell>
  );
}
