"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import TargetCursor from "./components/TargetCursor/TargetCursor";
import BlurText from "./components/BlurText/BlurText";
import Lanyard from "./components/Lanyard/Lanyard";
import FloatingIcons from "./components/FloatingIcons/FloatingIcons";
import { FaGithub, FaFacebook, FaDownload } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import InfoCards from "./components/InfoCards/InfoCards";

// function randomPositions(count) {
//   const positions = [];
//   for (let i = 0; i < count; i++) {
//     positions.push({
//       top: `${5 + Math.random() * 80}%`,
//       left: `${5 + Math.random() * 75}%`,
//     });
//   }
//   return positions;
// }
const iconPositions = [
  { top: "10%", left: "30%" },
  { top: "20%", left: "80%" },
  { top: "35%", left: "15%" },
  { top: "50%", left: "75%" },
  { top: "65%", left: "20%" },
  { top: "80%", left: "70%" },
];

// const iconPositions = randomPositions(6);

export default function Home() {
  return (
    <>
      <TargetCursor
        targetSelector=".cursor-target"
        cursorColor="#a1a1aa"
        cursorColorOnTarget="#ffffff"
        spinDuration={1.5}
        hideDefaultCursor={false}
      />
      <div className="flex flex-col lg:flex-row overflow-hidden">
        <div className="flex-1 flex flex-col justify-center items-center lg:items-start text-center lg:text-left px-8 lg:pl-56 overflow-hidden">
          <BlurText
            text="Hi, I'm Chan Myae"
            delay={250}
            direction="top"
            animateBy="words"
            className="text-5xl font-bold tracking-tight mb-4 justify-center lg:justify-start dark:text-[#ffff]"
          />
          <BlurText
            text="A passionate developer building modern web experiences. Welcome to my little corner of the internet."
            delay={50}
            direction="top"
            animateBy="words"
            stepDuration={0.2}
            className="text-lg  max-w-lg mb-8 justify-center lg:justify-start tart dark:text-[#ffff]"
          />
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5,ease: "easeOut" }}
            className="flex flex-col items-center lg:items-start gap-4 overflow-hidden"
          >
            <div className="flex flex-row gap-4">
               <Link
              href="/projects"
              className="cursor-target inline-flex h-11 items-center justify-center rounded-lg bg-zinc-900 px-6 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
            >
              View Projects
            </Link>
            <a
              href="/ChanMyaeAung.pdf"
              download
              className="cursor-target tart dark:text-[#ffff]  inline-flex h-11 items-center justify-center rounded-lg border border-zinc-300 px-6 text-sm font-medium transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-600 "
            >
              <FaDownload className="w-4 h-4 mr-2" />
              Download CV
            </a>
            </div>
           
           <div className="flex gap-3">
            <a
              href="https://github.com/ChanMyaeAung-Developer"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-target text-zinc-600 hover:text-zinc-900 dark:text-white dark:hover:text-white transition-colors"
            >
              <FaGithub size={25}/>
            </a>

          <Link
            href="/contact"
            className="cursor-target text-zinc-600 hover:text-zinc-900 dark:text-white dark:hover:text-white transition-colors"
          >
            <MdEmail size={25}/>
          </Link>

              <a
                href="https://www.facebook.com/share/18RrivqffL/"
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-target text-zinc-600 hover:text-zinc-900 dark:text-white dark:hover:text-white transition-colors"
              >
                <FaFacebook size={25}/>
              </a>
</div>
          </motion.div>
        </div>
        <div className="relative w-full lg:w-[45vw] h-[90vh]  flex-shrink-0 overflow-hidden">
          <FloatingIcons positions={iconPositions} iconSize={34} />
          <Lanyard position={[0, 0, 12]} fov={20} transparent frontImage="/profile.jpg" backImage="/profile.jpg"/>
        </div>
       
      </div>
     
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="flex flex-wrap justify-center gap-3 pb-12 px-4 overflow-hidden"
      >
        {[
          { name: "React", color: "#61DAFB" },
          { name: "Next.js", color: "#ffffff" },
          { name: "Tailwind", color: "#06B6D4" },
          { name: "JavaScript", color: "#F7DF1E" },
          { name: "Node.js", color: "#339933" },
          { name: "HTML", color: "#E34F26" },
          { name: "CSS", color: "#1572B6" },
          { name: "Git", color: "#F05032" },
        ].map((skill, i) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
            className="flex items-center gap-2 rounded-full border border-zinc-300/50 dark:border-zinc-600/50 px-4 py-2 text-sm font-medium backdrop-blur-sm bg-white/40 dark:bg-zinc-900/40 dark:text-white transition-transform hover:scale-110"
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: skill.color }}
            />
            {skill.name}
          </motion.div>
        ))}
      </motion.div>
       <InfoCards />
    </>
  );
}
