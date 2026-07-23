"use client";
import { motion } from "framer-motion";
import Tag from "@/app/components/Tag/Tag";

const experiences = [
   {
    title: "Store-Man",
    period: "2017 - 2020",
    description:
      "Managed store operations, inventory control, and team coordination. Developed leadership and organizational skills.",
    icon: "📊",
  },

  {
    title: "Sale & Marketing Staff",
    period: "2020 - 2024",
    description:
      "Experienced in customer engagement, product presentations, and driving sales growth. Developed strong communication and negotiation skills.",
    icon: "📈",
  },
 
    {
    title: "Frontend Web Developer",
    period: "2024 - 2026",
    description:
      "Building modern web applications with Next.js, React, and Tailwind CSS. Focused on creating clean, performant, and user-friendly interfaces.",
    icon: "💻",
  },
];

export default function Experience() {
  return (
    <div className="space-y-6">
      {experiences.map((exp, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.15 }}
          className="flex items-start gap-4 p-5 rounded-2xl border dark:text-white border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-white/5"
        >
          <span className="text-2xl">{exp.icon}</span>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h3 className="text-xl font-semibold">{exp.title}</h3>
              <Tag>{exp.period}</Tag>
            </div>
            <p className="text-dark dark:text-white leading-relaxed">
              {exp.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
