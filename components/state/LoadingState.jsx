"use client";

import { motion } from "framer-motion";

export default function LoadingState() {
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
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 20,
        duration: 0.5,
      },
    },
  };

  const pulseVariants = {
    initial: {
      opacity: 0.5,
      scale: 1,
    },
    animate: {
      opacity: [0.5, 1, 0.5],
      scale: [1, 1.02, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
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
          className="bg-[#1a1a2f] border border-[#543864] rounded-2xl p-8"
          variants={pulseVariants}
          initial="initial"
          animate="animate"
        >
          <motion.div
            className="flex flex-col md:flex-row gap-8"
            variants={containerVariants}
          >
            {/* Image Skeleton */}
            <motion.div
              className="w-full md:w-80 h-96 bg-[#543864]/50 rounded-xl"
              variants={itemVariants}
            >
              <motion.div
                className="w-full h-full bg-gradient-to-r from-transparent via-[#543864]/30 to-transparent"
                animate={{
                  x: [-200, 200],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.div>

            {/* Content Skeleton */}
            <motion.div
              className="flex-1 space-y-4"
              variants={containerVariants}
            >
              <motion.div
                className="h-8 bg-[#543864]/50 rounded w-3/4"
                variants={itemVariants}
              />
              <motion.div
                className="h-4 bg-[#543864]/50 rounded w-1/2"
                variants={itemVariants}
              />
              <motion.div
                className="h-4 bg-[#543864]/50 rounded w-2/3"
                variants={itemVariants}
              />
              <motion.div
                className="grid grid-cols-2 gap-4 mt-6"
                variants={containerVariants}
              >
                {Array.from({ length: 6 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="h-4 bg-[#543864]/50 rounded"
                    variants={itemVariants}
                    custom={i}
                  />
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
