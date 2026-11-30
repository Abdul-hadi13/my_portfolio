"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { FiArrowUpRight, FiSmartphone, FiBookOpen } from "react-icons/fi";
import { projects, type Project } from "@/lib/site";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { TiltCard } from "./ui/TiltCard";

// Full class strings so Tailwind can detect them.
const accentClasses: Record<Project["accent"], { bg: string; text: string; glow: string }> = {
  violet: { bg: "from-violet-500/40 via-violet-600/10 to-transparent", text: "text-violet-300", glow: "rgba(139, 92, 246, 0.35)" },
  cyan: { bg: "from-cyan-400/40 via-cyan-500/10 to-transparent", text: "text-cyan-300", glow: "rgba(34, 211, 238, 0.35)" },
  emerald: { bg: "from-emerald-400/40 via-emerald-500/10 to-transparent", text: "text-emerald-300", glow: "rgba(52, 211, 153, 0.35)" },
  amber: { bg: "from-amber-400/40 via-amber-500/10 to-transparent", text: "text-amber-300", glow: "rgba(251, 191, 36, 0.35)" },
  rose: { bg: "from-rose-400/40 via-rose-500/10 to-transparent", text: "text-rose-300", glow: "rgba(251, 113, 133, 0.35)" },
  sky: { bg: "from-sky-400/40 via-sky-500/10 to-transparent", text: "text-sky-300", glow: "rgba(56, 189, 248, 0.35)" },
  fuchsia: { bg: "from-fuchsia-400/40 via-fuchsia-500/10 to-transparent", text: "text-fuchsia-300", glow: "rgba(232, 121, 249, 0.35)" },
  indigo: { bg: "from-indigo-400/40 via-indigo-500/10 to-transparent", text: "text-indigo-300", glow: "rgba(129, 140, 248, 0.35)" },
};

const filters = [
  { id: "all", label: "All" },
  { id: "live", label: "Live sites" },
  { id: "mobile", label: "Mobile" },
  { id: "case-study", label: "Case studies" },
] as const;

type FilterId = (typeof filters)[number]["id"];

function ProjectCover({ project }: { project: Project }) {
  const a = accentClasses[project.accent];
  if (project.image) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden rounded-t-2xl">
        <Image
          src={project.image}
          alt={`${project.name} — ${project.tagline} screenshot`}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
    );
  }
  // No screenshot yet: gradient cover with a large monogram.
  return (
    <div
      aria-hidden="true"
      className={`relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-t-2xl bg-gradient-to-br ${a.bg}`}
    >
      <div className="grid-bg absolute inset-0 opacity-40" />
      <span className={`font-display relative text-6xl font-bold tracking-tight opacity-80 transition-transform duration-700 group-hover:scale-110 ${a.text}`}>
        {project.name.charAt(0)}
      </span>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const a = accentClasses[project.accent];
  return (
    <TiltCard max={7} glow={a.glow} className="glass h-full rounded-2xl">
      <article className="flex h-full flex-col overflow-hidden rounded-2xl">
        <ProjectCover project={project} />

        <div className="flex flex-1 flex-col p-6">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-xl font-semibold leading-tight">{project.name}</h3>
              <p className={`mt-1 text-sm font-medium ${a.text}`}>{project.tagline}</p>
            </div>
            {project.kind === "mobile" && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border px-2.5 py-1 text-[11px] text-muted">
                <FiSmartphone aria-hidden="true" /> Mobile App
              </span>
            )}
            {project.kind === "case-study" && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border px-2.5 py-1 text-[11px] text-muted">
                <FiBookOpen aria-hidden="true" /> Case study
              </span>
            )}
          </div>

          <p className="text-sm leading-relaxed text-muted">{project.description}</p>

          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${project.name} tech stack`}>
            {project.tags.map((tag) => (
              <li key={tag} className="rounded-md bg-accent/10 px-2 py-0.5 font-mono text-[11px] text-accent">
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-6">
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.name} site (opens in a new tab)`}
                className="group/link inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-2 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_20px_-8px_var(--glow)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-8px_var(--glow)] active:scale-[0.97]"
              >
                Visit Site
                <FiArrowUpRight aria-hidden="true" className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                <span className="sr-only">(new tab)</span>
              </a>
            ) : (
              <p className="text-xs text-muted">
                {project.kind === "mobile" ? "Mobile app — no public link." : "Case study — no public link."}
              </p>
            )}
            {project.url && (
              <p className="mt-3 font-mono text-[11px] text-muted">{project.displayUrl}</p>
            )}
          </div>
        </div>
      </article>
    </TiltCard>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<FilterId>("all");
  const visible = projects.filter((p) => filter === "all" || p.kind === filter);

  return (
    <section id="projects" aria-label="Projects" className="relative px-5 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="04 — Projects"
          title="Selected work"
          description="Marketplaces, ERP dashboards, ride-hailing and more — each one shipped to production."
        />

        <Reveal>
          <div role="group" aria-label="Filter projects" className="mb-10 flex flex-wrap justify-center gap-2">
            {filters.map((f) => {
              const selected = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  aria-pressed={selected}
                  className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                    selected ? "text-white" : "text-muted hover:text-fg"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="project-filter"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-accent to-accent-2"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative">{f.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.ul
          layout
          className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.li
                key={project.name}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={project} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
