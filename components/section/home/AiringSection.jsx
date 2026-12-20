"use client";

import AnimeCard from "@/components/cards/AnimeCard";
import EmptyState from "@/components/state/EmptyState";
import SectionHeader from "@/components/section/home/SectionHeader";
import LoadingSkeleton from "@/components/section/home/LoadingSkeleton";
import PrimaryButton from "@/components/buttons/PrimaryButton";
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
    <motion.div
      variants={buttonVariants}
      initial="initial"
      whileHover="hover"
      whileTap="tap"
    >
      <PrimaryButton onClick={onClick} icon={FiArrowRight}>
        View all
      </PrimaryButton>
    </motion.div>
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
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section header dengan aksi */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 sm:mb-12">
          <SectionHeader
            icon={<FiCalendar className="text-[#FFBD69] text-lg sm:text-xl" />}
            title="CURRENTLY AIRING"
            subtitle="Anime currently airing this season"
            color="#FF6363"
          />
          <ButtonSection onClick={onViewAll} />
        </div>

        {/* Anime cards grid */}
        <motion.div
          className="flex space-x-2 overflow-x-auto pb-4 sm:pb-6 md:grid md:grid-cols-5 sm:gap-4 md:overflow-visible md:space-x-0 scrollbar-hide"
          variants={containerVariants}
        >
          {airingLoading ? (
            <LoadingSkeleton count={5} type="card" />
          ) : airingError ? (
            <EmptyState
              icon={
                <FiCalendar className="text-[#FF6363] text-4xl mx-auto mb-4" />
              }
              title={airingError}
              description="Please try refreshing the page"
            />
          ) : airingAnime.length === 0 ? (
            <EmptyState
              icon={
                <FiCalendar className="text-[#FFBD69] text-4xl mx-auto mb-4" />
              }
              title="No currently airing anime found."
              description=""
            />
          ) : (
            airingAnime.slice(0, 5).map((anime, index) => (
              <motion.div
                key={anime.mal_id}
                variants={itemVariants}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="min-w-[200px] sm:min-w-[220px] md:min-w-0"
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
