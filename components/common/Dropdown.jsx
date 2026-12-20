"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown, FiCheck } from "react-icons/fi";

export default function Dropdown({
  label,
  options = [],
  value,
  onChange,
  widthClassName = "w-full sm:w-60",
}) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  // Hanya aktifkan interaktivitas di sisi client
  useEffect(() => {
    setMounted(true);
  }, []);

  // Tutup dropdown saat klik di luar
  useEffect(() => {
    if (!mounted) return;
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [mounted]);

  const selectedOption = options.find((o) => o.value === value);
  const displayLabel = selectedOption?.label || "Select...";

  // Animation variants
  const dropdownVariants = {
    hidden: {
      opacity: 0,
      y: -10,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 30,
        duration: 0.3,
      },
    },
    exit: {
      opacity: 0,
      y: -10,
      scale: 0.95,
      transition: {
        duration: 0.2,
        ease: "easeIn",
      },
    },
  };

  const buttonVariants = {
    hover: {
      scale: 1.02,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
      },
    },
    tap: {
      scale: 0.98,
    },
  };

  // SSR-safe fallback
  if (!mounted) {
    return (
      <div className={`relative ${widthClassName}`}>
        <button
          disabled
          className="w-full flex items-center justify-between px-4 py-3 bg-[#1a1a2f] border border-[#543864] text-white/80 rounded-xl font-medium"
        >
          <span className="truncate">{displayLabel}</span>
          <FiChevronDown className="ml-2 flex-shrink-0" />
        </button>
      </div>
    );
  }

  return (
    <motion.div
      ref={dropdownRef}
      className={`relative ${widthClassName}`}
      initial={false}
      animate={open ? "open" : "closed"}
    >
      {/* Trigger Button */}
      <motion.button
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between px-4 py-3 bg-[#1a1a2f] border border-[#543864] text-white/80 rounded-xl font-medium hover:border-[#FF6363] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#FF6363] focus:ring-opacity-50 group"
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label} dropdown`}
        variants={buttonVariants}
        whileHover="hover"
        whileTap="tap"
      >
        <span className="truncate text-sm font-semibold group-hover:text-white transition-colors duration-300">
          {displayLabel}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <FiChevronDown
            className="ml-2 flex-shrink-0 transition-colors duration-300 text-[#FFBD69] group-hover:text-[#FF6363]"
            aria-hidden="true"
          />
        </motion.div>
      </motion.button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute left-0 right-0 mt-2 bg-[#1a1a2f] border border-[#543864] rounded-xl shadow-2xl shadow-[#FF6363]/10 backdrop-blur-sm z-50 max-h-60 overflow-y-auto overscroll-contain"
            role="listbox"
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Dropdown Header */}
            <div className="px-4 py-3 border-b border-[#543864]">
              <span className="text-white font-bold text-sm tracking-wide">
                {label}
              </span>
            </div>

            {/* Options List */}
            <div className="py-2">
              {options.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-4 py-3 text-left transition-all duration-300 group ${
                    value === opt.value
                      ? "bg-[#543864] text-[#FFBD69] font-semibold"
                      : "hover:bg-[#543864]/50 hover:text-white text-white/80"
                  }`}
                  type="button"
                  role="option"
                  aria-selected={value === opt.value}
                >
                  <span className="text-sm font-medium group-hover:translate-x-1 transition-transform duration-300">
                    {opt.label}
                  </span>

                  {value === opt.value && (
                    <FiCheck className="text-[#FF6363] flex-shrink-0 ml-2" />
                  )}
                </button>
              ))}
            </div>

            {/* Dropdown Footer */}
            <div className="px-4 py-2 border-t border-[#543864]">
              <div className="text-center">
                <span className="text-white/60 text-xs">
                  {options.length} options
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
            onClick={() => setOpen(false)}
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
