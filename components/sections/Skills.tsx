import { skills, type SkillCategory } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SkillCard } from "./SkillCard";

const categories: SkillCategory[] = ["Frontend", "Backend", "AI / ML", "Tools & Cloud"];

export function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <SectionHeading
        eyebrow="Technical Authority"
        title="Skills that ship production systems"
        description="Hover — or tab to — any card to see proficiency. Grouped by the layer of the stack it belongs to."
      />

      <div className="mx-auto mt-16 max-w-6xl space-y-14 px-6 lg:px-8">
        {categories.map((category, i) => {
          const items = skills.filter((s) => s.category === category);
          if (items.length === 0) return null;
          return (
            <RevealOnScroll key={category} delay={i * 0.05}>
              <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-foreground-subtle">
                {category}
              </h3>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {items.map((skill) => (
                  <SkillCard key={skill.name} skill={skill} />
                ))}
              </div>
            </RevealOnScroll>
          );
        })}
      </div>
    </section>
  );
}
