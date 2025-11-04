"use client";

import Search from "@/components/common/Search";
import { motion } from "framer-motion";

const heroVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.8,
      staggerChildren: 0.2,
    },
  },
};

const textVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const backgroundVariants = {
  hidden: {
    scale: 0.8,
    opacity: 0,
  },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: 1.5,
      ease: "easeOut",
    },
  },
};

const scrollIndicatorVariants = {
  initial: { y: 0 },
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export default function HeroSection({ onSearch }) {
  return (
    <motion.section
      className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#0f0f1f] via-[#1a1a2f] to-[#0f0f1f] text-white overflow-hidden px-4 sm:px-6"
      initial="hidden"
      animate="visible"
      variants={heroVariants}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-[#FF6363]/10 rounded-full blur-3xl"
          variants={backgroundVariants}
        ></motion.div>
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#FFBD69]/10 rounded-full blur-3xl"
          variants={backgroundVariants}
          transition={{ delay: 0.3 }}
        ></motion.div>
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#543864]/20 rounded-full blur-3xl"
          variants={backgroundVariants}
          transition={{ delay: 0.6 }}
        ></motion.div>
      </div>

      <div className="relative text-center w-full max-w-4xl z-10 px-4 sm:px-6">
        {/* Main heading */}
        <motion.div className="mb-8" variants={textVariants}>
          <div className="flex items-center justify-center mb-6">
            <motion.h1
              className="bungee-font text-4xl sm:text-5xl md:text-7xl font-black tracking-tight text-[#FF6363]"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.8,
                ease: "easeOut",
                type: "spring",
                stiffness: 100,
              }}
            >
              SHINAKAMANA
            </motion.h1>
          </div>
          <motion.p
            className="text-lg sm:text-xl md:text-2xl mb-8 opacity-90 font-light px-2"
            variants={textVariants}
            transition={{ delay: 0.2 }}
          >
            Discover and explore{" "}
            <span className="text-[#FFBD69] font-semibold">anime</span> with
            comprehensive information
          </motion.p>
        </motion.div>

        {/* Search bar */}
        <motion.div
          className="w-full max-w-2xl mx-auto mb-12 px-2 sm:px-0"
          variants={textVariants}
          transition={{ delay: 0.4 }}
        >
          <Search onSearch={onSearch} />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        variants={scrollIndicatorVariants}
        initial="initial"
        animate="animate"
      >
        <div className="w-6 h-10 border-2 border-[#FFBD69] rounded-full flex justify-center">
          <div className="w-1 h-3 bg-[#FFBD69] rounded-full mt-2"></div>
        </div>
      </motion.div>
    </motion.section>
  );
}
