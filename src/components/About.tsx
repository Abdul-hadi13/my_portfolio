import { about } from "@/lib/site";
import { AnimatedCounter } from "./ui/AnimatedCounter";
import { Reveal, Stagger, StaggerItem } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { TiltCard } from "./ui/TiltCard";

export function About() {
  return (
    <section id="about" aria-label="About me" className="relative px-5 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="01 — About" title="Building products end to end" />

        <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <Reveal direction="left">
            <TiltCard max={3} className="glass rounded-3xl p-6 sm:p-10">
              <p className="relative text-base leading-relaxed text-muted sm:text-lg sm:leading-loose">
                <span className="float-left mr-3 font-display text-6xl leading-[0.85] text-gradient" aria-hidden="true">
                  “
                </span>
                {about.summary}
              </p>
            </TiltCard>
          </Reveal>

          <Stagger as="ul" className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1" stagger={0.15}>
            {about.stats.map((stat) => (
              <StaggerItem key={stat.label} as="li">
                <TiltCard max={10} className="glass group rounded-2xl p-6 transition-shadow duration-500 hover:shadow-[0_0_40px_-10px_var(--glow)]">
                  <p className="font-display text-4xl font-bold tracking-tight text-gradient sm:text-5xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-2 text-sm text-muted">{stat.label}</p>
                </TiltCard>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
