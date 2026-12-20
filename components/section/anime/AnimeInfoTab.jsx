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

const streamingButtonVariants = {
  initial: { scale: 1 },
  hover: {
    scale: 1.1,
    transition: { duration: 0.2 },
  },
  tap: { scale: 0.95 },
};

const YOUTUBE_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

function getTrailerUrl(trailer) {
  if (
    typeof trailer?.youtube_id !== "string" ||
    !YOUTUBE_ID_PATTERN.test(trailer.youtube_id) ||
    trailer.privacy_status === "private"
  ) {
    return null;
  }

  return `https://www.youtube.com/watch?v=${trailer.youtube_id}`;
}

export default function AnimeInfoTab({
  anime,
  relations,
  isInPlaylist,
  isPlaylistLoading,
  onAddToPlaylist,
}) {
  const trailerUrl = getTrailerUrl(anime?.trailer);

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
            <div className="flex-shrink-0 w-full lg:w-80 space-y-6">
              {/* Main Image */}
              <div className="relative w-full h-96 lg:h-[420px] rounded-xl overflow-hidden border-2 border-[#543864]">
                {anime.images?.webp?.large_image_url ? (
                  <Image
                    src={anime.images.webp.large_image_url}
                    alt={anime.title || "Anime image"}
                    fill
                    sizes="(max-width: 1024px) 100vw, 320px"
                    className="object-cover"
                    priority={true}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#543864]/50 text-white/60">
                    No Image
                  </div>
                )}
              </div>

              {/* Trailer */}
              {trailerUrl && (
                <a
                  href={trailerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="strict-origin-when-cross-origin"
                  aria-label={`Watch ${anime.title || "anime"} trailer on YouTube`}
                  className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-amber bg-coral px-4 py-3 font-semibold text-night transition-colors hover:bg-[#ff5252] focus:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:ring-offset-night"
                >
                  <FiPlay aria-hidden="true" />
                  <span>Watch trailer</span>
                </a>
              )}

              {/* Add to Playlist Button */}
              <div className="flex justify-center mt-4">
                <button
                  onClick={onAddToPlaylist}
                  disabled={isPlaylistLoading}
                  className={`flex items-center w-full justify-center space-x-2 px-6 py-3 rounded-xl font-bold transition-all duration-300 ${
                    isInPlaylist
                      ? "bg-[#FF6363] text-[#0f0f1f] hover:bg-[#ff5252]"
                      : "bg-[#543864] text-white hover:bg-[#4a3157]"
                  } ${
                    isPlaylistLoading
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:scale-105"
                  }`}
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
                        <span>In playlist</span>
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
                        <span>Add to playlist</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </div>

            {/* Right: Details */}
            <motion.div className="flex-1 space-y-6" variants={contentVariants}>
              {/* Title & Basic Info */}
              <div>
                <h2 className="text-3xl md:text-4xl font-black text-white mb-2 leading-tight">
                  {anime.title}
                </h2>
                <div className="flex flex-wrap items-center gap-4 text-white/60 mb-4">
                  {anime.title_english && (
                    <span className="text-lg">{anime.title_english}</span>
                  )}
                  {anime.title_japanese && (
                    <span className="text-sm">({anime.title_japanese})</span>
                  )}
                  {anime.year && (
                    <span className="text-[#FFBD69] font-semibold">
                      ({anime.year})
                    </span>
                  )}
                </div>

                <AnimeStatsGrid anime={anime} />
              </div>

              {/* Synopsis */}
              {anime.synopsis && (
                <div className="bg-[#0f0f1f] rounded-xl p-6 border border-[#543864]">
                  <h3 className="text-xl font-black text-white mb-4 flex items-center">
                    <FiPlay className="text-[#FF6363] mr-2" />
                    SYNOPSIS
                  </h3>
                  <p className="text-white/80 leading-relaxed">
                    {anime.synopsis}
                  </p>
                </div>
              )}

              {/* Background */}
              {anime.background && (
                <div className="bg-[#0f0f1f] rounded-xl p-6 border border-[#543864]">
                  <h3 className="text-xl font-black text-white mb-4">
                    BACKGROUND
                  </h3>
                  <p className="text-white/80 leading-relaxed">
                    {anime.background}
                  </p>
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
            <h3 className="text-2xl font-black text-white mb-6 flex items-center">
              <FiCalendar className="text-[#FFBD69] mr-2" />
              ADDITIONAL INFORMATION
            </h3>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
            >
              {/* Basic Info */}
              <div className="space-y-3">
                <h4 className="text-[#FFBD69] font-bold text-lg">Basic info</h4>
                <InfoRow label="Type" value={anime.type} index={0} />
                <InfoRow label="Source" value={anime.source} index={1} />
                <InfoRow label="Status" value={anime.status} index={2} />
                <InfoRow label="Duration" value={anime.duration} index={3} />
                <InfoRow label="Rating" value={anime.rating} index={4} />
              </div>

              {/* Broadcast Info */}
              <div className="space-y-3">
                <h4 className="text-[#FFBD69] font-bold text-lg">Broadcast</h4>
                <InfoRow label="Aired" value={anime.aired?.string} index={5} />
                <InfoRow
                  label="Broadcast"
                  value={anime.broadcast?.string}
                  index={6}
                />
                <InfoRow label="Season" value={anime.season} index={7} />
                <InfoRow label="Year" value={anime.year} index={8} />
              </div>

              {/* Production */}
              <div className="space-y-3">
                <h4 className="text-[#FFBD69] font-bold text-lg">Production</h4>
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
              </div>
            </motion.div>

            {/* Streaming Platforms */}
            {anime.streaming?.length > 0 && (
              <div className="mt-8">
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
              </div>
            )}

            {/* Theme Songs */}
            {anime.theme && (
              <div className="mt-8 grid md:grid-cols-2 gap-6">
                {anime.theme.openings?.length > 0 && (
                  <div>
                    <h4 className="text-[#FFBD69] font-bold text-lg mb-3">
                      OPENING THEMES
                    </h4>
                    <ul className="space-y-2">
                      {anime.theme.openings.map((op, i) => (
                        <li key={i} className="text-white/80 text-sm">
                          {op}
                        </li>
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
                        <li key={i} className="text-white/80 text-sm">
                          {ed}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Relations */}
            {relations.length > 0 && (
              <div className="mt-8">
                <h4 className="text-[#FFBD69] font-bold text-lg mb-4">
                  RELATIONS
                </h4>
                <div className="space-y-3">
                  {relations.map((rel, i) => (
                    <div
                      key={i}
                      className="bg-[#0f0f1f] rounded-lg p-4 border border-[#543864]"
                    >
                      <span className="text-[#FF6363] font-semibold">
                        {rel.relation}:
                      </span>
                      <span className="text-white/80 ml-2">
                        {(rel.entry || []).map((e) => e.name).join(", ")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
