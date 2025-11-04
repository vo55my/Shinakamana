"use client";

import { motion } from "framer-motion";

export default function ErrorState({ error }) {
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

  const errorIconVariants = {
    hidden: {
      scale: 0,
      rotate: -180,
    },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 15,
        duration: 0.6,
      },
    },
    hover: {
      scale: 1.1,
      rotate: 10,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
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
          <motion.div
            className="text-4xl mb-4"
            variants={errorIconVariants}
            whileHover="hover"
          >
            ⚠️
          </motion.div>

          <motion.div
            className="text-[#FF6363] text-lg font-semibold mb-2"
            variants={itemVariants}
          >
            {error}
          </motion.div>

          <motion.p className="text-white/60" variants={itemVariants}>
            Please try refreshing the page
          </motion.p>

          <motion.div className="mt-6" variants={itemVariants}>
            <motion.button
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-[#543864] text-white rounded-lg hover:bg-[#4a3157] transition-colors duration-300"
              whileHover={{
                scale: 1.05,
                backgroundColor: "#FF6363",
              }}
              whileTap={{ scale: 0.95 }}
            >
              Refresh Page
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
