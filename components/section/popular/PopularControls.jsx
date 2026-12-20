"use client";

import Dropdown from "@/components/common/Dropdown";
import ResultInfo from "@/components/info/ResultInfo";
import { FiPlay, FiFilter, FiStar } from "react-icons/fi";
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
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export default function PopularControls({
  activeTab = "tv",
  activeFilter = "bypopularity",
  activeRating = "all",
  activePage = 1,
  totalItems = 0,
  onTabChange,
  onFilterChange,
  onRatingChange,
}) {
  // Hitung info jumlah data
  const perPage = 25;
  const startIndex = (activePage - 1) * perPage + 1;
  const endIndex = Math.min(startIndex + perPage - 1, totalItems);

  // Tentukan label untuk filter
  const getFilterLabel = (filter) => {
    switch (filter) {
      case "bypopularity":
        return "popularity";
      case "all":
        return "all";
      default:
        return filter;
    }
  };

  const filterLabel = getFilterLabel(activeFilter);

  return (
    <motion.section
      className="py-8 bg-[#0f0f1f]"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
          variants={itemVariants}
        >
          {/* Dropdown Filters */}
          <div className="grid w-full min-w-0 grid-cols-3 gap-4">
            <motion.div
              className="flex min-w-0 items-center gap-3"
              variants={itemVariants}
            >
              <FiPlay className="text-[#FFBD69] text-lg" />
              <Dropdown
                label="Type"
                options={[
                  { value: "tv", label: "TV Series" },
                  { value: "movie", label: "Movies" },
                ]}
                value={activeTab}
                onChange={onTabChange}
                widthClassName="min-w-0 flex-1"
              />
            </motion.div>

            <motion.div
              className="flex min-w-0 items-center gap-3"
              variants={itemVariants}
              transition={{ delay: 0.1 }}
            >
              <FiFilter className="text-[#FF6363] text-lg" />
              <Dropdown
                label="Filter"
                options={[
                  { value: "all", label: "All Filter" },
                  { value: "bypopularity", label: "Most Popular" },
                  { value: "airing", label: "Currently Airing" },
                  { value: "upcoming", label: "Upcoming" },
                  { value: "favorite", label: "Most Favorited" },
                ]}
                value={activeFilter}
                onChange={onFilterChange}
                widthClassName="w-full min-w-0"
              />
            </motion.div>

            {/* Tambahkan Dropdown Rating */}
            <motion.div
              className="flex min-w-0 items-center justify-end gap-2"
              variants={itemVariants}
              transition={{ delay: 0.2 }}
            >
              <FiStar className="text-[#6366F1] text-lg" />
              <Dropdown
                label="Rating"
                options={[
                  { value: "all", label: "All Ratings" },
                  { value: "g", label: "G - All Ages" },
                  { value: "pg", label: "PG - Children" },
                  { value: "pg13", label: "PG-13 - Teens 13 or older" },
                  { value: "r17", label: "R - 17+" },
                  { value: "r", label: "R+ - Mild Nudity" },
                  { value: "rx", label: "Rx - Hentai" },
                ]}
                value={activeRating}
                onChange={onRatingChange}
                widthClassName="w-full min-w-0"
              />
            </motion.div>
          </div>

          {/* Results Info */}
          <ResultInfo
            className="shrink-0"
            startIndex={startIndex}
            endIndex={endIndex}
            totalItems={totalItems}
            extra={`Sorted by ${filterLabel}`}
          />
        </motion.div>
      </div>
    </motion.section>
  );
}
