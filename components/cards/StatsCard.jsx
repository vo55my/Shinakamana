import React from "react";
import { motion } from "framer-motion";

export default function StatsCard({ icon, value, label }) {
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
    <div className="bg-[#1a1a2f] border border-[#543864] rounded-xl p-4 text-center cursor-pointer">
      <div className="mx-auto mb-2 text-[#FF6363]">{icon}</div>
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
    </div>
  );
}
