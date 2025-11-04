import React from "react";
import { motion } from "framer-motion";

export default function EpisodeCard({ episode, index, aired }) {
  const cardVariants = {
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
    hover: {
      y: -3,
      scale: 1.02,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
      },
    },
  };

  const titleVariants = {
    hover: {
      color: "#FFBD69",
      transition: {
        duration: 0.2,
      },
    },
  };

  return (
    <motion.div
      className="bg-[#0f0f1f] border border-[#543864] rounded-xl p-4 hover:border-[#FFBD69] transition-all duration-300"
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
    >
      <div className="text-[#FF6363] font-bold text-sm mb-2">
        EPISODE {index}
      </div>
      <motion.h4
        className="text-white font-semibold mb-2 line-clamp-2"
        variants={titleVariants}
        whileHover="hover"
      >
        {episode?.title ?? `Episode ${index}`}
      </motion.h4>
      <motion.p
        className="text-white/60 text-xs"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        Aired: {aired}
      </motion.p>
    </motion.div>
  );
}
