"use client";
import { motion } from "framer-motion";
import { IoMdSchool } from "react-icons/io";
import { FaClipboardList, FaClock, FaLayerGroup } from "react-icons/fa";
import BorderGlow from "./BorderGlow";

const defaultCards = [
  {
    icon: <IoMdSchool className="w-8 h-8" />,
    title: "Education",
    items: ["B.C.Sc. in Computer Science"],
  },
  {
    icon: <FaClipboardList className="w-8 h-8" />,
    title: "Experience",
    items: ["2+ Years Frontend Developer", "3+ Years Sale and Marketing Staff", "2+ Years M&E Store Keeper"],
  },
  {
    icon: <FaClock className="w-8 h-8" />,
    title: "Skills",
    items: ["React / Next.js ", "Tailwind / Framer", "Node.js / Express / MongoDB"],
  },
  {
    icon: <FaLayerGroup className="w-8 h-8" />,
    title: "Certifications",
    items: ["KodeKloud Git ", "Frontend Master React v9 course", "Professional Web Developer (Ei Maung)"],
  },
];

export default function InfoCards({ cards = defaultCards }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 pb-3 max-w-6xl mx-auto overflow-hidden"
    >
      {cards.map((card, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
          className="border rounded-[20px]"
        >
          <BorderGlow
            backgroundColor="transparent"
            borderRadius={20}
            glowRadius={600}
            glowIntensity={1.2}
            coneSpread={30}
            colors={["#a78bfa", "#f472b6", "#38bdf8"]}
            className="h-full"
          >
            <div className="p-6 space-y-3">
              <div className="text-violet-800 dark:text-[#2E1065]">{card.icon}</div>
              <h3 className="text-lg font-semibold">{card.title}</h3>
              <ul className="space-y-1.5">
                {card.items.map((item, j) => (
                  <li key={j} className="text-sm text-zinc-600 dark:text-[#2E1065] flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 rounded-full bg-zinc-400 dark:text-[#2E1065] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </BorderGlow>
        </motion.div>
      ))}
    </motion.div>
  );
}
