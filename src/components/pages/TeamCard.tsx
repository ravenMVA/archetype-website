import type { TeamMember } from "@/lib/types";

export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <div className="bg-warm-white border border-beige rounded-3xl p-10 hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-start gap-6 mb-6">
        <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${member.colorClass} flex items-center justify-center text-white text-2xl font-bold flex-shrink-0`}>
          {member.initials}
        </div>
        <div>
          <h3 className="font-bold text-brown text-2xl mb-1">{member.name}</h3>
          <p className="text-sm font-semibold uppercase tracking-wider text-terracotta">{member.role}</p>
        </div>
      </div>
      <p className="text-brown-mid leading-relaxed mb-6">{member.bio}</p>
      <div className="flex gap-8 pt-6 border-t border-beige">
        {member.stats.map((s) => (
          <div key={s.label}>
            <div className="text-2xl font-black text-terracotta leading-none mb-1">{s.value}</div>
            <div className="text-xs text-brown-light uppercase tracking-wide">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
