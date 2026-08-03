import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons/BrandIcons";
import type { Project } from "@/lib/data";
import { TiltCard } from "@/components/ui/TiltCard";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <TiltCard className="h-full rounded-3xl">
      <article className="group glass flex h-full flex-col gap-4 rounded-3xl p-6">
        <div className="relative h-40 overflow-hidden rounded-2xl">
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background-elevated/70 via-transparent to-transparent" />
        </div>

        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold text-foreground">{project.title}</h3>
          {project.featured && (
            <span className="shrink-0 rounded-full border border-mint/40 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-mint-bright">
              Featured
            </span>
          )}
        </div>

        <p className="text-sm text-foreground-muted">{project.summary}</p>

        <dl className="space-y-1.5 text-xs text-foreground-subtle">
          <div>
            <dt className="inline font-semibold text-foreground-muted">Problem: </dt>
            <dd className="inline">{project.problem}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-foreground-muted">Solution: </dt>
            <dd className="inline">{project.solution}</dd>
          </div>
        </dl>

        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-surface-hover px-2.5 py-1 text-[11px] font-medium text-foreground-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center gap-4 pt-2 text-sm">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-foreground-muted transition-colors hover:text-mint-bright"
            >
              <GithubIcon className="h-4 w-4" /> Code
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-foreground-muted transition-colors hover:text-mint-bright"
            >
              <ExternalLink className="h-4 w-4" /> Live Demo
            </a>
          )}
        </div>
      </article>
    </TiltCard>
  );
}
