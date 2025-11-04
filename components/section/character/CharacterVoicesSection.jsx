import Image from "next/image";
import { RiUserVoiceFill } from "react-icons/ri";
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
  hidden: { opacity: 0, x: -20, scale: 0.9 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
  hover: {
    x: 5,
    scale: 1.02,
    borderColor: "#FF6363",
    transition: { duration: 0.2 },
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "backOut",
    },
  },
  hover: {
    scale: 1.1,
    rotate: 2,
    transition: { duration: 0.3 },
  },
};

export default function CharacterVoicesSection({ voices }) {
  if (!voices || voices.length === 0) {
    return null;
  }

  return (
    <motion.section
      className="pb-12"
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
            <RiUserVoiceFill className="text-[#FFBD69] mr-2" />
            VOICE ACTORS
          </h3>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
            variants={containerVariants}
          >
            {voices.map((voice, index) => (
              <motion.div
                key={voice.person.mal_id}
                className="bg-[#0f0f1f] border border-[#543864] rounded-xl p-4 hover:border-[#FF6363] transition-all duration-300"
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover="hover"
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-center space-x-4">
                  {/* Voice Actor Image */}
                  <motion.div
                    className="relative w-16 h-16 flex-shrink-0 rounded-full overflow-hidden border-2 border-[#FFBD69]"
                    variants={imageVariants}
                    whileHover="hover"
                  >
                    {voice.person.images?.jpg?.image_url ? (
                      <Image
                        src={voice.person.images.jpg.image_url}
                        alt={voice.person.name}
                        width={64}
                        height={64}
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-16 h-16 flex items-center justify-center bg-[#543864] text-white/40 text-xs">
                        No Image
                      </div>
                    )}
                  </motion.div>

                  {/* Voice Actor Info */}
                  <div className="flex-1">
                    <motion.h4
                      className="text-white font-bold text-lg"
                      whileHover={{ color: "#FFBD69" }}
                    >
                      {voice.person.name}
                    </motion.h4>
                    <p className="text-[#FFBD69] text-sm font-medium">
                      {voice.language}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
