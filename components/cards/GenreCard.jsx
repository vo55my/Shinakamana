import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";
import { FiTag } from "react-icons/fi";

export default function GenreButton({ name, count, href }) {
  return (
    <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }}>
      <Link
        href={href}
        className="w-full h-full min-h-[112px] flex flex-col items-center justify-center bg-gradient-to-r from-[#543864] to-[#1a1a2f] border border-[#543864] text-white p-4 rounded-xl hover:border-[#FFBD69] transition-all duration-300 text-center group cursor-pointer select-none"
      >
        <FiTag className="text-[#FFBD69] text-lg mx-auto mb-2" />
        <div className="font-semibold text-sm md:text-base">{name}</div>
        <div className="text-white/60 text-xs mt-1">{count || 0} anime</div>
      </Link>
    </motion.div>
  );
}
