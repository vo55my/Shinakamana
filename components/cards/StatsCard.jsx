import React from "react";
import { motion } from "framer-motion";

export default function StatsCard({ icon, value, label, color = "#FF6363" }) {
  const cardVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      y: 20,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 25,
        duration: 0.5,
      },
    },
    hover: {
      y: -5,
      scale: 1.05,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
      },
    },
  };

  const iconVariants = {
    hover: {
      scale: 1.2,
      rotate: 5,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
      },
    },
  };

  const numberVariants = {
    visible: {
      scale: [1, 1.1, 1],
      transition: {
        duration: 0.6,
        ease: "easeInOut",
      },
    },
  };

  return (
    <motion.div
      className="bg-[#1a1a2f] border border-[#543864] rounded-xl p-4 text-center cursor-pointer"
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
    >
      <motion.div
        className="mx-auto mb-2"
        style={{ color }}
        variants={iconVariants}
        whileHover="hover"
      >
        {icon}
      </motion.div>
      <motion.div
        className="text-2xl font-bold text-white"
        variants={numberVariants}
        animate="visible"
      >
        {value}
      </motion.div>
      <motion.div
        className="text-white/60 text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {label}
      </motion.div>
    </motion.div>
  );
}
