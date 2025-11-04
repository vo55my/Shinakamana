"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiStar, FiEye, FiClock, FiPlus, FiCheck } from "react-icons/fi";
import { playlistHelpers } from "@/lib/playlistHelpers";
import toast from "react-hot-toast";

export default function RankCard({
  anime,
  index = 0,
  page = 1,
  perPage = 20,
  loading = false,
}) {
  const [isClient, setIsClient] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [isInPlaylist, setIsInPlaylist] = useState(false);
  const [isPlaylistLoading, setIsPlaylistLoading] = useState(false);

  // Animation variants
  const cardVariants = {
    hidden: {
      opacity: 0,
      x: -50,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 25,
        duration: 0.6,
      },
    },
    hover: {
      x: 5,
      scale: 1.01,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
      },
    },
  };

  const rankVariants = {
    hover: {
      scale: 1.1,
      transition: {
        type: "spring",
        stiffness: 500,
        damping: 10,
      },
    },
  };

  const buttonVariants = {
    hover: {
      scale: 1.1,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
      },
    },
    tap: {
      scale: 0.9,
    },
  };

  // Hindari mismatch antara SSR & CSR
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Check initial playlist state dengan async
  useEffect(() => {
    const checkPlaylistStatus = async () => {
      if (isClient && anime?.mal_id) {
        try {
          const inPlaylist = await playlistHelpers.isInPlaylist(anime.mal_id);
          setIsInPlaylist(inPlaylist);
        } catch (error) {
          toast.error("Gagal memeriksa status playlist");
        }
      }
    };

    checkPlaylistStatus();
  }, [isClient, anime]);

  // Handle add to playlist dengan async
  const handleAddToPlaylist = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (isPlaylistLoading || !anime) return;

    setIsPlaylistLoading(true);

    try {
      if (isInPlaylist) {
        // Remove from playlist
        const success = await playlistHelpers.removeFromPlaylist(anime.mal_id);
        if (success) {
          setIsInPlaylist(false);
          toast.success(`"${anime.title}" removed from playlist`, {
            duration: 2000,
          });
        } else {
          toast.error("Failed to remove from playlist");
        }
      } else {
        // Add to playlist
        const success = await playlistHelpers.addToPlaylist(anime);
        if (success) {
          setIsInPlaylist(true);
          toast.success(`"${anime.title}" added to playlist!`);
        } else {
          toast.error("Failed to add to playlist - storage might be full");
        }
      }
    } catch (error) {
      toast.error("Playlist operation failed");
    } finally {
      setIsPlaylistLoading(false);
    }
  };

  if (!isClient) {
    return (
      <motion.div
        className="flex items-center bg-[#1a1a2f] border border-[#543864] rounded-xl h-28 sm:h-32 overflow-hidden animate-pulse"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="w-16 h-full bg-[#543864]/50 flex items-center justify-center text-white/40"></div>
        <div className="w-20 sm:w-24 h-full bg-[#543864]/50" />
        <div className="p-4 flex-1 space-y-2">
          <div className="h-5 bg-[#543864]/50 rounded w-3/4"></div>
          <div className="h-4 bg-[#543864]/50 rounded w-1/2"></div>
          <div className="h-4 bg-[#543864]/50 rounded w-2/3"></div>
        </div>
      </motion.div>
    );
  }

  if (loading) {
    return (
      <motion.div
        className="flex items-center bg-[#1a1a2f] border border-[#543864] rounded-xl h-28 sm:h-32 overflow-hidden animate-pulse"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="w-16 h-full bg-[#543864]/50 flex items-center justify-center text-white/40"></div>
        <div className="w-20 sm:w-24 h-full bg-[#543864]/50" />
        <div className="p-4 flex-1 space-y-2">
          <div className="h-5 bg-[#543864]/50 rounded w-3/4"></div>
          <div className="h-4 bg-[#543864]/50 rounded w-1/2"></div>
          <div className="h-4 bg-[#543864]/50 rounded w-2/3"></div>
        </div>
      </motion.div>
    );
  }

  // Perhitungan rank di client agar tidak bentrok antara SSR dan CSR
  const rank = (page - 1) * perPage + (index + 1);
  const { mal_id, images, title, type, episodes, score, genres, members } =
    anime || {};
  const imgSrc =
    !imgError && images?.jpg?.image_url
      ? images.jpg.image_url
      : "/no-image.jpg";

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
    >
      <Link
        href={`/anime/${mal_id}`}
        aria-label={`View details for ${title}`}
        className="block group"
        prefetch={false}
      >
        <div className="flex items-center bg-[#1a1a2f] border border-[#543864] rounded-xl hover:border-[#FF6363] transition-all duration-500 hover:shadow-xl hover:shadow-[#FF6363]/10 overflow-hidden h-28 sm:h-32 relative">
          {/* Rank Number */}
          <motion.div
            className={`flex items-center justify-center w-16 h-full font-bold text-lg sm:text-xl transition-colors duration-300 ${
              rank <= 3
                ? "bg-gradient-to-b from-[#FF6363] to-[#FFBD69] text-[#0f0f1f]"
                : "bg-[#543864] text-white"
            }`}
            variants={rankVariants}
            whileHover="hover"
          >
            #{rank}
          </motion.div>

          {/* Image Container */}
          <div className="relative w-20 sm:w-24 h-full flex-shrink-0">
            <Image
              src={imgSrc}
              alt={title || "Anime image"}
              fill
              sizes="96px"
              className="object-cover"
              onError={() => setImgError(true)}
              loading="lazy"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f1f] via-transparent to-transparent opacity-60"></div>

            {/* Add to Playlist Button */}
            <motion.button
              onClick={handleAddToPlaylist}
              disabled={isPlaylistLoading}
              className={`absolute top-2 left-2 p-1.5 rounded-full backdrop-blur-sm border transition-all duration-300 ${
                isInPlaylist
                  ? "bg-[#FF6363] border-[#FF6363] text-white"
                  : "bg-[#1a1a2f]/80 border-[#543864] text-[#FFBD69] hover:bg-[#FF6363] hover:border-[#FF6363] hover:text-white"
              } ${isPlaylistLoading ? "opacity-50 cursor-not-allowed" : ""}`}
              aria-label={
                isInPlaylist ? "Remove from playlist" : "Add to playlist"
              }
              variants={buttonVariants}
              whileHover={!isPlaylistLoading ? "hover" : {}}
              whileTap={!isPlaylistLoading ? "tap" : {}}
            >
              {isPlaylistLoading ? (
                <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : isInPlaylist ? (
                <FiCheck className="text-xs" />
              ) : (
                <FiPlus className="text-xs" />
              )}
            </motion.button>

            {/* Playlist Status Badge */}
            {isInPlaylist && !isPlaylistLoading && (
              <motion.div
                className="absolute bottom-2 right-2"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <div className="bg-[#FF6363] text-white text-xs px-1.5 py-0.5 rounded-full">
                  <FiCheck className="inline mr-1" />
                  <span className="text-xs">Saved</span>
                </div>
              </motion.div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 p-3 sm:p-4 overflow-hidden">
            {/* Title */}
            <motion.h3
              className="text-white font-bold text-sm sm:text-base mb-1 line-clamp-1 group-hover:text-[#FFBD69] transition-colors duration-300"
              whileHover={{ color: "#FFBD69" }}
            >
              {title}
            </motion.h3>

            {/* Info Stats */}
            <div className="flex items-center space-x-4 mb-2">
              {/* Score */}
              {score && (
                <motion.div
                  className="flex items-center space-x-1 text-white/80"
                  whileHover={{ scale: 1.05 }}
                >
                  <FiStar className="text-[#FFBD69] text-xs" />
                  <span className="text-xs">{score}</span>
                </motion.div>
              )}

              {/* Episodes */}
              <motion.div
                className="flex items-center space-x-1 text-white/80"
                whileHover={{ scale: 1.05 }}
              >
                <FiClock className="text-[#FF6363] text-xs" />
                <span className="text-xs">{episodes ?? "?"} EP</span>
              </motion.div>

              {/* Members */}
              {members && (
                <motion.div
                  className="flex items-center space-x-1 text-white/80"
                  whileHover={{ scale: 1.05 }}
                >
                  <FiEye className="text-[#543864] text-xs" />
                  <span className="text-xs">
                    {(members / 1000).toFixed(0)}K
                  </span>
                </motion.div>
              )}
            </div>

            {/* Type & Genres */}
            <div className="flex items-center space-x-2">
              {/* Type Badge */}
              {type && (
                <motion.span
                  className="px-2 py-1 bg-[#543864] border border-[#543864] rounded text-white/70 text-xs"
                  whileHover={{ scale: 1.05 }}
                >
                  {type}
                </motion.span>
              )}

              {/* Genres */}
              {genres?.length > 0 && (
                <motion.span
                  className="text-white/60 text-xs truncate"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {genres
                    .slice(0, 2)
                    .map((g) => g.name)
                    .join(", ")}
                  {genres.length > 2 && ` +${genres.length - 2}`}
                </motion.span>
              )}
            </div>

            {/* Playlist Status Text (for mobile) */}
            {isInPlaylist && (
              <motion.div
                className="mt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <span className="text-[#FF6363] text-xs font-semibold flex items-center">
                  <FiCheck className="mr-1" />
                  In Your Playlist
                </span>
              </motion.div>
            )}
          </div>

          {/* Progress Bar (Optional) */}
          <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#543864]">
            <motion.div
              className="h-full bg-gradient-to-r from-[#FF6363] to-[#FFBD69]"
              initial={{ width: 0 }}
              animate={{ width: episodes ? "100%" : "0%" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            ></motion.div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
