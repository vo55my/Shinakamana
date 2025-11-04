import React from "react";
import { motion } from "framer-motion";

export default function PageHeader({ title, subtitle, icon }) {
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
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 24,
      },
    },
  };

  return (
    <motion.section
      className="relative py-12 bg-gradient-to-r from-[#0f0f1f] to-[#1a1a2f] border-b border-[#543864]"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          className="flex flex-col items-center text-center"
          variants={containerVariants}
        >
          <motion.div
            className="flex items-center justify-center space-x-3 mb-4"
            variants={itemVariants}
          >
            {icon}
            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-wide"
              variants={itemVariants}
            >
              {title}
            </motion.h1>
          </motion.div>
          {subtitle && (
            <motion.p
              className="text-white/70 text-lg max-w-2xl capitalize"
              variants={itemVariants}
            >
              {subtitle}
            </motion.p>
          )}
        </motion.div>
      </div>
    </motion.section>
  );
}
