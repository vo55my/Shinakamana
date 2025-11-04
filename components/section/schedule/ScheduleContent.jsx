"use client";

import { uniqueByMalId } from "@/lib/uniqueHelpers";
import AnimeCard from "@/components/cards/AnimeCard";
import Pagination from "@/components/common/Pagination";
import EmptyState from "@/components/state/EmptyState";
import { FiClock } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

// Day mapping untuk display
const dayMap = {
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
};

const filterByBroadcast = (animeList) => {
  if (!Array.isArray(animeList)) return [];
  return animeList.filter(
    (anime) =>
      anime.broadcast?.string &&
      anime.broadcast.string.toLowerCase() !== "unknown"
  );
};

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
  hidden: { opacity: 0, y: 30, scale: 0.9 },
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

const emptyStateVariants = {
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

export default function ScheduleContent({
  data,
  pagination,
  loading,
  error,
  selectedDay,
  page,
  onPageChange,
}) {
  // Process data untuk ditampilkan
  const processedData = uniqueByMalId(filterByBroadcast(data));

  if (loading) {
    return (
      <motion.div
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6"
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
            <AnimeCard loading />
          </motion.div>
        ))}
      </motion.div>
    );
  }

  if (error) {
    return (
      <motion.div
        variants={emptyStateVariants}
        initial="hidden"
        animate="visible"
      >
        <EmptyState
          icon={<FiClock className="text-[#FF6363] text-4xl mx-auto mb-4" />}
          title={error}
          description="Please try refreshing the page or select a different day"
        />
      </motion.div>
    );
  }

  if (processedData.length === 0) {
    return (
      <motion.div
        variants={emptyStateVariants}
        initial="hidden"
        animate="visible"
      >
        <EmptyState
          icon={<FiClock className="text-[#FFBD69] text-4xl mx-auto mb-4" />}
          title={`No anime scheduled for ${dayMap[selectedDay]}.`}
          description="Try selecting a different day or check back later for updates."
        />
      </motion.div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={`schedule-${selectedDay}-${page}`}
        initial="hidden"
        animate="visible"
        exit="hidden"
        variants={containerVariants}
      >
        {/* Anime Cards Grid */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6"
          variants={containerVariants}
        >
          <AnimatePresence mode="popLayout">
            {processedData.map((anime, index) => (
              <motion.div
                key={anime.mal_id}
                variants={itemVariants}
                layout
                initial="hidden"
                animate="visible"
                exit="hidden"
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                  layout: { duration: 0.3 },
                }}
                whileHover={{
                  y: -5,
                  scale: 1.02,
                  transition: { duration: 0.2 },
                }}
              >
                <AnimeCard anime={anime} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Pagination */}
        {pagination && pagination.last_visible_page > 1 && (
          <motion.div
            className="flex justify-center mt-12"
            variants={paginationVariants}
            initial="hidden"
            animate="visible"
          >
            <Pagination
              currentPage={page}
              totalPages={pagination.last_visible_page}
              onPageChange={onPageChange}
              loading={loading}
            />
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
