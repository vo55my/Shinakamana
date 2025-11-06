"use client";

import { FiTrash2 } from "react-icons/fi";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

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

const buttonVariants = {
  initial: { scale: 1, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
  hover: {
    scale: 1.05,
    backgroundColor: "#ff5252",
    transition: { duration: 0.2 },
  },
  tap: { scale: 0.95 },
};

export default function PlaylistHeader({ playlist, onClearAll }) {
  const handleClearAll = () => {
    if (playlist.length === 0) {
      toast.error("Playlist is already empty");
      return;
    }
    onClearAll();
  };

  return (
    <motion.div
      className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div>
        <h2 className="text-2xl font-black text-white mb-2">
          Your Anime Collection
        </h2>
        <p className="text-white/60">
          {playlist.length === 0
            ? "Start building your anime playlist by adding shows you love"
            : `You have ${playlist.length} anime in your playlist`}
        </p>
      </div>

      <AnimatePresence>
        {playlist.length > 0 && (
          <div className="flex space-x-3">
            <motion.button
              onClick={handleClearAll}
              className="flex items-center space-x-2 px-4 py-2 bg-[#FF6363] text-white rounded-lg hover:bg-[#ff5252] transition-colors duration-300"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <FiTrash2 className="text-sm" />
              <span>Clear All</span>
            </motion.button>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
