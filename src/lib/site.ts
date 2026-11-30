// Single source of truth for all portfolio content.
// Edit this file to update copy, links, skills, projects and contact details.

export const profile = {
  name: "Abdul Hadi",
  title: "Senior Full-Stack Developer",
  stack: "Next.js · React · Node.js · Laravel",
  location: "Lahore, Pakistan",
  intro:
    "Full-stack developer with 5+ years building production web and mobile products — from ERP systems to marketplaces and ride-hailing apps.",
  rotatingRoles: [
    "Full-Stack Developer",
    "AI-Assisted Developer",
    "Problem Solver",
  ],
  email: "hadirazzaq713@gmail.com",
  phone: "+92 320 4491011",
  phoneHref: "+923204491011",
  linkedin: "https://linkedin.com/in/abdul-hadi-780512237",
  github: "https://github.com/Abdul-hadi13",
  cvPath: "/cv/Abdul_Hadi_CV_2026.pdf",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

export const about = {
  summary:
    "Full-stack developer with 5+ years of experience building production web and mobile products, from ERP and inventory systems to two-sided marketplaces and a ride-hailing app. Currently a Senior Full-Stack Developer at Cosmo, working on an event services marketplace (Updone) and an online land marketplace (Discount Lots) using Next.js, Laravel, Stripe, and Twilio. Comfortable owning a feature end to end — UI, REST APIs, payments, background jobs, and deployment. Integrated an LLM-based moderation feature (Claude Haiku) into Updone, and uses Cursor and Claude daily to prototype, debug, and ship faster, while reviewing all AI-generated code before it reaches production.",
  stats: [
    { value: 5, suffix: "+", label: "Years of Experience" },
    { value: 10, suffix: "+", label: "Projects Shipped" },
    { value: 3, suffix: "", label: "Companies Worked With" },
  ],
};

export type Skill = { name: string; icon?: string };
export type SkillGroup = { category: string; skills: Skill[] };

// `icon` maps to a key in components/icons.tsx. Skills without one get a monogram.
export const skillGroups: SkillGroup[] = [
  {
    category: "AI & LLM",
    skills: [
      { name: "Anthropic Claude API (Haiku)", icon: "anthropic" },
      { name: "Cursor", icon: "cursor" },
      { name: "Claude (AI-assisted dev)", icon: "anthropic" },
    ],
  },
  {
    category: "Frontend",
    skills: [
      { name: "React.js", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "JavaScript (ES6+)", icon: "javascript" },
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css" },
      { name: "Bootstrap", icon: "bootstrap" },
      { name: "Angular", icon: "angular" },
    ],
  },
  {
    category: "Mobile",
    skills: [
      { name: "React Native", icon: "react" },
      { name: "Expo", icon: "expo" },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", icon: "nodejs" },
      { name: "Express.js", icon: "express" },
      { name: "NestJS", icon: "nestjs" },
      { name: "Laravel (PHP)", icon: "laravel" },
      { name: "Python", icon: "python" },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "MySQL", icon: "mysql" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Firebase", icon: "firebase" },
    ],
  },
  {
    category: "Cloud & DevOps",
    skills: [
      { name: "Docker", icon: "docker" },
      { name: "DigitalOcean", icon: "digitalocean" },
      { name: "Vercel", icon: "vercel" },
      { name: "AWS S3", icon: "aws" },
    ],
  },
  {
    category: "APIs & Integrations",
    skills: [
      { name: "RESTful APIs" },
      { name: "Stripe", icon: "stripe" },
      { name: "Twilio" },
      { name: "Laravel Queues", icon: "laravel" },
      { name: "JWT / OAuth", icon: "jwt" },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Postman", icon: "postman" },
      { name: "ClickUp", icon: "clickup" },
      { name: "Hubstaff" },
      { name: "Slack", icon: "slack" },
    ],
  },
];

export type Job = {
  role: string;
  company: string;
  period: string;
  start: string; // ISO yyyy-mm, used for ordering/semantics
  end: string | "Present";
  description: string;
  highlights: string[];
};

export const experience: Job[] = [
  {
    role: "Senior Full-Stack Developer",
    company: "Cosmo",
    period: "Jan 2026 – Present",
    start: "2026-01",
    end: "Present",
    description:
      "Own features end to end on an event services marketplace and an online land marketplace.",
    highlights: [
      "Build the Next.js frontend and Laravel REST APIs for Updone's event creation, offers, and bookings.",
      "Integrated Claude Haiku (Anthropic API) to screen messages and flag attempts to share contact details before a hire.",
      "Integrated Stripe payments and Twilio notifications, with Laravel queues handling background jobs.",
      "Built responsive Next.js components and property-listing integrations for Discount Lots.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "SeeBiz Pvt Ltd (ERP & E-commerce)",
    period: "Oct 2022 – Nov 2025",
    start: "2022-10",
    end: "2025-11",
    description:
      "Delivered ERP and e-commerce modules used across the company's product line.",
    highlights: [
      "Built billing, inventory, and reporting modules for a cloud ERP with reusable React invoice and payment components.",
      "Designed inventory control and sales dashboards with real-time stock updates via REST APIs.",
      "Built the frontend and backend of a community shipping platform, with tracking and optimized MongoDB queries.",
      "Built a cross-platform ride-hailing app with Expo, including real-time location tracking and ride requests.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "Nano Bit World",
    period: "Jul 2021 – Jun 2022",
    start: "2021-07",
    end: "2022-06",
    description:
      "Led frontend and backend work on several web products.",
    highlights: [
      "Built a resume builder with PDF export and Stripe payments.",
      "Built a team assessment platform with data visualization and Firebase real-time analytics.",
      "Built a dynamic QR content platform with secure APIs and media upload/retrieval.",
    ],
  },
];

export type Project = {
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  // Live site link. Omit for mobile apps / case studies without a public URL.
  url?: string;
  displayUrl?: string;
  kind: "live" | "mobile" | "case-study";
  accent: "violet" | "cyan" | "emerald" | "amber" | "rose" | "sky" | "fuchsia" | "indigo";
  // Optional screenshot in /public, e.g. "/projects/updone.webp" (1280×800 recommended).
  image?: string;
};

export const projects: Project[] = [
  {
    name: "Updone",
    tagline: "Event Services Marketplace",
    description:
      "A marketplace where hosts create events (birthdays, bridal showers, baby showers), invite service professionals, compare offers, and hire the best fit. Built the Next.js frontend and Laravel REST APIs, integrated Claude Haiku (Anthropic API) for automated moderation, Stripe for payments, and Twilio for notifications.",
    tags: ["Next.js", "Laravel", "PHP", "MySQL", "Stripe", "Twilio", "Laravel Queues", "DigitalOcean"],
    url: "https://updone.com",
    displayUrl: "updone.com",
    kind: "live",
    accent: "violet",
  },
  {
    name: "Discount Lots",
    tagline: "Online Vacant-Land Marketplace",
    description:
      "Responsive Next.js platform for browsing and buying vacant land online, with integrated property listing APIs and a secure financing/checkout workflow.",
    tags: ["Laravel", "PHP", "Next.js", "MySQL", "Vercel"],
    url: "https://discountlots.com",
    displayUrl: "discountlots.com",
    kind: "live",
    accent: "emerald",
  },
  {
    name: "Books",
    tagline: "Cloud ERP",
    description:
      "Billing, inventory, and reporting modules for a business ERP, with reusable React components for invoice and payment management and real-time data sync across modules.",
    tags: ["React.js"],
    url: "https://books.seebiz.com",
    displayUrl: "books.seebiz.com",
    kind: "live",
    accent: "sky",
  },
  {
    name: "IMS",
    tagline: "Inventory Management Software",
    description:
      "Dashboards for inventory control, purchasing, and sales monitoring, with real-time stock updates via REST APIs and improved performance/accessibility.",
    tags: ["React.js"],
    url: "https://www.seebiz.com/inventory",
    displayUrl: "seebiz.com/inventory",
    kind: "live",
    accent: "cyan",
  },
  {
    name: "KRUB",
    tagline: "Community Shipping Platform",
    description:
      "A platform where users form product pools to share shipping costs on group orders — built both frontend and backend, with shipment tracking, optimized MongoDB queries, and real-time notifications.",
    tags: ["Next.js", "Node.js", "MongoDB"],
    url: "https://krub.ai",
    displayUrl: "krub.ai",
    kind: "live",
    accent: "amber",
  },
  {
    name: "Rozlift",
    tagline: "Ride-Hailing App (iOS & Android)",
    description:
      "A cross-platform ride-hailing app on the InDrive model, with real-time location tracking, ride requests, and driver-rider communication.",
    tags: ["React Native", "Expo", "Node.js"],
    kind: "mobile",
    accent: "rose",
  },
  {
    name: "Careerli",
    tagline: "Resume Builder Platform",
    description:
      "A builder for creating, editing, and exporting resumes as PDF, with integrated Stripe payments.",
    tags: ["React.js", "Node.js", "Stripe"],
    kind: "case-study",
    accent: "indigo",
  },
  {
    name: "Change Manager",
    tagline: "Team Assessment App",
    description:
      "A team collaboration platform based on the Big Five personality model, with data visualization and Firebase real-time analytics.",
    tags: ["Angular", "Firebase"],
    url: "https://changemanagerv02.web.app",
    displayUrl: "changemanagerv02.web.app",
    kind: "live",
    accent: "fuchsia",
  },
  {
    name: "TattQR",
    tagline: "Dynamic QR Content Platform",
    description:
      "A platform serving updatable content through QR codes, including secure backend APIs and media upload/retrieval.",
    tags: ["React.js", "Node.js", "MongoDB"],
    kind: "case-study",
    accent: "emerald",
  },
];

export const education = {
  degree: "BS Computer Science",
  school: "Lahore Garrison University",
  date: "May 2021",
};

export const contact = {
  // "mailto" (default): opens the visitor's email client pre-filled. Works with no backend.
  // "api": POSTs to /api/contact, which forwards to CONTACT_WEBHOOK_URL when set.
  // Set NEXT_PUBLIC_CONTACT_MODE=api in .env to switch.
  mode: (process.env.NEXT_PUBLIC_CONTACT_MODE === "api" ? "api" : "mailto") as "api" | "mailto",
  intro:
    "Have a product in mind, a role, or just want to talk about Next.js and marketplaces? Send a message and I'll get back to you.",
};
