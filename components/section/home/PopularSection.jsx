"use client";

import AnimeCard from "@/components/cards/AnimeCard";
import EmptyState from "@/components/state/EmptyState";
import SectionHeader from "@/components/section/home/SectionHeader";
import LoadingSkeleton from "@/components/section/home/LoadingSkeleton";
import { ButtonSection } from "@/components/section/home/AiringSection";
import { FiTrendingUp } from "react-icons/fi";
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

export default function PopularSection({
  popularAnime,
  popularLoading,
  popularError,
  onViewAll,
}) {
  return (
    <motion.section
      id="popular"
      className="py-16 sm:py-20 relative"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={containerVariants}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#1a1a2f]"></div>
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 sm:mb-12"
          variants={itemVariants}
        >
          <SectionHeader
            icon={
              <FiTrendingUp className="text-[#FF6363] text-lg sm:text-xl" />
            }
            title="POPULAR ANIME"
            subtitle="Top anime based on ratings and popularity"
            color="#FFBD69"
          />
          <ButtonSection onClick={onViewAll} />
        </motion.div>

        {/* Anime cards grid */}
        <motion.div
          className="flex space-x-4 sm:space-x-6 overflow-x-auto pb-4 sm:pb-6 md:grid md:grid-cols-5 md:gap-4 sm:gap-6 md:overflow-visible md:space-x-0 scrollbar-hide"
          variants={containerVariants}
        >
          {popularLoading ? (
            <LoadingSkeleton count={5} type="card" />
          ) : popularError ? (
            <motion.div variants={itemVariants}>
              <EmptyState
                icon={
                  <FiTrendingUp className="text-[#FF6363] text-4xl mx-auto mb-4" />
                }
                title={popularError}
                description="Please try refreshing the page"
              />
            </motion.div>
          ) : popularAnime.length === 0 ? (
            <motion.div variants={itemVariants}>
              <EmptyState
                icon={
                  <FiTrendingUp className="text-[#FFBD69] text-4xl mx-auto mb-4" />
                }
                title="No popular anime found."
                description=""
              />
            </motion.div>
          ) : (
            popularAnime.slice(0, 5).map((anime, index) => (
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
