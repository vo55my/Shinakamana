import Dropdown from "@/components/common/Dropdown";
import ResultInfo from "@/components/info/ResultInfo";
import { FiPlay } from "react-icons/fi";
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
            <div className="flex items-center space-x-3">
              <FiPlay className="text-[#FFBD69] text-lg" />
              <Dropdown
                label="Type"
                options={[
                  { value: "tv", label: "TV Series" },
                  { value: "movie", label: "Movies" },
                  { value: "ova", label: "OVA" },
                  { value: "ona", label: "ONA" },
                  { value: "special", label: "Specials" },
                  { value: "tv_special", label: "TV Specials" },
                ]}
                value={filter}
                onChange={onFilterChange || (() => {})}
              />
            </div>
          </div>

          {/* Results Info */}
          <ResultInfo
            startIndex={startIndex}
            endIndex={endIndex}
            totalItems={totalItems}
            extra={`${season} ${year} • ${filter.toUpperCase().replace('_', ' ')} Series`}
          />
        </motion.div>
      </div>
    </motion.section>
  );
}
