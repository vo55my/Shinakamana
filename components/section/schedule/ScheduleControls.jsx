"use client";

import Dropdown from "@/components/common/Dropdown";
import ResultInfo from "@/components/info/ResultInfo";
import { FiTv } from "react-icons/fi";
import { motion } from "framer-motion";

// Day mapping untuk display
const dayMap = {
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
};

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

const iconVariants = {
  hidden: { opacity: 0, scale: 0, rotate: -180 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      duration: 0.5,
      ease: "backOut",
    },
  },
  hover: {
    scale: 1.2,
    rotate: 5,
    transition: { duration: 0.2 },
  },
};

export default function ScheduleControls({
  selectedDay = "monday",
  page = 1,
  totalItems = 0,
  dataLength = 0,
  onDayChange,
}) {
  // Info jumlah data
  const perPage = 25;
  const startIndex = (page - 1) * perPage + 1;
  const endIndex = startIndex + dataLength - 1;

  return (
    <motion.section
      className="py-8 bg-[#0f0f1f]"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
          variants={itemVariants}
        >
          {/* Day Selector */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <motion.div
              className="flex items-center space-x-3"
              variants={itemVariants}
            >
              <motion.div variants={iconVariants} whileHover="hover">
                <FiTv className="text-[#FF6363] text-lg" />
              </motion.div>
              <Dropdown
                label="SELECT DAY"
                options={[
                  { value: "monday", label: "Monday" },
                  { value: "tuesday", label: "Tuesday" },
                  { value: "wednesday", label: "Wednesday" },
                  { value: "thursday", label: "Thursday" },
                  { value: "friday", label: "Friday" },
                  { value: "saturday", label: "Saturday" },
                  { value: "sunday", label: "Sunday" },
                ]}
                value={selectedDay}
                onChange={onDayChange}
              />
            </motion.div>
          </div>

          {/* Results Info */}
          <motion.div variants={itemVariants} transition={{ delay: 0.2 }}>
            <ResultInfo
              startIndex={startIndex}
              endIndex={endIndex}
              totalItems={totalItems}
              extra={`Airing on ${dayMap[selectedDay]}`}
            />
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
