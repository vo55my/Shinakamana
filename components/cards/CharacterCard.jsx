import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function CharacterCard({ character, role, va }) {
  const img = character?.images?.jpg?.image_url;

  const cardVariants = {
    hidden: {
      opacity: 0,
      x: -20,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 25,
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

  const imageVariants = {
    hover: {
      scale: 1.1,
      rotate: 2,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
    >
      <Link href={`/character/${character.mal_id}`}>
        <div className="bg-[#0f0f1f] border border-[#543864] rounded-xl p-4 hover:border-[#FF6363] transition-all duration-300 cursor-pointer group">
          <div className="flex items-center space-x-4">
            <motion.div
              className="relative w-16 h-16 flex-shrink-0 rounded-full overflow-hidden border-2 border-[#FFBD69]"
              variants={imageVariants}
              whileHover="hover"
            >
              {img ? (
                <Image
                  src={img}
                  alt={character.name ?? "character"}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#543864] text-white/40 text-xs">
                  No Image
                </div>
              )}
            </motion.div>
            <div className="flex-1">
              <motion.h4
                className="text-white font-bold text-lg group-hover:text-[#FFBD69] transition-colors"
                whileHover={{ color: "#FFBD69" }}
              >
                {character.name ?? "Unknown"}
              </motion.h4>
              <p className="text-[#FFBD69] text-sm font-medium">
                {role ?? "Unknown role"}
              </p>
              {va && (
                <motion.p
                  className="text-white/60 text-xs mt-1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  VA: {va}
                </motion.p>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
