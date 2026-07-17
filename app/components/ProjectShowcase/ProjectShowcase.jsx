"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Tag from "@/app/components/Tag/Tag";

export default function ProjectShowcase({ items }) {
  return (
    <div className="space-y-4 py-12 px-4 max-w-6xl mx-auto overflow-hidden">
      {items.map((item, i) => {
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col lg:flex-row items-center gap-1 lg:gap-16 border border-gray-300 dark:border-gray-600 rounded-2xl p-6"
          >
            <div className="flex-1 w-full">
              <div className="h-64 lg:h-80 flex items-center justify-center overflow-hidden rounded-xl">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={800}
                    height={800}
                    className="object-cover"
                  />
                ) : (
                  <div className={`w-full h-full flex items-center justify-center bg-gradient-to-br ${item.gradient || "from-violet-500 to-purple-500"}`}>
                    <span className="text-6xl font-bold text-white/30 select-none">
                      {"</>"}
                    </span>
                  </div>
                )}
              </div>
            </div>
            <div className="flex-1 space-y-4 text-center lg:text-left">
              <h3 className="text-2xl font-bold dark:text-white">{item.title}</h3>
              <p className="text-dark dark:text-white leading-relaxed">{item.description}</p>
              {item.tags && (
                <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                  {item.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
              )}
              {item.slug && (
                <Link href={"/projects/" + item.slug} className="inline-block mt-3 px-5 py-2 rounded-full bg-purple-600 dark:bg-amber-50 dark:hover:bg-zinc-400 text-white dark:text-black hover:bg-purple-700 text-white text-sm font-medium transition-colors">
                  View Details →
                </Link>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}