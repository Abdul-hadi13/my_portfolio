import type { ComponentType, SVGProps } from "react";
import {
  SiAnthropic,
  SiAngular,
  SiBootstrap,
  SiClickup,
  SiCss,
  SiCursor,
  SiDigitalocean,
  SiDocker,
  SiExpo,
  SiExpress,
  SiFirebase,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiStripe,
  SiVercel,
} from "react-icons/si";
import { FaAws, FaSlack } from "react-icons/fa6";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiMail, FiPhone } from "react-icons/fi";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

// Keys match the `icon` field in lib/site.ts.
export const skillIcons: Record<string, IconComponent> = {
  anthropic: SiAnthropic,
  cursor: SiCursor,
  react: SiReact,
  nextjs: SiNextdotjs,
  javascript: SiJavascript,
  html5: SiHtml5,
  css: SiCss,
  bootstrap: SiBootstrap,
  angular: SiAngular,
  expo: SiExpo,
  nodejs: SiNodedotjs,
  express: SiExpress,
  nestjs: SiNestjs,
  laravel: SiLaravel,
  python: SiPython,
  mysql: SiMysql,
  postgresql: SiPostgresql,
  mongodb: SiMongodb,
  firebase: SiFirebase,
  docker: SiDocker,
  digitalocean: SiDigitalocean,
  vercel: SiVercel,
  aws: FaAws,
  stripe: SiStripe,
  jwt: SiJsonwebtokens,
  git: SiGit,
  github: SiGithub,
  postman: SiPostman,
  clickup: SiClickup,
  slack: FaSlack,
};

export { FaGithub, FaLinkedinIn, FiMail, FiPhone };
