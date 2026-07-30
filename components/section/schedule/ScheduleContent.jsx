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
          <AnimeCard key={i} loading />
        ))}
      </motion.div>
    );
  }

  if (error) {
    return (
      <EmptyState
        icon={<FiClock className="text-[#FF6363] text-4xl mx-auto mb-4" />}
        title="Failed to load anime schedule."
        description="Please try refreshing the page or select a different day"
      />
    );
  }

  if (processedData.length === 0) {
    return (
      <EmptyState
        icon={<FiClock className="text-[#FFBD69] text-4xl mx-auto mb-4" />}
        title={`No anime scheduled for ${dayMap[selectedDay]}.`}
        description="Try selecting a different day or check back later for updates."
      />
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
            {processedData.map((anime) => (
              <AnimeCard key={anime.mal_id} anime={anime} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Pagination */}
        {pagination && pagination.last_visible_page > 1 && (
          <Pagination
            currentPage={page}
            totalPages={pagination.last_visible_page}
            onPageChange={onPageChange}
            loading={loading}
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
}
