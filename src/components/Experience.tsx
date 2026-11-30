"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { FiBriefcase, FiCalendar } from "react-icons/fi";
import { experience } from "@/lib/site";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const line = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), { stiffness: 120, damping: 26 });

  return (
    <section id="experience" aria-label="Experience" className="relative px-5 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="03 — Experience"
          title="Where I've shipped"
          description="Five years across agencies, product teams and startups."
        />

        <div ref={ref} className="relative">
          {/* Track + animated progress line */}
          <div aria-hidden="true" className="absolute left-3 top-2 bottom-2 w-px bg-border sm:left-1/2 sm:-translate-x-1/2" />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: line }}
            className="absolute left-3 top-2 bottom-2 w-px origin-top bg-gradient-to-b from-accent via-accent-2 to-accent sm:left-1/2 sm:-translate-x-1/2"
          />

          <ol className="space-y-12 sm:space-y-16">
            {experience.map((job, i) => {
              const right = i % 2 === 0;
              return (
                <li key={`${job.company}-${job.start}`} className="relative sm:grid sm:grid-cols-2 sm:gap-12">
                  {/* Node marker */}
                  <Reveal direction="none" className="absolute left-3 top-2 z-10 -translate-x-1/2 sm:left-1/2">
                    <span
                      aria-hidden="true"
                      className={`relative flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                        job.end === "Present" ? "border-accent-2 bg-accent-2/30" : "border-accent bg-bg"
                      }`}
                    >
                      {job.end === "Present" && (
                        <span className="absolute inset-0 animate-ping rounded-full bg-accent-2/40" />
                      )}
                    </span>
                  </Reveal>

                  <Reveal
                    direction={right ? "right" : "left"}
                    className={`pl-12 sm:pl-0 ${right ? "sm:col-start-2 sm:pl-10" : "sm:col-start-1 sm:row-start-1 sm:pr-10 sm:text-right"}`}
                  >
                    <motion.article
                      whileHover={{ y: -4 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="glass rounded-2xl p-6 transition-shadow duration-500 hover:shadow-[0_0_40px_-12px_var(--glow)]"
                    >
                      <div className={`mb-2 flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent-2 ${right ? "" : "sm:justify-end"}`}>
                        <FiCalendar aria-hidden="true" />
                        <time>{job.period}</time>
                        {job.end === "Present" && (
                          <span className="rounded-full bg-accent-2/15 px-2 py-0.5 text-[10px] text-accent-2">Current</span>
                        )}
                      </div>
                      <h3 className="font-display text-xl font-semibold leading-snug">{job.role}</h3>
                      <p className={`mt-1 flex items-center gap-2 text-sm font-medium text-accent ${right ? "" : "sm:justify-end"}`}>
                        <FiBriefcase aria-hidden="true" />
                        {job.company}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-muted">{job.description}</p>
                      <ul className={`mt-4 space-y-2 text-sm text-muted ${right ? "" : "sm:text-right"}`}>
                        {job.highlights.map((h) => (
                          <li key={h} className={`relative pl-4 ${right ? "" : "sm:pl-0 sm:pr-4"}`}>
                            <span
                              aria-hidden="true"
                              className={`absolute top-2 h-1.5 w-1.5 rounded-full bg-accent-2 ${right ? "left-0" : "sm:right-0 sm:left-auto left-0"}`}
                            />
                            {h}
                          </li>
                        ))}
                      </ul>
                    </motion.article>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
