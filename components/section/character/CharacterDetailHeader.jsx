"use client";

import { useRouter } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";
import { motion } from "framer-motion";

// Variants untuk animasi
const containerVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      staggerChildren: 0.1,
    },
  },
};

const buttonVariants = {
  initial: { scale: 1, x: -20 },
  visible: {
    scale: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
  hover: {
    scale: 1.05,
    borderColor: "#FF6363",
    transition: { duration: 0.2 },
  },
  tap: { scale: 0.95 },
};

const titleVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function CharacterDetailHeader({ character }) {
  const router = useRouter();

  return (
    <motion.section
      className="relative py-8 bg-gradient-to-r from-[#0f0f1f] to-[#1a1a2f] border-b border-[#543864]"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center space-x-4 truncate">
          <motion.button
            onClick={() => router.back()}
            className="flex items-center space-x-2 px-4 py-2 bg-[#1a1a2f] border border-[#543864] hover:border-[#FF6363] text-white rounded-xl transition-all duration-300"
            variants={buttonVariants}
            initial="initial"
            animate="visible"
            whileHover="hover"
            whileTap="tap"
          >
            <motion.span whileHover={{ x: -2 }} transition={{ duration: 0.2 }}>
              <FiArrowLeft size={18} />
            </motion.span>
            <span className="font-semibold">BACK</span>
          </motion.button>

          <motion.div className="flex-1" variants={titleVariants}>
            <motion.h1
              className="text-md sm:text-3xl font-black text-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {character?.name ?? "CHARACTER DETAILS"}
            </motion.h1>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
