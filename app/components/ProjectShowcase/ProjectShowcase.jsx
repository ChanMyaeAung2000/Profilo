"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Tag from "@/app/components/Tag/Tag";
import { FaArrowRight } from "react-icons/fa";

export default function ProjectShowcase({ items }) {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 overflow-hidden">
      <div className="space-y-4">
        {items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="
              flex flex-col lg:flex-row
              gap-6 lg:gap-16
              items-center
              border border-gray-300 dark:border-gray-600
              rounded-2xl
              p-6
              overflow-hidden
            "
          >
            {/* Image */}
            <div className="flex-1 min-w-0 w-full">
              <div className="relative h-64 lg:h-80 overflow-hidden rounded-xl">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div
                    className={`w-full h-full flex items-center justify-center bg-gradient-to-br ${
                      item.gradient || "from-violet-500 to-purple-500"
                    }`}
                  >
                    <span className="text-6xl font-bold text-white/30 select-none">
                      {"</>"}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0 w-full space-y-4 text-center lg:text-left">
              {/* Title */}
              <h3
                className="
                  text-2xl
                  font-bold
                  dark:text-white
                  break-words
                  max-w-full
                "
              >
                {item.title}
              </h3>

              {/* Description */}
              <p
                className="
                  text-dark
                  dark:text-white
                  leading-relaxed
                  break-words
                "
              >
                {item.description}
              </p>

              {/* Tags */}
              {item.tags && (
                <div
                  className="
                    flex
                    flex-wrap
                    gap-2
                    w-full
                    justify-center
                    lg:justify-start
                  "
                >
                  {item.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
              )}

              {/* Button */}
              {item.slug && (
                <Link
                  href={"/projects/" + item.slug}
                  className="
                    inline-flex
                    items-center
                    w-40
                    rounded-full
                    bg-gradient-to-r
                    from-blue-400
                    to-white
                    dark:from-black
                    dark:to-[#c0b7cf]
                    text-black
                    dark:text-white
                    text-sm
                    font-medium
                    overflow-hidden
                    border-2
                    border-amber-200
                    dark:border-amber-100
                    group
                  "
                >
                  <span
                    className="
                      flex-1
                      m-1
                      p-1
                      rounded-full
                      border-2
                      border-amber-300
                      dark:border-amber-200
                      text-left
                    "
                  >
                    View Details
                  </span>

                  <span
                    className="
                      w-10
                      flex
                      items-center
                      justify-center
                      transition-all
                      duration-300
                      group-hover:w-0
                      group-hover:opacity-0
                    "
                  >
                    <FaArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}