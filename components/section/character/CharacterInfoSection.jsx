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

const textVariants = {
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

const iconVariants = {
  hidden: { opacity: 0, scale: 0, rotate: -180 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      duration: 0.6,
      ease: "backOut",
    },
  },
  hover: {
    scale: 1.2,
    rotate: 5,
    transition: { duration: 0.2 },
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
              <motion.div
                className="relative w-full h-96 lg:h-[500px] rounded-xl overflow-hidden border-2 border-[#FFBD69] shadow-2xl"
                whileHover="hover"
              >
                {character.images?.jpg?.image_url ? (
                  <Image
                    src={character.images.jpg.image_url}
                    alt={character.name || "Character image"}
                    fill
                    sizes="(max-width: 1024px) 100vw, 320px"
                    className="object-cover"
                    priority
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#543864] text-white/40">
                    No Image
                  </div>
                )}
              </motion.div>
            </motion.div>

            {/* Right: Character Details */}
            <motion.div className="flex-1 space-y-6" variants={contentVariants}>
              {/* Name & Basic Info */}
              <motion.div variants={textVariants}>
                <motion.h2
                  className="text-3xl md:text-4xl font-black text-white mb-2"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  {character.name}
                </motion.h2>
                {character.name_kanji && (
                  <motion.p
                    className="text-lg text-white/60 mb-6 font-japanese"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    {character.name_kanji}
                  </motion.p>
                )}
              </motion.div>

              {/* About Section */}
              {character.about && (
                <div className="bg-[#0f0f1f] rounded-xl p-6 border border-[#543864]">
                  <motion.h3
                    className="text-xl font-black text-white mb-4 flex items-center"
                    variants={textVariants}
                  >
                    <motion.span variants={iconVariants} whileHover="hover">
                      <FiUser className="text-[#FF6363] mr-2" />
                    </motion.span>
                    ABOUT
                  </motion.h3>
                  <motion.div
                    className="text-white/80 leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    {character.about.split("\n").map(
                      (paragraph, index) =>
                        paragraph.trim() && (
                          <motion.p
                            key={index}
                            className="mb-4 last:mb-0"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7 + index * 0.1 }}
                          >
                            {paragraph}
                          </motion.p>
                        )
                    )}
                  </motion.div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
