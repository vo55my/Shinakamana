"use client";

import EpisodeCard from "@/components/cards/EpisodeCard";
import Pagination from "@/components/common/Pagination";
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

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const skeletonVariants = {
  hidden: { opacity: 0.6 },
  visible: {
    opacity: [0.6, 1, 0.6],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

const paginationVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

export default function AnimeEpisodesTab({
  episodes,
  episodesLoading,
  episodesPagination,
  episodesPage,
  onPageChange,
  formatEpisodeDate,
}) {
  return (
    <motion.section
      className="py-12"
      initial="hidden"
      animate="visible"
      variants={sectionVariants}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          className="bg-[#1a1a2f] border border-[#543864] rounded-2xl p-6 md:p-8"
          variants={containerVariants}
        >
          <motion.h3
            className="text-2xl font-black text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            EPISODES
          </motion.h3>

          {episodesLoading ? (
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
              variants={containerVariants}
            >
              {Array.from({ length: 12 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="h-28 bg-[#543864]/40 rounded-xl"
                  variants={skeletonVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: i * 0.05 }}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8"
              variants={containerVariants}
            >
              <AnimatePresence mode="popLayout">
                {episodes.map((ep, idx) => (
                  <motion.div
                    key={ep?.mal_id ?? `ep-${idx}`}
                    variants={itemVariants}
                    layout
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    transition={{
                      duration: 0.4,
                      delay: idx * 0.03,
                      layout: { duration: 0.3 },
                    }}
                    whileHover={{
                      y: -5,
                      scale: 1.02,
                      transition: { duration: 0.2 },
                    }}
                  >
                    <EpisodeCard
                      episode={ep}
                      index={(episodesPage - 1) * 100 + (idx + 1)}
                      aired={formatEpisodeDate(ep?.aired)}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {episodesPagination &&
            (episodesPagination.last_visible_page ?? 0) > 1 && (
              <motion.div
                className="flex justify-center"
                variants={paginationVariants}
              >
                <Pagination
                  currentPage={episodesPagination.current_page ?? episodesPage}
                  totalPages={episodesPagination.last_visible_page}
                  onPageChange={onPageChange}
                  loading={episodesLoading}
                />
              </motion.div>
            )}
        </motion.div>
      </div>
    </motion.section>
  );
}
