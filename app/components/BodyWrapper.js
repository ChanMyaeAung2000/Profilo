"use client";
import { useTheme } from "@/app/context/ThemeContext";
import Grainient from "@/app/components/Grainient/Grainient";
import PillNav from "@/app/components/PillNav/PillNav";
import ThemeToggle from "@/app/components/ThemeToggle/ThemeToggle";
import Footer from "@/app/components/Footer";

const LIGHT_COLORS = { color1: "#bde8f0", color2: "#3d85c6", color3: "#7ee5f7" };
const DARK_COLORS = { color1: "#0f0f0f", color2: "#5b5b5b", color3: "#0f172a" };
const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function BodyWrapper({ children }) {
  const { theme } = useTheme();
  const colors = theme === "dark" ? DARK_COLORS : LIGHT_COLORS;

  return (
    <>
      <Grainient {...colors} />
     <div className="fixed top-4 inset-x-0 z-[1000] flex items-center md:flex-row-reverse px-4">
  <ThemeToggle />
  <div className="ml-auto md:flex-1 md:flex md:justify-center">
    <PillNav
      items={navItems}
      baseColor={theme === "dark" ? "#18181b" : "#ffffff"}
      pillColor={theme === "dark" ? "#ffffff" : "#18181b"}
      pillTextColor={theme === "dark" ? "#18181b" : "#ffffff"}
      hoveredPillTextColor={theme === "dark" ? "#ffffff" : "#18181b"}
      initialLoadAnimation={false}
    />
  </div>
</div>
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
