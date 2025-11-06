import AnimeCard from "@/components/cards/AnimeCard";
import Pagination from "@/components/common/Pagination";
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

export default function SeasonResultGrid({
  filteredData,
  pagination,
  page,
  onPageChange,
  loading,
}) {
  return (
    <>
      {/* Anime Cards Grid */}
      <motion.div
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        key={`grid-${page}`}
      >
        {filteredData.map((anime, index) => (
          <AnimeCard key={anime.mal_id} anime={anime} />
        ))}
      </motion.div>

      {/* Pagination */}
      {pagination && pagination.last_visible_page > 1 && (
        <div className="flex justify-center mt-12">
          <Pagination
            currentPage={page}
            totalPages={pagination.last_visible_page}
            onPageChange={onPageChange}
            loading={loading}
          />
        </div>
      )}
    </>
  );
}
