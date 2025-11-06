import Dropdown from "@/components/common/Dropdown";
import ResultInfo from "@/components/info/ResultInfo";
import { FiPlay, FiFilter, FiCalendar, FiSearch } from "react-icons/fi";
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

const cardVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export default function SeasonControls({
  activeType = "tv",
  activeSeason = "now",
  onTypeChange,
  onSeasonChange,
  startIndex = 0,
  endIndex = 0,
  totalItems = 0,
  season = "winter",
  year = new Date().getFullYear().toString(),
  onSeasonSelect,
  onYearChange,
  onSearchSeason,
}) {
  return (
    <motion.section
      className="py-8 bg-[#0f0f1f]"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8"
          variants={itemVariants}
        >
          {/* Main Filters */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <div className="flex items-center space-x-3">
              <FiPlay className="text-[#FFBD69] text-lg" />
              <Dropdown
                label="TYPE"
                options={[
                  { value: "tv", label: "TV Series" },
                  { value: "movie", label: "Movies" },
                ]}
                value={activeType}
                onChange={onTypeChange || (() => {})}
              />
            </div>

            <div className="flex items-center space-x-3">
              <FiFilter className="text-[#FF6363] text-lg" />
              <Dropdown
                label="SEASON"
                options={[
                  { value: "now", label: "Currently Airing" },
                  { value: "upcoming", label: "Upcoming" },
                ]}
                value={activeSeason}
                onChange={onSeasonChange || (() => {})}
              />
            </div>
          </div>

          {/* Results Info */}
          <div>
            <ResultInfo
              startIndex={startIndex}
              endIndex={endIndex}
              totalItems={totalItems}
              extra={`${
                activeSeason === "now" ? "Currently Airing" : "Upcoming"
              } ${activeType.toUpperCase()} Series`}
            />
          </div>
        </motion.div>

        {/* Manual Season Search */}
        <motion.div
          className="bg-[#1a1a2f] border border-[#543864] rounded-2xl p-6"
          variants={cardVariants}
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <motion.div
              className="flex items-center space-x-3"
              variants={itemVariants}
            >
              <FiCalendar className="text-[#FFBD69] text-xl" />
              <h3 className="text-white font-bold text-lg">
                SEARCH SPECIFIC SEASON
              </h3>
            </motion.div>

            <div className="flex flex-wrap sm:flex-row gap-3">
              <div className="flex items-center space-x-3">
                <Dropdown
                  label="SEASON"
                  options={[
                    { value: "winter", label: "Winter" },
                    { value: "spring", label: "Spring" },
                    { value: "summer", label: "Summer" },
                    { value: "fall", label: "Fall" },
                  ]}
                  value={season}
                  onChange={onSeasonSelect || (() => {})}
                />
              </div>

              <motion.div
                className="flex items-center space-x-3"
                variants={itemVariants}
                transition={{ delay: 0.1 }}
              >
                <input
                  type="number"
                  min="1917"
                  max={new Date().getFullYear() + 1}
                  value={year}
                  onChange={(e) =>
                    onYearChange ? onYearChange(e.target.value) : {}
                  }
                  className="px-4 py-3 bg-[#1a1a2f] border border-[#543864] text-white rounded-xl focus:outline-none focus:border-[#FF6363] placeholder-white/40 w-32"
                  placeholder="Year"
                />
              </motion.div>

              <button
                onClick={onSearchSeason || (() => {})}
                className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-[#FF6363] to-[#FFBD69] text-[#0f0f1f] font-bold rounded-xl transition-all duration-300 hover:scale-105 border-2 border-transparent"
              >
                <FiSearch size={18} />
                <span>SEARCH</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
