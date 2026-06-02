import { SiteShell } from "../site-shell";

const teamMembers = [
  { name: "Scott Bouma", role: "Lead Engineer" },
  { name: "Keenan Clegg", role: "Software Engineer" },
  { name: "Cody Tibbetts", role: "Software Engineer" },
  { name: "Aramaea Sewell", role: "Software Engineer" },
  { name: "Jake Scott", role: "Software Engineer" },
  { name: "Felicity Zhang", role: "Software Engineer" },
];

export default function TeamPage() {
  return (
    <SiteShell active="team" title="Team" className="min-h-[950px]">
      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {teamMembers.map((member) => (
          <article
            key={member.name}
            className="flex min-h-60 flex-col justify-end rounded-sm border border-[#14ba40]/35 bg-[#8b4b18]/45 p-7 shadow-lg shadow-black/20"
          >
            <div className="mb-8 size-20 rounded-full border border-[#e8dbc3]/30 bg-[#271212]/35" />
            <h2 className="text-3xl font-bold leading-tight text-[#fff3d8]">
              {member.name}
            </h2>
            <p className="mt-3 text-xl text-[#e8dbc3]/90">{member.role}</p>
          </article>
        ))}
      </div>
    </SiteShell>
  );
}
