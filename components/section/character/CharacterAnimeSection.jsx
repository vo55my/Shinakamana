import Image from "next/image";
import Link from "next/link";
import { FiPlay } from "react-icons/fi";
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

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
  hover: {
    y: -5,
    scale: 1.02,
    borderColor: "#FF6363",
    transition: { duration: 0.2 },
  },
};

const imageVariants = {
  hover: {
    scale: 1.1,
    transition: { duration: 0.3 },
  },
};

export default function CharacterAnimeSection({ animeography }) {
  if (!animeography || animeography.length === 0) {
    return null;
  }

  return (
    <motion.section
      className="py-12"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={sectionVariants}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          className="bg-[#1a1a2f] border border-[#543864] rounded-2xl p-6 md:p-8"
          variants={containerVariants}
        >
          <h3 className="text-2xl font-black text-white mb-6 flex items-center">
            <FiPlay className="text-[#FFBD69] mr-2" />
            ANIME APPEARANCES
          </h3>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            variants={containerVariants}
          >
            {animeography.map((anime, index) => (
              <motion.div
                key={anime.anime.mal_id}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover="hover"
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/anime/${anime.anime.mal_id}`} className="block">
                  <div className="bg-[#0f0f1f] border border-[#543864] rounded-xl p-4 hover:border-[#FF6363] transition-all duration-300 group h-full">
                    <div className="flex items-start space-x-4">
                      {/* Anime Image */}
                      <motion.div
                        className="relative w-16 h-20 flex-shrink-0 rounded overflow-hidden"
                        whileHover="hover"
                        variants={imageVariants}
                      >
                        {anime.anime.images?.jpg?.image_url ? (
                          <Image
                            src={anime.anime.images.jpg.image_url}
                            alt={anime.anime.title}
                            width={64}
                            height={80}
                            className="object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-16 h-20 flex items-center justify-center bg-[#543864] text-white/40 text-xs">
                            No Image
                          </div>
                        )}
                      </motion.div>

                      {/* Anime Info */}
                      <div className="flex-1 min-w-0">
                        <motion.h4
                          className="text-white font-bold text-sm leading-tight group-hover:text-[#FFBD69] transition-colors line-clamp-2"
                          whileHover={{ color: "#FFBD69" }}
                        >
                          {anime.anime.title}
                        </motion.h4>
                        <p className="text-[#FF6363] text-xs font-medium mt-1">
                          {anime.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
