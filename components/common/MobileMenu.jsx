"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiStar,
  FiSearch,
  FiCalendar,
  FiTrendingUp,
  FiPlay,
  FiTag,
  FiX,
} from "react-icons/fi";

export default function MobileMenu({ isOpen, setIsOpen }) {
  const menuItems = [
    {
      href: "/season",
      label: "SEASON",
      icon: FiStar,
      color: "from-[#FFBD69] to-[#FF6363]",
    },
    {
      href: "/popular",
      label: "POPULAR",
      icon: FiTrendingUp,
      color: "from-[#FF6363] to-[#FFBD69]",
    },
    {
      href: "/schedule",
      label: "SCHEDULE",
      icon: FiCalendar,
      color: "from-[#FFBD69] to-[#543864]",
    },
    {
      href: "/genre",
      label: "GENRE",
      icon: FiTag,
      color: "from-[#FF6363] to-[#543864]",
    },
    {
      href: "/search",
      label: "SEARCH",
      icon: FiSearch,
      color: "from-[#543864] to-[#FF6363]",
    },
  ];

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  // Animation variants
  const menuVariants = {
    closed: {
      x: "-100%",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 40,
        duration: 0.3,
      },
    },
    open: {
      x: 0,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 40,
        duration: 0.5,
      },
    },
  };

  const overlayVariants = {
    closed: {
      opacity: 0,
      transition: {
        duration: 0.2,
      },
    },
    open: {
      opacity: 1,
      transition: {
        duration: 0.3,
      },
    },
  };

  const itemVariants = {
    closed: {
      opacity: 0,
      x: -20,
      transition: {
        duration: 0.2,
      },
    },
    open: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 24,
      },
    },
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      y: -2,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
      },
    },
    tap: {
      scale: 0.95,
    },
  };

  return (
    <>
      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed top-0 left-0 h-full w-64 bg-[#0f0f1f] border-r border-[#FF6363]/30 z-40 md:hidden"
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
          >
            {/* Mobile Header */}
            <motion.div
              className="flex justify-between items-center px-4 py-4 border-b border-[#543864] bg-[#0f0f1f]"
              variants={itemVariants}
            >
              <Link
                href="/"
                onClick={handleLinkClick}
                className="flex items-center space-x-2"
              >
                <motion.span
                  className="bungee-font text-lg font-bold text-white tracking-wide"
                  whileHover={{ scale: 1.05 }}
                >
                  SHINAKAMANA
                </motion.span>
              </Link>
              <motion.button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-lg bg-[#1a1a2f] border border-[#543864] hover:border-[#FF6363] transition-colors duration-300"
                aria-label="Close menu"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                <motion.div
                  whileHover={{ rotate: 90 }}
                  transition={{ duration: 0.3 }}
                >
                  <FiX className="text-[#FFBD69] hover:text-[#FF6363] transition-colors duration-300" />
                </motion.div>
              </motion.button>
            </motion.div>

            {/* Mobile Menu Items */}
            <motion.div className="p-6 space-y-2" variants={itemVariants}>
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.href}
                  variants={itemVariants}
                  initial="closed"
                  animate="open"
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={item.href}
                    prefetch={false}
                    onClick={handleLinkClick}
                    className="group flex items-center space-x-4 p-4 rounded-xl bg-[#1a1a2f] border border-[#543864] hover:border-[#FF6363] transition-all duration-300"
                  >
                    <motion.div
                      className={`p-3 rounded-lg bg-gradient-to-r ${item.color} shadow-lg`}
                      whileHover={{
                        scale: 1.1,
                        rotate: 5,
                        transition: { type: "spring", stiffness: 400 },
                      }}
                    >
                      <item.icon className="text-white text-lg" />
                    </motion.div>
                    <div>
                      <motion.div
                        className="text-white font-bold text-md tracking-wide group-hover:text-[#FFBD69] transition-colors duration-300"
                        whileHover={{ x: 5 }}
                      >
                        {item.label}
                      </motion.div>
                      <div className="text-white/60 text-xs tracking-wide">
                        Explore {item.label.toLowerCase()} anime
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}

              {/* Mobile Playlist Button */}
              <motion.div
                className="pt-4"
                variants={itemVariants}
                initial="closed"
                animate="open"
                transition={{ delay: 0.6 }}
              >
                <motion.div
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                >
                  <Link
                    href="/playlist"
                    prefetch={false}
                    onClick={handleLinkClick}
                    className="group flex items-center justify-center space-x-2 p-3 rounded-lg bg-[#FF6363] hover:bg-[#FF6363]/90 text-white font-semibold transition-all duration-300 border-2 border-[#FFBD69]"
                  >
                    <motion.div
                      animate={{
                        rotate: [0, 10, 0],
                        transition: { duration: 2, repeat: Infinity },
                      }}
                    >
                      <FiPlay className="text-sm" />
                    </motion.div>
                    <span className="text-sm">My Playlist</span>
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/50 z-30 md:hidden"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
            variants={overlayVariants}
            initial="closed"
            animate="open"
            exit="closed"
          />
        )}
      </AnimatePresence>
    </>
  );
}
