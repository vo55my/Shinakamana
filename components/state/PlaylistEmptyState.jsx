"use client";

import Link from "next/link";
import EmptyState from "@/components/state/EmptyState";
import { motion } from "framer-motion";
import { FiFolder, FiPlay, FiStar } from "react-icons/fi";

export default function PlaylistEmptyState() {
  const buttonVariants = {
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
        damping: 20,
      },
    },
    hover: {
      scale: 1.05,
      y: -2,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
      },
    },
    tap: {
      scale: 0.95,
    },
  };

  return (
    <EmptyState
      icon={<FiFolder className="text-[#FFBD69] text-6xl mx-auto mb-6" />}
      title="Your playlist is empty"
      description="Start building your personal anime collection by adding shows you want to watch or have enjoyed."
      actions={
        <div className="flex flex-row flex-wrap gap-4 justify-center">
          <motion.div
            variants={buttonVariants}
            initial="hidden"
            animate="visible"
            whileHover="hover"
            whileTap="tap"
          >
            <Link
              href="/genre"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-[#FF6363] text-white rounded-lg hover:bg-[#ff5252] transition-colors duration-300"
            >
              <motion.div
                whileHover={{ rotate: 90 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <FiPlay className="text-sm" />
              </motion.div>
              <span>Browse Genres</span>
            </Link>
          </motion.div>

          <motion.div
            variants={buttonVariants}
            initial="hidden"
            animate="visible"
            whileHover="hover"
            whileTap="tap"
          >
            <Link
              href="/season"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-[#543864] text-white rounded-lg hover:bg-[#4a3157] transition-colors duration-300"
            >
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <FiStar className="text-sm" />
              </motion.div>
              <span>Explore Anime</span>
            </Link>
          </motion.div>
        </div>
      }
    />
  );
}
