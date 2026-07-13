"use client";
import Image from "next/image";
import { FaUsers, FaStar, FaHandsHelping } from "react-icons/fa";
import { BiSolidDonateHeart, BiSolidPackage } from "react-icons/bi";
import { motion } from "framer-motion";

const relief1 = "/images/skill2.png";
const relief2 = "/images/sr_project.jpg";
const relief3 = "/images/skill1.png";
const relief4 = "/images/sr_project.jpg";
const donate = "/images/sr_project.jpg";

export default function ReliefRecovery() {
  return (
    <div className="flex flex-col-reverse lg:flex-row gap-10 xl:gap-20 items-center justify-center">
      <div className="relative flex justify-center items-center min-w-[350px] md:min-w-[400px] h-auto">
        <div className="absolute z-10">
          <Image
            src={donate}
            alt="Donate Image"
            width={80}
            height={80}
            className="rounded-full w-20 h-20"
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <motion.div
            className="relative w-[120px] h-[150px] lg:w-[170px] lg:h-[220px] border-dashed border-2 border-zinc-400 rounded-tl-[100px] rounded-tr-[100px] rounded-bl-[100px]"
            initial={{ opacity: 0, x: -40, y: -40 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Image
              src={relief1}
              alt="Relief Image 1"
              fill
              sizes="170px"
              style={{ objectFit: "cover" }}
              className="rounded-tl-[100px] rounded-tr-[100px] rounded-bl-[100px] p-1"
            />
          </motion.div>
          <motion.div
            className="relative w-[120px] h-[150px] lg:w-[170px] lg:h-[220px] border-dashed border-2 border-zinc-400 rounded-tl-[100px] rounded-tr-[100px] rounded-br-[100px]"
            initial={{ opacity: 0, x: 40, y: -40 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Image
              src={relief2}
              alt="Relief Image 2"
              fill
              sizes="170px"
              style={{ objectFit: "cover" }}
              className="rounded-tl-[100px] rounded-tr-[100px] rounded-br-[100px] p-1"
            />
          </motion.div>
          <motion.div
            className="relative w-[120px] h-[150px] lg:w-[170px] lg:h-[220px] border-dashed border-2 border-zinc-400 rounded-tl-[100px] rounded-br-[100px] rounded-bl-[100px]"
            initial={{ opacity: 0, x: -40, y: 40 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Image
              src={relief3}
              alt="Relief Image 3"
              fill
              sizes="170px"
              style={{ objectFit: "cover" }}
              className="rounded-tl-[100px] rounded-br-[100px] rounded-bl-[100px] p-1"
            />
          </motion.div>
          <motion.div
            className="relative w-[120px] h-[150px] lg:w-[170px] lg:h-[220px] border-dashed border-2 border-zinc-400 rounded-tr-[100px] rounded-br-[100px] rounded-bl-[100px]"
            initial={{ opacity: 0, x: 40, y: 40 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Image
              src={relief4}
              alt="Relief Image 4"
              fill
              sizes="170px"
              style={{ objectFit: "cover" }}
              className="rounded-tr-[100px] rounded-br-[100px] rounded-bl-[100px] p-1"
            />
          </motion.div>
        </div>
      </div>
      <motion.div
        className="w-auto flex flex-col justify-center"
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <ul className="space-y-6 h-auto">
          <li className="flex gap-3 items-center">
            <div>
              <BiSolidDonateHeart className="size-5 lg:size-6 text-zinc-600 dark:text-zinc-300" />
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Our team organized a relief program to support communities affected by severe flooding.
            </p>
          </li>
          <li className="flex gap-3 items-center">
            <div>
              <BiSolidPackage className="size-5 lg:size-6 text-zinc-600 dark:text-zinc-300" />
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Essential food supplies and daily necessities were carefully packed and prepared for distribution.
            </p>
          </li>
          <li className="flex gap-3 items-center">
            <div>
              <FaHandsHelping className="size-5 lg:size-6 text-zinc-600 dark:text-zinc-300" />
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Volunteers worked tirelessly to ensure that help reached even the most remote areas impacted by the disaster.
            </p>
          </li>
          <li className="flex gap-3 items-center">
            <div>
              <FaUsers className="size-5 lg:size-6 text-zinc-600 dark:text-zinc-300" />
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Hundreds of flood victims, including families and children, gathered to receive aid and express their gratitude.
            </p>
          </li>
          <li className="flex gap-3 items-center">
            <div>
              <FaStar className="size-5 lg:size-6 text-zinc-600 dark:text-zinc-300" />
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Through this effort, we aimed to bring hope and relief during a time of great hardship.
            </p>
          </li>
        </ul>
      </motion.div>
    </div>
  );
}
