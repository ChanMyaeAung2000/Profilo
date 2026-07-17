"use client";
import { useTheme } from "../context/ThemeContext";
import MagicBento from "../components/MagicBento/MagicBento";
import ProjectShowcase from "../components/ProjectShowcase/ProjectShowcase";
import { projects as allProjects, showcaseItems } from "./projectData";

export default function Projects() {
  const { theme } = useTheme();
  const items = allProjects.map((p) => ({
    ...p,
    color: theme === "dark" ? p.dark : p.light,
  }));
  const slugs = allProjects.map((p) => p.slug);

  return (
    <div className="py-12 px-4 overflow-x-hidden">
      {/* <MagicBento
        items={items}
        slugs={slugs}
        glowColor="132, 0, 255"
        textColor={theme === "dark" ? "#ffffff" : "#1a1a2e"}
        enableSpotlight
        enableBorderGlow
        enableStars
        clickEffect
        enableMagnetism
      /> */}
      <h2 className="text-3xl font-bold text-center mt-24 mb-4 dark:text-white">Featured Projects</h2>
      <ProjectShowcase items={showcaseItems} />
    </div>
  );
}
