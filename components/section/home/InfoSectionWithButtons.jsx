"use client";

import InfoSection from "@/components/info/InfoSection";
import { FiInfo } from "react-icons/fi";
import { motion } from "framer-motion";

const buttonVariants = {
  initial: { scale: 1 },
  hover: {
    scale: 1.05,
    transition: { duration: 0.2 },
  },
  tap: { scale: 0.95 },
};

export function InfoButtons({ onClick, description }) {
  return (
    <motion.button
      onClick={onClick}
      className="bg-[#FF6363] hover:bg-[#FF6363]/90 text-white font-bold px-6 sm:px-8 py-3 sm:py-4 rounded-lg sm:rounded-xl transition-all duration-300 hover:scale-105 border-2 border-[#FFBD69] shadow-lg hover:shadow-[#FF6363]/25 text-sm sm:text-base"
      variants={buttonVariants}
      initial="initial"
      whileHover="hover"
      whileTap="tap"
    >
      {description}
    </motion.button>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export default function InfoSectionWithButtons({ onSearch, onSchedule }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={containerVariants}
    >
      <InfoSection
        icon={
          <motion.div
            className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-[#FF6363] to-[#FFBD69] rounded-xl sm:rounded-2xl mb-4 sm:mb-6 shadow-2xl"
            variants={itemVariants}
            whileHover={{
              scale: 1.1,
              rotate: 5,
              transition: { duration: 0.3 },
            }}
          >
            <FiInfo className="text-white text-xl sm:text-2xl" />
          </motion.div>
        }
        title="EXPLORE ANIME UNIVERSE"
        description="Dive into the world of anime with detailed information, character profiles, episode guides, and much more."
        note={
          <motion.div
            className="flex flex-row gap-3 sm:gap-4 justify-center mt-6"
            variants={containerVariants}
          >
            <motion.div variants={itemVariants}>
              <InfoButtons onClick={onSearch} description="SEARCH ANIME" />
            </motion.div>
            <motion.div variants={itemVariants}>
              <InfoButtons onClick={onSchedule} description="VIEW SCHEDULE" />
            </motion.div>
          </motion.div>
        }
      />
    </motion.div>
  );
}
