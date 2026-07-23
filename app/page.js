"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import TargetCursor from "./components/TargetCursor/TargetCursor";
import BlurText from "./components/BlurText/BlurText";
import Lanyard from "./components/Lanyard/Lanyard";
import FloatingIcons from "./components/FloatingIcons/FloatingIcons";
import { FaGithub, FaFacebook, FaDownload, FaCode, FaBriefcase, FaArrowRight, FaExternalLinkAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import InfoCards from "./components/InfoCards/InfoCards";
import Image from "next/image";
import Tag from "./components/Tag/Tag";
import { showcaseItems } from "./projects/projectData";
import ScrambledText from "./components/ScrambledText/ScrambledText"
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
      <div className="flex flex-col lg:flex-row overflow-hidden py-20 md:pt-25 ">
        <div className="flex-1 flex flex-col justify-center items-center lg:items-start text-center lg:text-left px-8 lg:pl-56 overflow-hidden">
          <BlurText
            text="Hi, I'm Chan Myae"
            delay={250}
            direction="top"
            animateBy="words"
            className="text-2xl lg:text-5xl font-bold tracking-tight mb-4 justify-center lg:justify-start dark:text-[#ffff]"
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

    
      <motion.section
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto px-4 py-20 overflow-hidden"
      >
        <h2 className="text-3xl font-bold tracking-tight text-center mb-4 dark:text-white">Work Experience</h2>
        <p className="text-center text-zinc-500 dark:text-zinc-400 mb-16 text-sm">My professional journey so far</p>
        <div className="relative">
          <div className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-500 via-pink-500 to-orange-400"></div>
          {[
            {
              title: "Store-Man",
              period: "2017 — 2020",
              icon: <FaBriefcase className="w-5 h-5" />,
              description: "Managed store operations, inventory control, and team coordination. Developed leadership and organizational skills.",
              color: "from-orange-400 to-amber-500",
              glow: "shadow-orange-400/20",
            },
            {
              title: "Sale & Marketing Staff",
              period: "2020 — 2024",
              icon: <FaBriefcase className="w-5 h-5" />,
              description: "Experienced in customer engagement, product presentations, and driving sales growth. Developed strong communication and negotiation skills.",
              color: "from-pink-500 to-rose-500",
              glow: "shadow-pink-500/20",
            },
           
             {
              title: "Frontend Web Developer",
              period: "2024 — 2026",
              icon: <FaCode className="w-5 h-5" />,
              description: "Building modern web applications with Next.js, React, and Tailwind CSS. Focused on creating clean, performant, and user-friendly interfaces.",
              color: "from-violet-500 to-purple-500",
              glow: "shadow-violet-500/20",
            },
          ].map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`relative flex items-start mb-12 md:mb-16 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              <div className={`hidden md:block flex-1 ${i % 2 === 0 ? "" : ""}`}></div>
              <div className={`absolute left-6 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-br ${exp.color} flex items-center justify-center text-white shadow-lg z-10`}>
                {exp.icon}
              </div>
              <div className={`pl-16 md:pl-0 md:w-[calc(50%-2.5rem)] ${i % 2 === 0 ? "md:pr-10" : "md:pl-10 md:ml-auto"}`}>
                <div className="rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white/60 dark:bg-zinc-900/60 backdrop-blur-sm p-6 hover:shadow-lg dark:hover:shadow-zinc-800/50 transition-all">
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${exp.color} text-white`}>
                      {exp.period}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 dark:text-white">{exp.title}</h3>
                  {/* <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed"> */}
                    
                    <ScrambledText
                  radius={100}
                  duration={1.2}
                  speed={0.5}
                  scrambleChars=".:"
                   className="text-zinc-700 dark:text-zinc-300 text-sm leading-relaxed"
                >
                    {exp.description}
                    </ScrambledText>
                    {/* </p> */}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-sm font-medium text-violet-600 dark:text-violet-400 hover:underline"
          >
            Learn more about me <FaArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto px-4 py-20 overflow-hidden"
      >
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tight dark:text-white">Featured Projects</h2>
            <p className="text-zinc-500 dark:text-zinc-400 mt-2 text-sm">Some of my recent work</p>
          </div>
          <Link
            href="/projects"
            className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-violet-600 dark:text-violet-400 hover:underline"
          >
            View All <FaArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {showcaseItems.filter(p => p.image).slice(0, 3).map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group relative rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-700 bg-white/60 dark:bg-zinc-900/60 backdrop-blur-sm hover:shadow-xl dark:hover:shadow-zinc-800/60 transition-all duration-300 ${
                i === 0 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                 
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4 line-clamp-2">{project.description}</p>
                <Link
                  href={"/projects/" + project.slug}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-600 dark:text-violet-400 group-hover:underline"
                >
                  View Details <FaExternalLinkAlt className="w-3 h-3" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10 sm:hidden">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-violet-600 dark:text-violet-400 hover:underline"
          >
            View All Projects <FaArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </motion.section>

        <motion.section
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto px-4 py-20 overflow-hidden"
      >
        <h2 className="text-3xl font-bold tracking-tight text-center mb-4 dark:text-white">My Skills</h2>
        <p className="text-center text-zinc-500 dark:text-zinc-400 mb-12 text-sm">Technologies I work with</p>
        <div className="space-y-5">
          {[
            { name: "HTML & CSS", value: 90, color: "from-orange-500 to-red-500" },
            { name: "JavaScript", value: 85, color: "from-yellow-400 to-amber-500" },
            { name: "React / Next.js", value: 80, color: "from-cyan-400 to-blue-500" },
            { name: "Node.js", value: 70, color: "from-green-500 to-emerald-600" },
            { name: "Tailwind CSS", value: 85, color: "from-teal-400 to-cyan-500" },
            { name: "M&E Knowledge", value: 75, color: "from-violet-500 to-purple-600" },
            { name: "Sales", value: 80, color: "from-amber-400 to-orange-500" },
          ].map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="flex justify-between mb-1.5">
                <span className="text-sm font-semibold dark:text-white">{skill.name}</span>
                <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{skill.value}%</span>
              </div>
              <div className="w-full h-3 rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.value}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                  className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

     </>
   );
 }
