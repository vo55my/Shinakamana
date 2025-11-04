"use client";

import Image from "next/image";
import Link from "next/link";
import InfoRow from "./InfoRow";
import AnimeStatsGrid from "./AnimeStatsGrid";
import { FiPlay, FiCalendar, FiCheck, FiPlus } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

// Variants untuk animasi
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.8,
      staggerChildren: 0.2,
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

const imageVariants = {
  hidden: { opacity: 0, scale: 0.8, x: -50 },
  visible: {
    opacity: 1,
    scale: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
  hover: {
    scale: 1.02,
    transition: { duration: 0.3 },
  },
};

const contentVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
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

const cardVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
  hover: {
    scale: 1.02,
    borderColor: "#FF6363",
    transition: { duration: 0.3 },
  },
};

const streamingButtonVariants = {
  initial: { scale: 1 },
  hover: {
    scale: 1.1,
    transition: { duration: 0.2 },
  },
  tap: { scale: 0.95 },
};

export default function AnimeInfoTab({
  anime,
  relations,
  isInPlaylist,
  isPlaylistLoading,
  onAddToPlaylist,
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
          className="bg-[#1a1a2f] border border-[#543864] rounded-2xl overflow-hidden"
          variants={containerVariants}
        >
          {/* Hero Section */}
          <div className="flex flex-col lg:flex-row gap-8 p-6 md:p-8">
            {/* Left: Image & Trailer */}
            <motion.div
              className="flex-shrink-0 w-full lg:w-80 space-y-6"
              variants={imageVariants}
            >
              {/* Main Image */}
              <motion.div
                className="relative w-full h-96 lg:h-[420px] rounded-xl overflow-hidden border-2 border-[#543864]"
                whileHover="hover"
              >
                {anime.images?.jpg?.large_image_url ? (
                  <Image
                    src={anime.images.jpg.large_image_url}
                    alt={anime.title || "Anime image"}
                    fill
                    sizes="(max-width: 1024px) 100vw, 320px"
                    className="object-cover"
                    priority
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#543864]/50 text-white/40">
                    No Image
                  </div>
                )}
              </motion.div>

              {/* Trailer */}
              {anime.trailer?.embed_url && (
                <motion.div
                  className="aspect-video w-full rounded-xl overflow-hidden border border-[#543864]"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <iframe
                    src={anime.trailer.embed_url}
                    title={`${anime.title} - Trailer`}
                    className="w-full h-full"
                    allowFullScreen
                  />
                </motion.div>
              )}

              {/* Add to Playlist Button */}
              <div className="flex justify-center mt-4">
                <motion.button
                  onClick={onAddToPlaylist}
                  disabled={isPlaylistLoading}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-bold transition-all duration-300 ${
                    isInPlaylist
                      ? "bg-[#FF6363] text-white hover:bg-[#ff5252]"
                      : "bg-[#543864] text-white hover:bg-[#4a3157]"
                  } ${
                    isPlaylistLoading
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:scale-105"
                  }`}
                  variants={buttonVariants}
                  whileHover={!isPlaylistLoading ? "hover" : {}}
                  whileTap={!isPlaylistLoading ? "tap" : {}}
                >
                  <AnimatePresence mode="wait">
                    {isPlaylistLoading ? (
                      <motion.div
                        key="loading"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"
                      />
                    ) : isInPlaylist ? (
                      <motion.div
                        key="checked"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        className="flex items-center space-x-2"
                      >
                        <FiCheck className="text-lg" />
                        <span>In Playlist</span>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="plus"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        className="flex items-center space-x-2"
                      >
                        <FiPlus className="text-lg" />
                        <span>Add to Playlist</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>
            </motion.div>

            {/* Right: Details */}
            <motion.div className="flex-1 space-y-6" variants={contentVariants}>
              {/* Title & Basic Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <h2 className="text-3xl md:text-4xl font-black text-white mb-2 leading-tight">
                  {anime.title}
                </h2>
                <div className="flex flex-wrap items-center gap-4 text-white/60 mb-4">
                  {anime.title_english && (
                    <motion.span
                      className="text-lg"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      {anime.title_english}
                    </motion.span>
                  )}
                  {anime.title_japanese && (
                    <motion.span
                      className="text-sm"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 }}
                    >
                      ({anime.title_japanese})
                    </motion.span>
                  )}
                  {anime.year && (
                    <motion.span
                      className="text-[#FFBD69] font-semibold"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.7 }}
                    >
                      ({anime.year})
                    </motion.span>
                  )}
                </div>

                <AnimeStatsGrid anime={anime} />
              </motion.div>

              {/* Synopsis */}
              {anime.synopsis && (
                <div className="bg-[#0f0f1f] rounded-xl p-6 border border-[#543864]">
                  <h3 className="text-xl font-black text-white mb-4 flex items-center">
                    <FiPlay className="text-[#FF6363] mr-2" />
                    SYNOPSIS
                  </h3>
                  <motion.p
                    className="text-white/80 leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                  >
                    {anime.synopsis}
                  </motion.p>
                </div>
              )}

              {/* Background */}
              {anime.background && (
                <div className="bg-[#0f0f1f] rounded-xl p-6 border border-[#543864]">
                  <h3 className="text-xl font-black text-white mb-4">
                    BACKGROUND
                  </h3>
                  <motion.p
                    className="text-white/80 leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9 }}
                  >
                    {anime.background}
                  </motion.p>
                </div>
              )}
            </motion.div>
          </div>

          {/* Additional Information */}
          <motion.div
            className="border-t border-[#543864] p-6 md:p-8"
            variants={sectionVariants}
            transition={{ delay: 0.3 }}
          >
            <motion.h3
              className="text-2xl font-black text-white mb-6 flex items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <FiCalendar className="text-[#FFBD69] mr-2" />
              ADDITIONAL INFORMATION
            </motion.h3>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
            >
              {/* Basic Info */}
              <motion.div className="space-y-3" variants={cardVariants}>
                <h4 className="text-[#FFBD69] font-bold text-lg">BASIC INFO</h4>
                <InfoRow label="Type" value={anime.type} index={0} />
                <InfoRow label="Source" value={anime.source} index={1} />
                <InfoRow label="Status" value={anime.status} index={2} />
                <InfoRow label="Duration" value={anime.duration} index={3} />
                <InfoRow label="Rating" value={anime.rating} index={4} />
              </motion.div>

              {/* Broadcast Info */}
              <motion.div
                className="space-y-3"
                variants={cardVariants}
                transition={{ delay: 0.1 }}
              >
                <h4 className="text-[#FFBD69] font-bold text-lg">BROADCAST</h4>
                <InfoRow label="Aired" value={anime.aired?.string} index={5} />
                <InfoRow
                  label="Broadcast"
                  value={anime.broadcast?.string}
                  index={6}
                />
                <InfoRow label="Season" value={anime.season} index={7} />
                <InfoRow label="Year" value={anime.year} index={8} />
              </motion.div>

              {/* Production */}
              <motion.div
                className="space-y-3"
                variants={cardVariants}
                transition={{ delay: 0.2 }}
              >
                <h4 className="text-[#FFBD69] font-bold text-lg">PRODUCTION</h4>
                <InfoRow
                  label="Studios"
                  value={anime.studios?.map((s) => s.name).join(", ")}
                  index={9}
                />
                <InfoRow
                  label="Producers"
                  value={anime.producers?.map((p) => p.name).join(", ")}
                  index={10}
                />
                <InfoRow
                  label="Licensors"
                  value={anime.licensors?.map((l) => l.name).join(", ")}
                  index={11}
                />
                <InfoRow
                  label="Genres"
                  value={anime.genres?.map((g) => g.name).join(", ")}
                  index={12}
                />
                <InfoRow
                  label="Themes"
                  value={anime.themes?.map((t) => t.name).join(", ")}
                  index={13}
                />
              </motion.div>
            </motion.div>

            {/* Streaming Platforms */}
            {anime.streaming?.length > 0 && (
              <motion.div
                className="mt-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <h4 className="text-[#FFBD69] font-bold text-lg mb-4">
                  STREAMING PLATFORMS
                </h4>
                <div className="flex flex-wrap gap-3">
                  {anime.streaming.map((s, i) => (
                    <motion.div
                      key={s.url ?? i}
                      whileHover="hover"
                      whileTap="tap"
                      variants={streamingButtonVariants}
                    >
                      <Link
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-gradient-to-r from-[#FF6363] to-[#FFBD69] text-[#0f0f1f] font-bold px-4 py-2 rounded-lg transition-all duration-300 border-2 border-transparent block"
                      >
                        {s.name}
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Theme Songs */}
            {anime.theme && (
              <motion.div
                className="mt-8 grid md:grid-cols-2 gap-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                {anime.theme.openings?.length > 0 && (
                  <div>
                    <h4 className="text-[#FFBD69] font-bold text-lg mb-3">
                      OPENING THEMES
                    </h4>
                    <ul className="space-y-2">
                      {anime.theme.openings.map((op, i) => (
                        <motion.li
                          key={i}
                          className="text-white/80 text-sm"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.8 + i * 0.1 }}
                        >
                          🎵 {op}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                )}
                {anime.theme.endings?.length > 0 && (
                  <div>
                    <h4 className="text-[#FFBD69] font-bold text-lg mb-3">
                      ENDING THEMES
                    </h4>
                    <ul className="space-y-2">
                      {anime.theme.endings.map((ed, i) => (
                        <motion.li
                          key={i}
                          className="text-white/80 text-sm"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.9 + i * 0.1 }}
                        >
                          🎵 {ed}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.div>
            )}

            {/* Relations */}
            {relations.length > 0 && (
              <motion.div
                className="mt-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 }}
              >
                <h4 className="text-[#FFBD69] font-bold text-lg mb-4">
                  RELATIONS
                </h4>
                <div className="space-y-3">
                  {relations.map((rel, i) => (
                    <motion.div
                      key={i}
                      className="bg-[#0f0f1f] rounded-lg p-4 border border-[#543864]"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.1 + i * 0.1 }}
                      whileHover={{
                        borderColor: "#FF6363",
                        transition: { duration: 0.2 },
                      }}
                    >
                      <span className="text-[#FF6363] font-semibold">
                        {rel.relation}:
                      </span>
                      <span className="text-white/80 ml-2">
                        {(rel.entry || []).map((e) => e.name).join(", ")}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
