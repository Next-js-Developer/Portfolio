"use client";

import type { Skill } from "@/lib/data";

/**
 * A single skill rendered as a 3D flip card: front shows the name, back
 * reveals a proficiency bar. Pure CSS 3D transform, flips on hover/focus.
 */
export function SkillCard({ skill }: { skill: Skill }) {
  return (
    <div
      tabIndex={0}
      className="group h-28 [perspective:800px] focus:outline-none"
    >
      <div className="relative h-full w-full rounded-2xl transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus:[transform:rotateY(180deg)]">
        {/* Front */}
        <div className="glass absolute inset-0 flex items-center justify-center rounded-2xl p-4 [backface-visibility:hidden]">
          <span className="text-center text-sm font-medium text-foreground">{skill.name}</span>
        </div>

        {/* Back */}
        <div
          className="glass absolute inset-0 flex flex-col justify-center gap-2 rounded-2xl p-4 [backface-visibility:hidden]"
          style={{ transform: "rotateY(180deg)" }}
        >
          <div className="flex items-center justify-between text-xs text-foreground-muted">
            <span>Proficiency</span>
            <span className="text-mint-bright">{skill.proficiency}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-hover">
            <div
              className="h-full rounded-full"
              style={{ width: `${skill.proficiency}%`, background: "var(--accent-gradient)" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
