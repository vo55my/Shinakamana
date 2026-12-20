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

export default function AnimeStatsGrid({ anime }) {
  const stats = [
    {
      key: "score",
      value: anime.score,
      label: "Score",
      icon: <FiStar className="text-[#FFBD69] text-xl mx-auto mb-2" />,
      show: anime.score,
    },
    {
      key: "rank",
      value: `#${anime.rank}`,
      label: "Rank",
      icon: <FiAward className="text-[#FF6363] text-xl mx-auto mb-2" />,
      show: anime.rank,
    },
    {
      key: "popularity",
      value: `#${anime.popularity}`,
      label: "Popularity",
      icon: <FiUsers className="text-[#FFBD69] text-xl mx-auto mb-2" />,
      show: anime.popularity,
    },
    {
      key: "episodes",
      value: anime.episodes,
      label: "Episodes",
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
        (stat) =>
          stat.show && (
            <div
              key={stat.key}
              className="bg-[#543864] rounded-xl p-4 text-center border border-[#543864] hover:border-[#FFBD69] transition-colors duration-300"
            >
              {stat.icon}
              <div className="text-white font-bold text-lg">{stat.value}</div>
              <div className="text-white/60 text-sm">{stat.label}</div>
            </div>
          )
      )}
    </motion.div>
  );
}
