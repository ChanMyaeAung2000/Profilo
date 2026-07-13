
"use client";

import {
  FaReact,
  FaNodeJs,
  FaNpm,
  FaJs,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiTailwindcss,
} from "react-icons/si";

const icons = [
  {
    name: "React",
    icon: FaReact,
    color: "#61DAFB",
  },
  {
    name: "Next.js",
    icon: SiNextdotjs,
    color: "#FFFFFF",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "#06B6D4",
  },
  {
    name: "npm",
    icon: FaNpm,
    color: "#CB3837",
  },
  {
    name: "Node.js",
    icon: FaNodeJs,
    color: "#68A063",
  },
  {
    name: "JavaScript",
    icon: FaJs,
    color: "#F7DF1E",
  },
];

export default function FloatingIcons({
  positions = [],
  iconSize = 112,
}) {
  return (
    <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
      {icons.map((icon, i) => {
        const pos = positions[i] || {
          top: `${10 + i * 12}%`,
          left: `${10 + i * 10}%`,
        };

        const IconComponent = icon.icon;

        return (
          <div
            key={icon.name}
            title={icon.name}
            className="absolute"
            style={{
              top: pos.top,
              left: pos.left,
              width: `${iconSize}px`,
              height: `${iconSize}px`,
              color: icon.color,
              opacity: 0.7,
              filter: `drop-shadow(0 0 10px ${icon.color})`,
              animation: `floatY ${
                3 + i * 0.4
              }s ease-in-out infinite`,
            }}
          >
            <IconComponent className="w-full h-full" />
          </div>
        );
      })}
    </div>
  );
}