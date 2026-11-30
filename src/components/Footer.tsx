"use client";

import { motion } from "framer-motion";
import { FiArrowUp } from "react-icons/fi";
import { profile } from "@/lib/site";
import { FaGithub, FaLinkedinIn, FiMail } from "./icons";
import { Reveal } from "./ui/Reveal";

const letters = profile.name.split("");

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border px-5 pb-10 pt-20 sm:px-6">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px shimmer-line" />

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 text-center">
        {/* Big wordmark that letters-in as it scrolls into view */}
        <motion.p
          aria-hidden="true"
          className="font-display flex flex-wrap justify-center text-[clamp(2.75rem,12vw,9rem)] font-bold leading-none tracking-tight"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04 } } }}
        >
          {letters.map((letter, i) => (
            <motion.span
              key={`${letter}-${i}`}
              className={letter === " " ? "inline-block w-[0.25em]" : "inline-block text-gradient"}
              variants={{
                hidden: { opacity: 0, y: "60%", filter: "blur(8px)" },
                show: {
                  opacity: 1,
                  y: "0%",
                  filter: "blur(0px)",
                  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              {letter}
            </motion.span>
          ))}
        </motion.p>

        <Reveal>
          <p className="text-sm text-muted">
            {profile.title} · {profile.location}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="flex items-center gap-3" aria-label="Social links">
            {[
              { label: "Email", href: `mailto:${profile.email}`, Icon: FiMail },
              { label: "LinkedIn", href: profile.linkedin, Icon: FaLinkedinIn },
              { label: "GitHub", href: profile.github, Icon: FaGithub },
            ].map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  target={label === "Email" ? undefined : "_blank"}
                  rel={label === "Email" ? undefined : "noopener noreferrer"}
                  className="glass flex h-11 w-11 items-center justify-center rounded-full text-muted transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:text-fg hover:shadow-[0_0_24px_-4px_var(--glow)]"
                >
                  <Icon aria-hidden="true" size={18} />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.15}>
          <a
            href="#top"
            className="group glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_30px_-8px_var(--glow)]"
          >
            <FiArrowUp aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-1" />
            Back to top
          </a>
        </Reveal>

        <p className="text-xs text-muted">
          © {profile.name}. Built with Next.js, Tailwind CSS and Framer Motion.
        </p>
      </div>
    </footer>
  );
}
