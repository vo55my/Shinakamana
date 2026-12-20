"use client";

import AnimeCard from "@/components/cards/AnimeCard";
import { FiTrash2 } from "react-icons/fi";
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

const deleteButtonVariants = {
  hidden: { opacity: 0, scale: 0 },
  visible: {
    opacity: 0,
    scale: 1,
    transition: {
      duration: 0.3,
    },
  },
  hover: {
    opacity: 1,
    scale: 1.1,
    transition: {
      duration: 0.2,
    },
  },
};

export default function PlaylistGrid({
  playlist,
  onDeleteAnime,
  currentPage = 1,
  itemsPerPage = 25,
}) {
  if (playlist.length === 0) return null;

  // Calculate paginated data
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedPlaylist = playlist.slice(startIndex, endIndex);

  return (
    <>
      <motion.div
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        layout
      >
        <AnimatePresence mode="popLayout">
          {paginatedPlaylist.map((anime) => (
            <div key={anime.mal_id} className="relative group">
              <AnimeCard anime={anime} />

              {/* Delete Button Overlay */}
              <motion.button
                onClick={() => onDeleteAnime(anime)}
                className="absolute top-12 right-3 z-10 p-2 bg-[#FF6363] text-[#0f0f1f] rounded-full shadow-lg"
                variants={deleteButtonVariants}
                whileHover="hover"
                whileTap={{ scale: 0.9 }}
                aria-label={`Remove ${anime.title} from playlist`}
              >
                <FiTrash2 className="text-sm" />
              </motion.button>
            </div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
