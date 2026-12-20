"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FiChevronLeft,
  FiChevronRight,
  FiMoreHorizontal,
} from "react-icons/fi";

export default function Pagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  loading = false,
}) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25,
      },
    },
  };

  const buttonVariants = {
    hover: {
      scale: 1.1,
      y: -2,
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

  const activeButtonVariants = {
    hover: {
      scale: 1.15,
      y: -2,
      transition: {
        type: "spring",
        stiffness: 500,
        damping: 10,
      },
    },
    tap: {
      scale: 0.95,
    },
  };

  const handlePageChange = (page) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    onPageChange(page);
  };

  if (!isClient) {
    return (
      <nav className="mt-8 flex justify-center">
        <div className="flex space-x-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="w-10 h-10 bg-[#543864]/50 rounded-lg animate-pulse"
            />
          ))}
        </div>
      </nav>
    );
  }

  if (totalPages <= 1) return null;

  const getVisiblePages = () => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const delta = 1;
    const range = [];
    const rangeWithDots = [1];
    let start = Math.max(2, currentPage - delta);
    let end = Math.min(totalPages - 1, currentPage + delta);

    if (currentPage - delta <= 2) end = Math.min(totalPages - 1, 4);
    if (currentPage + delta >= totalPages - 1)
      start = Math.max(2, totalPages - 3);

    for (let i = start; i <= end; i++) range.push(i);
    if (start > 2) rangeWithDots.push("...");
    rangeWithDots.push(...range);
    if (end < totalPages - 1) rangeWithDots.push("...");
    rangeWithDots.push(totalPages);

    return rangeWithDots;
  };

  const visiblePages = getVisiblePages();

  if (loading) {
    return (
      <nav className="mt-8 flex justify-center">
        <div className="flex space-x-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="w-10 h-10 bg-[#543864]/50 rounded-lg animate-pulse"
            />
          ))}
        </div>
      </nav>
    );
  }

  return (
    <nav
      className="mt-8 select-none"
      role="navigation"
      aria-label="Pagination Navigation"
    >
      <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
        {/* Page Info */}
        <motion.div
          className="text-white/70 text-sm font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          Page <span className="text-[#FFBD69] font-bold">{currentPage}</span>{" "}
          of <span className="text-[#FF6363] font-bold">{totalPages}</span>
        </motion.div>

        {/* Pagination Buttons */}
        <motion.ul
          className="flex items-center space-x-1 sm:space-x-2 flex-wrap justify-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Previous Button */}
          <motion.li variants={itemVariants}>
            <motion.button
              onClick={() =>
                currentPage > 1 && handlePageChange(currentPage - 1)
              }
              className={`flex items-center justify-center w-10 h-10 rounded-lg border transition-all duration-300 ${
                currentPage === 1
                  ? "cursor-not-allowed border-[#543864] text-white/30 bg-[#1a1a2f]"
                  : "border-[#543864] text-[#FFBD69] hover:bg-[#FF6363] hover:border-[#FF6363] hover:text-[#0f0f1f]"
              }`}
              disabled={currentPage === 1 || loading}
              aria-label="Previous Page"
              variants={buttonVariants}
              whileHover={currentPage !== 1 ? "hover" : {}}
              whileTap={currentPage !== 1 ? "tap" : {}}
            >
              <FiChevronLeft size={18} />
            </motion.button>
          </motion.li>

          {/* Page Numbers */}
          {visiblePages.map((pageNum, index) =>
            pageNum === "..." ? (
              <motion.li
                key={`dots-${index}`}
                className="flex items-center justify-center w-10 h-10 text-[#FFBD69]/60"
                aria-hidden="true"
                variants={itemVariants}
              >
                <FiMoreHorizontal size={18} />
              </motion.li>
            ) : (
              <motion.li key={pageNum} variants={itemVariants}>
                <motion.button
                  onClick={() => handlePageChange(pageNum)}
                  className={`flex items-center justify-center w-10 h-10 rounded-lg border font-medium transition-all duration-300 ${
                    pageNum === currentPage
                      ? "bg-gradient-to-br from-[#FF6363] to-[#FFBD69] border-transparent text-[#0f0f1f] shadow-lg shadow-[#FF6363]/25"
                      : "border-[#543864] text-white/80 hover:bg-[#543864] hover:border-[#543864] hover:text-white"
                  }`}
                  aria-label={`Page ${pageNum}`}
                  aria-current={pageNum === currentPage ? "page" : undefined}
                  disabled={loading}
                  variants={
                    pageNum === currentPage
                      ? activeButtonVariants
                      : buttonVariants
                  }
                  whileHover={pageNum === currentPage ? "hover" : "hover"}
                  whileTap={pageNum === currentPage ? "tap" : "tap"}
                >
                  {pageNum}
                </motion.button>
              </motion.li>
            ),
          )}

          {/* Next Button */}
          <motion.li variants={itemVariants}>
            <motion.button
              onClick={() =>
                currentPage < totalPages && handlePageChange(currentPage + 1)
              }
              className={`flex items-center justify-center w-10 h-10 rounded-lg border transition-all duration-300 ${
                currentPage === totalPages
                  ? "cursor-not-allowed border-[#543864] text-white/30 bg-[#1a1a2f]"
                  : "border-[#543864] text-[#FFBD69] hover:bg-[#FF6363] hover:border-[#FF6363] hover:text-[#0f0f1f]"
              }`}
              disabled={currentPage === totalPages || loading}
              aria-label="Next Page"
              variants={buttonVariants}
              whileHover={currentPage !== totalPages ? "hover" : {}}
              whileTap={currentPage !== totalPages ? "tap" : {}}
            >
              <FiChevronRight size={18} />
            </motion.button>
          </motion.li>
        </motion.ul>
      </div>

      {/* Quick Navigation Info */}
      <motion.div
        className="text-center mt-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <span className="text-white/60 text-xs">
          {totalPages > 1 ? `${totalPages} pages available` : "Single page"}
        </span>
      </motion.div>
    </nav>
  );
}
