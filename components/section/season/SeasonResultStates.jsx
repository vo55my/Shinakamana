import { FiCalendar } from "react-icons/fi";
import AnimeCard from "@/components/cards/AnimeCard";
import EmptyState from "@/components/state/EmptyState";
import SeasonResultGrid from "./SeasonResultGrid";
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

const errorVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export default function SeasonResultStates({
  loading,
  error,
  filteredData,
  params,
  pagination,
  page,
  onPageChange,
}) {
  // Loading state
  if (loading) {
    return (
      <motion.div
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 animate-pulse"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <AnimatePresence>
          {Array.from({ length: 10 }).map((_, i) => (
            <motion.div
              key={i}
              variants={skeletonVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: i * 0.1 }}
            >
              <AnimeCard loading />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    );
  }

  // Error state
  if (error) {
    return (
      <motion.div variants={errorVariants} initial="hidden" animate="visible">
        <EmptyState
          icon={<FiCalendar className="text-[#FF6363] text-4xl mx-auto mb-4" />}
          title={error}
          description="Please try refreshing the page or adjusting your filters"
        />
      </motion.div>
    );
  }

  // Empty state
  if (filteredData.length === 0) {
    return (
      <motion.div variants={errorVariants} initial="hidden" animate="visible">
        <EmptyState
          icon={<FiCalendar className="text-[#FFBD69] text-4xl mx-auto mb-4" />}
          title={`No anime found for ${params.season} ${params.year}.`}
          description="Try searching for a different season or year."
        />
      </motion.div>
    );
  }

  // Success state - menampilkan grid anime
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={`content-${params.season}-${params.year}-${params.filter}-${page}`}
        initial="hidden"
        animate="visible"
        exit="hidden"
        variants={containerVariants}
      >
        <SeasonResultGrid
          filteredData={filteredData}
          pagination={pagination}
          page={page}
          onPageChange={onPageChange}
          loading={loading}
        />
      </motion.div>
    </AnimatePresence>
  );
}
