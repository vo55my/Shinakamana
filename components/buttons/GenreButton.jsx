import React from "react";
import { motion } from "framer-motion";
import { FiTag } from "react-icons/fi";

export default function GenreButton({ name, count, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      className="bg-gradient-to-r from-[#543864] to-[#1a1a2f] border border-[#543864] text-white p-4 rounded-xl hover:border-[#FFBD69] hover:scale-105 transition-all duration-300 text-center group"
      whileHover={{
        scale: 1.05,
        y: -2,
      }}
      whileTap={{
        scale: 0.98,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
    >
      <motion.div
        whileHover={{ scale: 1.1 }}
        transition={{ type: "spring", stiffness: 400 }}
      >
        <FiTag className="text-[#FFBD69] text-lg mx-auto mb-2" />
      </motion.div>
      <div className="font-semibold text-sm md:text-base">{name}</div>
      <div className="text-white/60 text-xs mt-1">{count || 0} anime</div>
    </motion.button>
  );
}
