"use client";

import { uniqueByMalId } from "@/lib/uniqueHelpers";
import RankCard from "@/components/cards/RankCard";
import Pagination from "@/components/common/Pagination";
import EmptyState from "@/components/state/EmptyState";
import { FiTrendingUp } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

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

const cardVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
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

const buttonVariants = {
  initial: { scale: 1 },
  hover: {
    scale: 1.05,
    transition: { duration: 0.2 },
  },
  tap: { scale: 0.95 },
};

export default function PopularContent({
  data,
  pagination,
  loading,
  error,
  activePage,
  onPageChange,
  onResetFilters,
}) {
  const uniqueData = uniqueByMalId(data);
  const totalPages = pagination?.last_visible_page ?? 1;

  if (loading) {
    return (
      <motion.div
        className="space-y-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {Array.from({ length: 10 }).map((_, i) => (
          <motion.div
            key={i}
            variants={skeletonVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: i * 0.1 }}
          >
            <RankCard loading index={i} page={1} perPage={25} />
          </motion.div>
        ))}
      </motion.div>
    );
  }

  if (error) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <EmptyState
          icon={
            <FiTrendingUp className="text-[#FF6363] text-4xl mx-auto mb-4" />
          }
          title={error}
          description="Please try refreshing the page"
        />
      </motion.div>
    );
  }

  if (uniqueData.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <EmptyState
          icon={
            <FiTrendingUp className="text-[#FFBD69] text-4xl mx-auto mb-4" />
          }
          title="No anime found matching your criteria."
          description=""
          actions={
            <motion.button
              onClick={onResetFilters}
              className="bg-[#FF6363] hover:bg-[#FF6363]/90 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-300 hover:scale-105 border-2 border-[#FFBD69]"
              variants={buttonVariants}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
            >
              Reset Filters
            </motion.button>
          }
        />
      </motion.div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={`popular-content-${activePage}`}
        initial="hidden"
        animate="visible"
        exit="hidden"
        variants={containerVariants}
      >
        {/* Rank Cards Grid */}
        <motion.div className="space-y-4" variants={containerVariants}>
          <AnimatePresence mode="popLayout">
            {uniqueData.map((anime, i) => (
              <motion.div
                key={anime.mal_id}
                variants={cardVariants}
                layout
                initial="hidden"
                animate="visible"
                exit="hidden"
                transition={{
                  duration: 0.4,
                  delay: i * 0.05,
                  layout: { duration: 0.3 },
                }}
                whileHover={{
                  x: 5,
                  transition: { duration: 0.2 },
                }}
              >
                <RankCard
                  anime={anime}
                  index={i}
                  page={activePage}
                  perPage={25}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Pagination */}
        {pagination && totalPages > 1 && (
          <motion.div
            className="flex justify-center mt-12"
            variants={paginationVariants}
            initial="hidden"
            animate="visible"
          >
            <Pagination
              currentPage={activePage}
              totalPages={Math.min(4, totalPages)}
              onPageChange={onPageChange}
              loading={loading}
            />
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
