import { FiAward } from "react-icons/fi";
import { education } from "@/lib/site";
import { Reveal, Stagger, StaggerItem } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { TiltCard } from "./ui/TiltCard";

export function Education() {
  return (
    <section id="education" aria-label="Education" className="relative px-5 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="05 — Education" title="Foundations" />

        <Stagger className="flex justify-center">
          <StaggerItem>
            <TiltCard max={6} className="glass group w-full max-w-xl rounded-3xl p-8 text-center sm:p-10">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/30 to-accent-2/30 text-accent transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-110">
                <FiAward size={28} aria-hidden="true" />
              </div>
              <Reveal delay={0.1}>
                <h3 className="font-display text-2xl font-semibold">{education.degree}</h3>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="mt-2 text-muted">{education.school}</p>
              </Reveal>
              <Reveal delay={0.26}>
                <time className="mt-4 inline-block rounded-full border border-border px-4 py-1 font-mono text-xs text-accent-2">
                  {education.date}
                </time>
              </Reveal>
            </TiltCard>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
