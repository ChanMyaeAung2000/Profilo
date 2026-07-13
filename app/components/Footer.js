"use client";

import {
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiHtml5,
  SiCss,
  SiNpm,
  SiGit,
  SiGithub,
  SiVercel,
} from "react-icons/si";
import LogoLoop from "./LogoLoop/LogoLoop";

const iconClass = "h-[var(--logoloop-logoHeight)] w-auto";
const techIcons = [
  { node: <SiReact className={iconClass} />, ariaLabel: "React" },
  { node: <SiNextdotjs className={iconClass} />, ariaLabel: "Next.js" },
  { node: <SiJavascript className={iconClass} />, ariaLabel: "JavaScript" },
  { node: <SiTailwindcss className={iconClass} />, ariaLabel: "Tailwind CSS" },
  { node: <SiNodedotjs className={iconClass} />, ariaLabel: "Node.js" },
  { node: <SiHtml5 className={iconClass} />, ariaLabel: "HTML5" },
  { node: <SiCss className={iconClass} />, ariaLabel: "CSS3" },
  { node: <SiNpm className={iconClass} />, ariaLabel: "npm" },
  { node: <SiGit className={iconClass} />, ariaLabel: "Git" },
  { node: <SiGithub className={iconClass} />, ariaLabel: "GitHub" },
  { node: <SiVercel className={iconClass} />, ariaLabel: "Vercel" },
];

export default function Footer() {
  return (
    <footer className="mt-auto ">
      {/* <div className="py- bg-zinc-900 text-white">
        <LogoLoop
          logos={techIcons}
          speed={80}
          direction="left"
          logoHeight={22}
          gap={56}
          pauseOnHover
          fadeOut
          fadeOutColor="#18181b"
          ariaLabel="Technologies"
        />
      </div> */}
      <div className="py-6">
        <div className="max-w-4xl mx-auto px-4 text-center text-sm text-zinc-500 dark:text-zinc-400">
          &copy; {new Date().getFullYear()} Profilo. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
