"use client";

import { motion } from "framer-motion";
import { skillGroups, type Skill } from "@/lib/site";
import { skillIcons } from "./icons";
import { Reveal, Stagger } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

function SkillBadge({ skill }: { skill: Skill }) {
  const Icon = skill.icon ? skillIcons[skill.icon] : undefined;
  return (
    <motion.li
      variants={{
        hidden: { opacity: 0, y: 24, scale: 0.94 },
        show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
      }}
      whileHover={{ y: -4, scale: 1.03 }}
      transition={{ type: "spring", stiffness: 350, damping: 18 }}
      className="glass flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm text-fg transition-shadow duration-300 hover:shadow-[0_10px_30px_-10px_var(--glow)]"
    >
      {Icon ? (
        <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-accent-2" />
      ) : (
        <span
          aria-hidden="true"
          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-accent/20 font-mono text-[10px] font-bold text-accent"
        >
          {skill.name.charAt(0)}
        </span>
      )}
      <span>{skill.name}</span>
    </motion.li>
  );
}

export function Skills() {
  return (
    <section id="skills" aria-label="Skills" className="relative px-5 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="02 — Skills"
          title="Tools of the trade"
          description="The stack I use to design, build, and ship production software."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.category} delay={(i % 3) * 0.08}>
              <div className="glass h-full rounded-2xl p-6 transition-colors duration-500 hover:border-accent/40">
                <h3 className="mb-4 font-display text-lg font-semibold">{group.category}</h3>
                <Stagger as="ul" className="flex flex-wrap gap-2.5" stagger={0.06}>
                  {group.skills.map((skill) => (
                    <SkillBadge key={skill.name} skill={skill} />
                  ))}
                </Stagger>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
