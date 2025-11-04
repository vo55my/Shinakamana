"use client";

import StatsCard from "@/components/cards/StatsCard";
import { FiFolder, FiClock, FiStar, FiUsers } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

// Variants untuk animasi
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.8 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
  hover: {
    y: -5,
    scale: 1.02,
    transition: {
      duration: 0.2,
    },
  },
};

const iconVariants = {
  hidden: { opacity: 0, scale: 0, rotate: -180 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      duration: 0.6,
      ease: "backOut",
    },
  },
  hover: {
    scale: 1.2,
    rotate: 5,
    transition: { duration: 0.2 },
  },
};

export default function PlaylistStats({ playlist }) {
  const stats = {
    total: playlist.length,
    totalEpisodes: playlist.reduce(
      (sum, anime) => sum + (anime.episodes || 0),
      0
    ),
    averageScore:
      playlist.length > 0
        ? (
            playlist.reduce((sum, anime) => sum + (anime.score || 0), 0) /
            playlist.length
          ).toFixed(2)
        : 0,
    totalMembers: playlist.reduce(
      (sum, anime) => sum + (anime.members || 0),
      0
    ),
  };

  if (playlist.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.section
        className="py-8 bg-[#0f0f1f]"
        initial="hidden"
        animate="visible"
        exit="hidden"
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
            variants={containerVariants}
          >
            {/* Total Anime */}
            <motion.div variants={itemVariants} whileHover="hover">
              <StatsCard
                icon={
                  <motion.div variants={iconVariants} whileHover="hover">
                    <FiFolder className="text-[#FF6363] text-2xl mx-auto mb-2" />
                  </motion.div>
                }
                value={stats.total}
                label="Total Anime"
                color="#FF6363"
              />
            </motion.div>

            {/* Total Episodes */}
            <motion.div
              variants={itemVariants}
              whileHover="hover"
              transition={{ delay: 0.1 }}
            >
              <StatsCard
                icon={
                  <motion.div variants={iconVariants} whileHover="hover">
                    <FiClock className="text-[#FFBD69] text-2xl mx-auto mb-2" />
                  </motion.div>
                }
                value={stats.totalEpisodes}
                label="Total Episodes"
                color="#FFBD69"
              />
            </motion.div>

            {/* Average Score */}
            <motion.div
              variants={itemVariants}
              whileHover="hover"
              transition={{ delay: 0.2 }}
            >
              <StatsCard
                icon={
                  <motion.div variants={iconVariants} whileHover="hover">
                    <FiStar className="text-[#543864] text-2xl mx-auto mb-2" />
                  </motion.div>
                }
                value={stats.averageScore}
                label="Avg Score"
                color="#543864"
              />
            </motion.div>

            {/* Total Members */}
            <motion.div
              variants={itemVariants}
              whileHover="hover"
              transition={{ delay: 0.3 }}
            >
              <StatsCard
                icon={
                  <motion.div variants={iconVariants} whileHover="hover">
                    <FiUsers className="text-[#FF6363] text-2xl mx-auto mb-2" />
                  </motion.div>
                }
                value={`${(stats.totalMembers / 1000000).toFixed(1)}M`}
                label="Total Members"
                color="#FF6363"
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </AnimatePresence>
  );
}
