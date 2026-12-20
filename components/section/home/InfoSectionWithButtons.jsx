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
      className="bg-[#FF6363] hover:bg-[#FF6363]/90 text-[#0f0f1f] font-bold px-6 sm:px-8 py-3 sm:py-4 rounded-lg sm:rounded-xl transition-all duration-300 hover:scale-105 border-2 border-[#FFBD69] shadow-lg hover:shadow-[#FF6363]/25 text-sm sm:text-base"
      variants={buttonVariants}
      initial="initial"
      whileHover="hover"
      whileTap="tap"
    >
      {description}
    </motion.button>
  );
}

export default function InfoSectionWithButtons({ onSearch, onSchedule }) {
  return (
    <InfoSection
      icon={
        <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-[#FF6363] to-[#FFBD69] rounded-xl sm:rounded-2xl mb-4 sm:mb-6 shadow-2xl">
          <FiInfo className="text-white text-xl sm:text-2xl" />
        </div>
      }
      title="EXPLORE ANIME UNIVERSE"
      description="Dive into the world of anime with detailed information, character profiles, episode guides, and much more."
      note={
        <div className="flex flex-row gap-3 sm:gap-4 justify-center mt-6">
          <InfoButtons onClick={onSearch} description="Search anime" />
          <InfoButtons onClick={onSchedule} description="View schedule" />
        </div>
      }
    />
  );
}
