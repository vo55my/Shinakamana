"use client";

import Image from "next/image";
import { FiUser } from "react-icons/fi";
import { motion } from "framer-motion";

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

export default function CharacterInfoSection({ character }) {
  return (
    <motion.section
      className="pt-12"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="bg-[#1a1a2f] border border-[#543864] rounded-2xl p-6 md:p-8">
          {/* Hero Section */}
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left: Character Image */}
            <motion.div
              className="flex-shrink-0 w-full lg:w-80 space-y-6"
              variants={imageVariants}
            >
              <div className="relative w-full h-96 lg:h-[500px] rounded-xl overflow-hidden border-2 border-[#FFBD69] shadow-2xl">
                {character.images?.webp?.image_url ? (
                  <Image
                    src={character.images.webp.image_url}
                    alt={character.name || "Character image"}
                    fill
                    sizes="(max-width: 1024px) 100vw, 320px"
                    className="object-cover"
                    priority={true}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#543864] text-white/60">
                    No Image
                  </div>
                )}
              </div>
            </motion.div>

            {/* Right: Character Details */}
            <motion.div className="flex-1 space-y-6" variants={contentVariants}>
              {/* Name & Basic Info */}
              <h2 className="text-3xl md:text-4xl font-black text-white mb-2">
                {character.name}
              </h2>

              {/* Nickname Section */}
              {character.nicknames && character.nicknames.length > 0 && (
                <div className="mb-2">
                  <p className="text-lg text-[#FFBD69] font-medium">
                    Also known as:{" "}
                    <span className="text-white/80">
                      {Array.isArray(character.nicknames)
                        ? character.nicknames.join(", ")
                        : character.nicknames}
                    </span>
                  </p>
                </div>
              )}

              {character.name_kanji && (
                <p className="text-lg text-white/60 mb-6 font-japanese">
                  {character.name_kanji}
                </p>
              )}

              {/* About Section */}
              {character.about && (
                <div className="bg-[#0f0f1f] rounded-xl p-6 border border-[#543864]">
                  <h3 className="text-xl font-black text-white mb-4 flex items-center">
                    <FiUser className="text-[#FF6363] mr-2" />
                    ABOUT
                  </h3>
                  <div className="text-white/80 leading-relaxed">
                    {character.about.split("\n").map(
                      (paragraph, index) =>
                        paragraph.trim() && (
                          <p key={index} className="mb-4 last:mb-0">
                            {paragraph}
                          </p>
                        ),
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
