"use client";

import AnimeCard from "@/components/cards/AnimeCard";
import EmptyState from "@/components/state/EmptyState";
import SectionHeader from "@/components/section/home/SectionHeader";
import LoadingSkeleton from "@/components/section/home/LoadingSkeleton";
import { FiCalendar, FiArrowRight } from "react-icons/fi";
import { motion } from "framer-motion";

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

const buttonVariants = {
  initial: { scale: 1 },
  hover: {
    scale: 1.05,
    transition: { duration: 0.2 },
  },
  tap: { scale: 0.95 },
};

export function ButtonSection({ onClick }) {
  return (
    <motion.button
      onClick={onClick}
      className="group flex items-center space-x-2 px-4 sm:px-6 py-2 sm:py-3 bg-[#1a1a2f] border border-[#543864] hover:border-[#FF6363] text-white font-semibold rounded-lg sm:rounded-xl transition-all duration-300 hover:bg-[#FF6363] hover:scale-105 text-sm sm:text-base"
      variants={buttonVariants}
      initial="initial"
      whileHover="hover"
      whileTap="tap"
    >
      <span>VIEW ALL</span>
      <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
    </motion.button>
  );
}

export default function AiringSection({
  airingAnime,
  airingLoading,
  airingError,
  onViewAll,
}) {
  return (
    <motion.section
      id="airing"
      className="py-16 sm:py-20 relative"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={containerVariants}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[#0f0f1f]"></div>
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section header dengan aksi */}
        <motion.div
          className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 sm:mb-12"
          variants={itemVariants}
        >
          <SectionHeader
            icon={<FiCalendar className="text-[#FFBD69] text-lg sm:text-xl" />}
            title="CURRENTLY AIRING"
            subtitle="Anime currently airing this season"
            color="#FF6363"
          />
          <ButtonSection onClick={onViewAll} />
        </motion.div>

        {/* Anime cards grid */}
        <motion.div
          className="flex space-x-4 sm:space-x-6 overflow-x-auto pb-4 sm:pb-6 md:grid md:grid-cols-5 md:gap-4 sm:gap-6 md:overflow-visible md:space-x-0 scrollbar-hide"
          variants={containerVariants}
        >
          {airingLoading ? (
            <LoadingSkeleton count={5} type="card" />
          ) : airingError ? (
            <motion.div variants={itemVariants}>
              <EmptyState
                icon={
                  <FiCalendar className="text-[#FF6363] text-4xl mx-auto mb-4" />
                }
                title={airingError}
                description="Please try refreshing the page"
              />
            </motion.div>
          ) : airingAnime.length === 0 ? (
            <motion.div variants={itemVariants}>
              <EmptyState
                icon={
                  <FiCalendar className="text-[#FFBD69] text-4xl mx-auto mb-4" />
                }
                title="No currently airing anime found."
                description=""
              />
            </motion.div>
          ) : (
            airingAnime.slice(0, 5).map((anime, index) => (
              <motion.div
                key={anime.mal_id}
                variants={itemVariants}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <AnimeCard anime={anime} />
              </motion.div>
            ))
          )}
        </motion.div>
      </div>
    </motion.section>
  );
}
