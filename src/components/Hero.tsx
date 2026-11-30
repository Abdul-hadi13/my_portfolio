"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FiArrowDown, FiDownload, FiMapPin } from "react-icons/fi";
import { FaGithub, FaLinkedinIn, FiMail } from "./icons";
import { profile } from "@/lib/site";
import { Button } from "./ui/Button";
import { Magnetic } from "./ui/Magnetic";
import { TiltCard } from "./ui/TiltCard";
import { TypingText } from "./ui/TypingText";

const introWords = `Full-stack developer with 5+ years building production web and mobile products — from ERP systems to marketplaces and ride-hailing apps.`.split(" ");

const socials = [
  { label: "LinkedIn", href: profile.linkedin, icon: FaLinkedinIn },
  { label: "GitHub", href: profile.github, icon: FaGithub },
  { label: "Email", href: `mailto:${profile.email}`, icon: FiMail },
];

const codeLines = [
  { k: "const", v: "developer", p: " = {" },
  { k: "  name", v: `"${profile.name}"`, p: "," },
  { k: "  role", v: `"Senior Full-Stack"`, p: "," },
  { k: "  location", v: `"Lahore, PK"`, p: "," },
  { k: "  stack", v: `["Next.js", "React", "Node", "Laravel"]`, p: "," },
  { k: "  shipped", v: `"10+ products"`, p: "," },
  { k: "  focus", v: `"UI → APIs → payments → deploy"`, p: "," },
  { k: "};", v: "", p: "" },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // Parallax: background moves slower than content; content fades as you leave the hero.
  const blobY = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16 sm:pt-32"
    >
      {/* Background: grid texture + drifting gradient blobs (parallax on scroll) */}
      <motion.div aria-hidden="true" style={{ y: gridY }} className="absolute inset-0 grid-bg opacity-60" />
      <motion.div aria-hidden="true" style={{ y: blobY }} className="pointer-events-none absolute inset-0">
        <div className="animate-blob absolute -left-24 top-16 h-72 w-72 rounded-full bg-accent/30 blur-[90px] sm:h-96 sm:w-96" />
        <div
          className="animate-blob absolute right-[-6rem] top-1/3 h-80 w-80 rounded-full bg-accent-2/25 blur-[100px] sm:h-[28rem] sm:w-[28rem]"
          style={{ animationDelay: "-6s" }}
        />
        <div
          className="animate-blob absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-fuchsia-500/20 blur-[90px]"
          style={{ animationDelay: "-12s" }}
        />
      </motion.div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16"
      >
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.0, duration: 0.6 }}
            className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-muted"
          >
            <FiMapPin aria-hidden="true" className="text-accent-2" />
            {profile.location}
          </motion.div>

          <h1 id="hero-title" className="font-display text-[2.6rem] font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="sr-only">{profile.name}, </span>
            <span aria-hidden="true" className="flex flex-wrap gap-x-4">
              {profile.name.split(" ").map((word, i) => (
                <span key={word} className="inline-block overflow-hidden pb-1">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "105%", rotate: 4 }}
                    animate={{ y: "0%", rotate: 0 }}
                    transition={{ delay: 1.95 + i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.3, duration: 0.6 }}
            className="mt-5 font-display text-lg font-medium text-fg sm:text-2xl"
          >
            {profile.title}
            <span className="mx-2 text-accent-2" aria-hidden="true">|</span>
            <span className="text-muted">{profile.stack}</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.45, duration: 0.6 }}
            className="mt-4 flex min-h-[2rem] items-center text-xl sm:text-2xl"
          >
            <span className="sr-only">Roles: {profile.rotatingRoles.join(", ")}</span>
            <TypingText phrases={profile.rotatingRoles} />
          </motion.div>

          <motion.p
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.025, delayChildren: 2.55 } } }}
          >
            {introWords.map((word, i) => (
              <motion.span
                key={`${word}-${i}`}
                className="mr-[0.3em] inline-block"
                variants={{
                  hidden: { opacity: 0, y: 10, filter: "blur(4px)" },
                  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.4 } },
                }}
              >
                {word}
              </motion.span>
            ))}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.1, duration: 0.7 }}
            className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <Magnetic>
              <Button href="#projects">
                View Projects
                <FiArrowDown aria-hidden="true" className="transition-transform group-hover:translate-y-0.5" />
              </Button>
            </Magnetic>
            <Magnetic>
              <Button variant="secondary" href={profile.cvPath} download="Abdul_Hadi_CV_2026.pdf">
                <FiDownload aria-hidden="true" />
                Download CV
              </Button>
            </Magnetic>
            <Magnetic>
              <Button variant="ghost" href="#contact" className="px-4">
                Contact Me
              </Button>
            </Magnetic>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.3, duration: 0.6 }}
            className="mt-8 flex items-center gap-3"
            aria-label="Social links"
          >
            {socials.map(({ label, href, icon: Icon }) => (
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
          </motion.ul>
        </div>

        {/* Code card: hidden on the smallest screens to keep the hero focused */}
        <motion.div
          initial={{ opacity: 0, x: 40, rotate: 3 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ delay: 2.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="hidden sm:block"
        >
          <TiltCard className="glass mx-auto w-full max-w-md rounded-2xl p-5 shadow-2xl">
            <div className="mb-4 flex items-center gap-2" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-rose-400" />
              <span className="h-3 w-3 rounded-full bg-amber-300" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
              <span className="ml-3 font-mono text-xs text-muted">developer.ts</span>
            </div>
            <pre className="overflow-x-auto font-mono text-[13px] leading-7">
              <code>
                {codeLines.map((line, i) => (
                  <motion.span
                    key={i}
                    className="block whitespace-pre"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 2.6 + i * 0.12, duration: 0.35 }}
                  >
                    <span className="text-accent">{line.k}</span>
                    {line.k && line.v && <span className="text-muted"> = </span>}
                    <span className="text-accent-2">{line.v}</span>
                    <span className="text-muted">{line.p}</span>
                  </motion.span>
                ))}
              </code>
            </pre>
          </TiltCard>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-muted sm:flex"
      >
        <span className="font-mono uppercase tracking-[0.25em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-9 w-5 justify-center rounded-full border border-border pt-1.5"
        >
          <span className="h-2 w-1 rounded-full bg-accent-2" />
        </motion.span>
      </motion.a>
    </section>
  );
}
