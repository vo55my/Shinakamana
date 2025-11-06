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

export default function AnimeDetailHeader({ anime }) {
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
          <button
            onClick={() => router.back()}
            className="flex items-center space-x-2 px-4 py-2 bg-[#1a1a2f] border border-[#543864] hover:border-[#FF6363] text-white rounded-xl transition-all duration-300"
          >
            <FiArrowLeft size={18} />
            <span className="font-semibold">BACK</span>
          </button>

          <motion.div className="flex-1" variants={titleVariants}>
            <h1 className="text-md sm:text-3xl font-black text-white">
              {anime?.title ?? "ANIME DETAILS"}
            </h1>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
