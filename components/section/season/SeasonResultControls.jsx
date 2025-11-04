import Dropdown from "@/components/common/Dropdown";
import ResultInfo from "@/components/info/ResultInfo";
import { FiPlay, FiFilter } from "react-icons/fi";
import { motion } from "framer-motion";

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

const seasonBadgeVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: "backOut",
    },
  },
  hover: {
    scale: 1.05,
    backgroundColor: "rgba(84, 56, 100, 0.3)",
    transition: { duration: 0.2 },
  },
};

export default function SeasonResultControls({
  params = { year: "", season: "", filter: "tv" },
  onFilterChange,
  startIndex = 0,
  endIndex = 0,
  totalItems = 0,
}) {
  const { year = "", season = "", filter = "tv" } = params || {};

  return (
    <motion.section
      className="py-8 bg-[#0f0f1f]"
      initial="hidden"
      animate="visible" // Ganti dari whileInView ke animate
      variants={containerVariants}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8"
          variants={itemVariants}
        >
          {/* Main Filters */}
          <div className="flex flex-wrap sm:flex-row gap-4 justify-center lg:justify-start">
            <motion.div
              className="flex items-center space-x-3"
              variants={itemVariants}
            >
              <FiPlay className="text-[#FFBD69] text-lg" />
              <Dropdown
                label="TYPE"
                options={[
                  { value: "tv", label: "TV Series" },
                  { value: "movie", label: "Movies" },
                ]}
                value={filter}
                onChange={onFilterChange || (() => {})}
              />
            </motion.div>

            <motion.div
              className="flex items-center space-x-3"
              variants={itemVariants}
              transition={{ delay: 0.1 }}
            >
              <FiFilter className="text-[#FF6363] text-lg" />
              <motion.div
                className="px-4 py-3 bg-[#1a1a2f] border border-[#543864] text-white rounded-xl min-w-[140px]"
                variants={seasonBadgeVariants}
                initial="hidden"
                animate="visible" // Ganti dari whileInView ke animate
                whileHover="hover"
              >
                <div className="capitalize font-semibold">
                  {season} {year}
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Results Info */}
          <motion.div variants={itemVariants} transition={{ delay: 0.2 }}>
            <ResultInfo
              startIndex={startIndex}
              endIndex={endIndex}
              totalItems={totalItems}
              extra={`${season} ${year} • ${filter.toUpperCase()} Series`}
            />
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
