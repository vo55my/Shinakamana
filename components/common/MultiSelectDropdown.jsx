"use client";

import { useState, useRef, useEffect } from "react";
import { FiChevronDown, FiX, FiCheck } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

export default function MultiSelectDropdown({
  label,
  options = [],
  selectedValues = [],
  onChange,
  placeholder = "Select options...",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  // Hanya aktifkan interaktivitas di sisi client
  useEffect(() => {
    setMounted(true);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    if (!mounted) return;
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [mounted]);

  const toggleOption = (value) => {
    const newSelected = selectedValues.includes(value)
      ? selectedValues.filter((v) => v !== value)
      : [...selectedValues, value];

    onChange(newSelected);
  };

  const removeOption = (value, e) => {
    e.stopPropagation();
    const newSelected = selectedValues.filter((v) => v !== value);
    onChange(newSelected);
  };

  const clearAll = (e) => {
    e.stopPropagation();
    onChange([]);
  };

  const selectedLabels = selectedValues.map((value) => {
    const option = options.find((opt) => opt.value === value);
    return option ? option.label : value;
  });

  // Animation variants - konsisten dengan Dropdown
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
      <div className="w-full">
        <label className="block text-white/70 text-sm font-medium uppercase mb-2">
          {label}
        </label>
        <button
          disabled
          className="w-full px-4 py-3 bg-[#1a1a2f] border border-[#543864] text-white rounded-xl flex items-center justify-between"
        >
          <span className="text-white/50">{placeholder}</span>
          <FiChevronDown className="text-white/50" size={16} />
        </button>
      </div>
    );
  }

  return (
    <motion.div
      className="w-full"
      ref={dropdownRef}
      initial={false}
      animate={isOpen ? "open" : "closed"}
    >
      <label className="block text-white/70 text-sm font-medium uppercase mb-2">
        {label}
      </label>

      <div className="relative">
        {/* Trigger Button */}
        <motion.button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-4 py-3 bg-[#1a1a2f] border border-[#543864] text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF6363] focus:ring-opacity-50 flex items-center justify-between group hover:border-[#FF6363] transition-all duration-300"
          variants={buttonVariants}
          whileTap="tap"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
        >
          <div className="flex flex-wrap gap-1 flex-1 text-left">
            {selectedValues.length === 0 ? (
              <span className="text-white text-sm font-medium">
                {placeholder}
              </span>
            ) : (
              <>
                {selectedLabels.slice(0, 2).map((label, index) => (
                  <span
                    key={selectedValues[index]}
                    className="px-2 py-1 bg-[#543864] text-white text-xs rounded-full flex items-center group/tag"
                  >
                    {label}
                    {selectedLabels.length <= 2 && (
                      <FiX
                        className="ml-1 cursor-pointer hover:text-[#FF6363] transition-colors duration-200"
                        onClick={(e) => removeOption(selectedValues[index], e)}
                        size={12}
                      />
                    )}
                  </span>
                ))}
                {selectedValues.length > 2 && (
                  <motion.span
                    className="px-2 py-1 bg-[#543864] text-white text-xs rounded-full"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 500,
                      damping: 25,
                    }}
                  >
                    +{selectedValues.length - 2} more
                  </motion.span>
                )}
              </>
            )}
          </div>

          <div className="flex items-center space-x-2 ml-2">
            {selectedValues.length > 0 && (
              <FiX
                className="text-white/50 hover:text-[#FF6363] transition-colors duration-300"
                onClick={clearAll}
                size={16}
              />
            )}
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <FiChevronDown
                className="text-[#FFBD69] group-hover:text-[#FF6363] transition-colors duration-300"
                size={16}
              />
            </motion.div>
          </div>
        </motion.button>

        {/* Dropdown Menu */}
        <AnimatePresence>
          {isOpen && (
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
                <div className="flex justify-between items-center">
                  <span className="text-white font-bold text-sm tracking-wide uppercase">
                    {label}
                  </span>
                  {selectedValues.length > 0 && (
                    <motion.button
                      onClick={clearAll}
                      className="text-[#FF6363] text-sm font-medium"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Clear all
                    </motion.button>
                  )}
                </div>
                {selectedValues.length > 0 && (
                  <motion.div
                    className="flex flex-wrap gap-1 mt-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    {selectedLabels.map((label, index) => (
                      <span
                        key={selectedValues[index]}
                        className="px-2 py-1 bg-[#543864] text-white text-xs rounded-full flex items-center"
                      >
                        {label}
                        <FiX
                          className="ml-1 cursor-pointer hover:text-[#FF6363] transition-colors duration-200"
                          onClick={(e) =>
                            removeOption(selectedValues[index], e)
                          }
                          size={12}
                        />
                      </span>
                    ))}
                  </motion.div>
                )}
              </div>

              {/* Options List */}
              <div className="py-2">
                {options.map((option, index) => (
                  <label
                    key={option.value}
                    className="flex items-center px-4 py-3 hover:bg-[#543864] cursor-pointer transition-all duration-300 group"
                  >
                    <input
                      type="checkbox"
                      checked={selectedValues.includes(option.value)}
                      onChange={() => toggleOption(option.value)}
                      className="mr-3 text-[#FF6363] bg-[#1a1a2f] border-[#543864] rounded focus:ring-[#FF6363]"
                    />
                    <span className="text-white text-sm font-medium flex-1 group-hover:translate-x-1 transition-transform duration-300">
                      {option.label}
                    </span>
                    {selectedValues.includes(option.value) && (
                      <FiCheck className="text-[#FF6363] flex-shrink-0 ml-2" />
                    )}
                  </label>
                ))}
              </div>

              {/* Dropdown Footer */}
              <div className="px-4 py-2 border-t border-[#543864]">
                <div className="text-center">
                  <span className="text-white/40 text-xs">
                    {selectedValues.length} of {options.length} selected
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Backdrop Overlay - konsisten dengan Dropdown */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
