"use client";

import { FiStar, FiPlay, FiUsers, FiAward } from "react-icons/fi";
import { motion } from "framer-motion";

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
    scale: 1.05,
    borderColor: "#FFBD69",
    transition: { duration: 0.2 },
  },
};

const iconVariants = {
  hover: {
    scale: 1.2,
    rotate: 5,
    transition: { duration: 0.2 },
  },
};

export default function AnimeStatsGrid({ anime }) {
  const stats = [
    {
      key: "score",
      value: anime.score,
      label: "SCORE",
      icon: <FiStar className="text-[#FFBD69] text-xl mx-auto mb-2" />,
      show: anime.score,
    },
    {
      key: "rank",
      value: `#${anime.rank}`,
      label: "RANK",
      icon: <FiAward className="text-[#FF6363] text-xl mx-auto mb-2" />,
      show: anime.rank,
    },
    {
      key: "popularity",
      value: `#${anime.popularity}`,
      label: "POPULARITY",
      icon: <FiUsers className="text-[#FFBD69] text-xl mx-auto mb-2" />,
      show: anime.popularity,
    },
    {
      key: "episodes",
      value: anime.episodes,
      label: "EPISODES",
      icon: <FiPlay className="text-[#FF6363] text-xl mx-auto mb-2" />,
      show: anime.episodes,
    },
  ];

  return (
    <motion.div
      className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {stats.map(
        (stat, index) =>
          stat.show && (
            <motion.div
              key={stat.key}
              className="bg-[#543864] rounded-xl p-4 text-center border border-[#543864] hover:border-[#FFBD69] transition-colors duration-300"
              variants={itemVariants}
              whileHover="hover"
              transition={{ delay: index * 0.1 }}
            >
              {stat.icon}
              <div className="text-white font-bold text-lg">{stat.value}</div>
              <div className="text-white/60 text-sm">{stat.label}</div>
            </motion.div>
          )
      )}
    </motion.div>
  );
}
