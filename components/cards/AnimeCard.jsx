"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FiStar,
  FiEye,
  FiClock,
  FiPlus,
  FiCheck,
  FiInfo,
} from "react-icons/fi";
import { playlistHelpers } from "@/lib/playlistHelpers";
import toast from "react-hot-toast";

export default function AnimeCard({ anime, loading = false }) {
  const [imgError, setImgError] = useState(false);
  const [isInPlaylist, setIsInPlaylist] = useState(false);
  const [isPlaylistLoading, setIsPlaylistLoading] = useState(false);

  // Animation variants
  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 20,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 25,
        duration: 0.5,
      },
    },
    hover: {
      y: -5,
      scale: 1.02,
      transition: {
        type: "spring",
        stiffness: 400,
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

  // Check initial playlist state dengan async
  useEffect(() => {
    const checkPlaylistStatus = async () => {
      if (anime?.mal_id) {
        try {
          const inPlaylist = await playlistHelpers.isInPlaylist(anime.mal_id);
          setIsInPlaylist(inPlaylist);
        } catch (error) {
          toast.error("Failed to check playlist status");
        }
      }
    };

    checkPlaylistStatus();
  }, [anime]);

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
          toast.success(`"${anime.title}" added to playlist!`, {
            duration: 2000,
          });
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

  // Placeholder saat loading
  if (loading) {
    return (
      <motion.div
        className="group bg-midnight border border-plum rounded-xl overflow-hidden animate-pulse"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
          <div className="aspect-[3/4] bg-plum/50 relative">
          <div className="absolute bottom-3 left-3 w-16 h-6 bg-plum/70 rounded-full"></div>
          <div className="absolute top-3 right-3 w-12 h-6 bg-plum/70 rounded-full"></div>
          <div className="absolute top-3 left-3 w-8 h-8 bg-plum/70 rounded-full"></div>
        </div>
        <div className="p-4 space-y-3">
          <div className="h-5 bg-plum/50 rounded w-4/5"></div>
          <div className="h-4 bg-plum/50 rounded w-1/2"></div>
          <div className="flex justify-between">
            <div className="h-4 bg-plum/50 rounded w-1/2"></div>
            <div className="h-4 bg-plum/50 rounded w-12"></div>
          </div>
        </div>
      </motion.div>
    );
  }

  // Validasi data anime
  if (!anime) {
    return (
      <motion.div
        className="bg-midnight border border-plum rounded-xl p-6 text-center text-white/60 text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        Data anime tidak tersedia
      </motion.div>
    );
  }

  const {
    mal_id,
    images,
    title = "Untitled",
    type = "N/A",
    episodes,
    score,
    genres = [],
    members,
    rating,
  } = anime || {};

  // Pastikan image aman (fallback local image)
  const imgSrc =
    !imgError && images?.webp?.image_url
      ? images.webp.image_url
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
        prefetch={false}
        className="block group"
      >
        <div className="bg-midnight border border-plum rounded-xl overflow-hidden hover:border-coral transition-all duration-500 hover:shadow-2xl hover:shadow-coral/20 relative">
          {/* Image Container */}
          <div className="relative aspect-[3/4] overflow-hidden">
            <div className="relative w-full h-full">
              <Image
                src={imgSrc}
                alt={title}
                fill
                sizes="(max-width: 768px) 160px, 240px"
                className="object-cover"
                onError={() => setImgError(true)}
              />
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-night via-transparent to-transparent opacity-70"></div>

            {/* Score Badge - Responsive positioning */}
            {score && (
              <div className="absolute top-2 right-2 md:top-3 md:right-3 bg-coral text-night text-xs font-bold px-2 py-1 rounded-full flex items-center space-x-1">
                <FiStar className="text-amber text-xs md:text-sm" />
                <span className="text-xs">{score}</span>
              </div>
            )}

            {/* Type Badge */}
            <div className="absolute bottom-2 left-2 md:bottom-3 md:left-3 bg-plum/90 backdrop-blur-sm text-white text-xs font-medium px-2 py-1 rounded">
              {type}
            </div>

            {/* Add to Playlist Button - Responsive positioning */}
            <motion.button
              onClick={handleAddToPlaylist}
              disabled={isPlaylistLoading}
              className={`absolute top-2 left-2 md:top-3 md:left-3 p-1.5 md:p-2 rounded-full backdrop-blur-sm border transition-all duration-300 ${
                isInPlaylist
                  ? "bg-coral border-coral text-night"
                  : "bg-midnight/80 border-plum text-amber hover:bg-coral hover:border-coral hover:text-night"
              } ${isPlaylistLoading ? "opacity-50 cursor-not-allowed" : ""}`}
              aria-label={
                isInPlaylist ? "Remove from playlist" : "Add to playlist"
              }
              variants={buttonVariants}
              whileHover={!isPlaylistLoading ? "hover" : {}}
              whileTap={!isPlaylistLoading ? "tap" : {}}
            >
              {isPlaylistLoading ? (
                <div className="w-3 h-3 md:w-4 md:h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : isInPlaylist ? (
                <FiCheck className="text-xs md:text-sm" />
              ) : (
                <FiPlus className="text-xs md:text-sm" />
              )}
            </motion.button>

            {/* Playlist Status Indicator */}
            {isInPlaylist && !isPlaylistLoading && (
              <motion.div
                className="absolute bottom-2 right-2 md:bottom-3 md:right-3"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <div className="bg-coral text-night text-xs px-2 py-1 rounded-full flex items-center space-x-1">
                  <FiCheck className="text-xs" />
                  <span className="text-xs">In Playlist</span>
                </div>
              </motion.div>
            )}
          </div>

          {/* Content */}
          <div className="p-3 md:p-4">
            {/* Title */}
            <h3
              className="text-white font-bold text-sm mb-2 md:mb-3 line-clamp-2 group-hover:text-amber transition-colors duration-300 leading-tight"
              title={title}
            >
              {title}
            </h3>

            {/* Info Stats */}
            <div className="space-y-2">
              {/* Rating */}
              {rating && (
                <div className="flex items-center space-x-1 text-white/60 text-xs font-medium">
                  <FiInfo className="text-amber text-xs" />
                  <span>{rating}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-white/60 text-xs">
                {/* Episodes */}
                <div className="flex items-center space-x-1">
                  <FiClock className="text-coral text-xs" />
                  <span className="text-xs">{episodes ?? "?"} EP</span>
                </div>

                {/* Members */}
                {members && (
                  <div className="flex items-center space-x-1">
                    <FiEye className="text-amber text-xs" />
                    <span className="text-xs">
                      {(members / 1000).toFixed(0)}K
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Genres */}
            {Array.isArray(genres) && genres.length > 0 && (
              <div className="mt-2 md:mt-3 flex flex-wrap gap-1">
                {genres.slice(0, 2).map((genre) => (
                  <span
                    key={genre.mal_id}
                    className="px-1.5 py-0.5 md:px-2 md:py-1 bg-plum/50 border border-plum rounded text-white/70 text-xs"
                  >
                    {genre.name}
                  </span>
                ))}
                {genres.length > 2 && (
                  <span className="px-1.5 py-0.5 md:px-2 md:py-1 bg-plum/30 border border-plum rounded text-white/60 text-xs">
                    +{genres.length - 2}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Progress Bar (Optional - for ongoing series) */}
          <div className="absolute bottom-0 left-0 w-full h-0.5 md:h-1 bg-plum">
            <motion.div
              className="h-full bg-gradient-to-r from-coral to-amber"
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
