import AnimeCard from "@/components/cards/AnimeCard";
import Pagination from "@/components/common/Pagination";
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
        <AnimatePresence mode="popLayout">
          {filteredData.map((anime, index) => (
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
    </>
  );
}
