"use client";

import CharacterCard from "@/components/cards/CharacterCard";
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

export default function AnimeCharactersTab({
  characters,
  charactersLoading,
  charactersPagination,
  charactersPage,
  onPageChange,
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
            CHARACTERS & VOICE ACTORS
          </motion.h3>

          {charactersLoading ? (
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
              variants={containerVariants}
            >
              {Array.from({ length: 10 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="h-24 bg-[#543864]/40 rounded-xl"
                  variants={skeletonVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: i * 0.1 }}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
              variants={containerVariants}
            >
              <AnimatePresence mode="popLayout">
                {characters.map((ch, idx) => (
                  <motion.div
                    key={ch?.character?.mal_id ?? `ch-${idx}`}
                    variants={itemVariants}
                    layout
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    transition={{
                      duration: 0.4,
                      delay: idx * 0.05,
                      layout: { duration: 0.3 },
                    }}
                    whileHover={{
                      y: -5,
                      scale: 1.02,
                      transition: { duration: 0.2 },
                    }}
                  >
                    <CharacterCard
                      character={ch?.character}
                      role={ch?.role}
                      va={ch.voice_actors?.[0]?.person?.name}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {charactersPagination &&
            charactersPagination.last_visible_page > 1 && (
              <motion.div
                className="flex justify-center"
                variants={paginationVariants}
              >
                <Pagination
                  currentPage={charactersPage}
                  totalPages={charactersPagination.last_visible_page}
                  onPageChange={onPageChange}
                  loading={charactersLoading}
                />
              </motion.div>
            )}
        </motion.div>
      </div>
    </motion.section>
  );
}
