"use client";

import { motion } from "framer-motion";
import { IoIosWarning } from "react-icons/io";

export default function ErrorState() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 10,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20,
      },
    },
  };

  return (
    <motion.section
      className="py-12"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          className="bg-[#1a1a2f] border border-[#543864] rounded-2xl p-8 text-center"
          variants={itemVariants}
          whileHover={{
            borderColor: "#FF6363",
            transition: { duration: 0.3 },
          }}
        >
          <div className="flex justify-center items-center text-4xl mb-4">
            <IoIosWarning />
          </div>

          <motion.div
            className="text-[#FF6363] text-lg font-semibold mb-2"
            variants={itemVariants}
          >
            Failed to load anime data.
          </motion.div>

          <motion.p className="text-white/60" variants={itemVariants}>
            Please try refreshing the page
          </motion.p>
        </motion.div>
      </div>
    </motion.section>
  );
}
