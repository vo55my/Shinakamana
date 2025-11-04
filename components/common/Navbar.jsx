"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import MobileMenu from "./MobileMenu";
import {
  FiMenu,
  FiStar,
  FiSearch,
  FiCalendar,
  FiTrendingUp,
  FiPlay,
  FiTag,
} from "react-icons/fi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Animation variants
  const accentLineVariants = {
    hidden: { scaleX: 0 },
    visible: {
      scaleX: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        delay: 0.1,
      },
    },
  };

  const logoVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 24,
        delay: 0.2,
      },
    },
  };

  const navItemsVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const navItemVariants = {
    hidden: {
      opacity: 0,
      y: -10,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 24,
      },
    },
    hover: {
      y: -2,
      scale: 1.05,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
      },
    },
  };

  const rightSectionVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 24,
        delay: 0.6,
      },
    },
  };

  const mobileButtonVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.4,
      },
    },
    hover: {
      scale: 1.1,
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

  const playlistButtonVariants = {
    hover: {
      scale: 1.05,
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

  // Menu items data
  const menuItems = [
    { href: "/season", label: "SEASON", icon: FiStar },
    { href: "/popular", label: "POPULAR", icon: FiTrendingUp },
    { href: "/schedule", label: "SCHEDULE", icon: FiCalendar },
    { href: "/genre", label: "GENRE", icon: FiTag },
    { href: "/search", label: "SEARCH", icon: FiSearch },
  ];

  // Skeleton untuk SSR - hanya menampilkan struktur tanpa konten
  if (!isMounted) {
    return (
      <nav className="bg-[#0f0f1f] fixed top-0 left-0 w-full z-50 py-3 border-b border-[#543864]">
        <div className="h-0.5 bg-gradient-to-r from-[#FF6363] via-[#FFBD69] to-[#543864] opacity-0"></div>
        <div className="w-full px-4 md:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="bungee-font text-xl font-bold text-white opacity-0">
            SHINAKAMANA
          </div>
          <div className="hidden md:flex space-x-1 absolute left-1/2 transform -translate-x-1/2 opacity-0">
            {menuItems.map((item, index) => (
              <div key={item.href} className="px-4 py-2">
                <div className="w-16 h-4 bg-transparent"></div>
              </div>
            ))}
          </div>
          <div className="hidden md:flex opacity-0">
            <div className="px-4 py-2 bg-transparent rounded-lg">
              <div className="w-24 h-4 bg-transparent"></div>
            </div>
          </div>
          <button className="md:hidden p-2 rounded-lg bg-[#1a1a2f] border border-[#543864] opacity-0">
            <div className="w-5 h-5 bg-transparent"></div>
          </button>
        </div>
      </nav>
    );
  }

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 ${
        isScrolled
          ? "bg-[#0f0f1f]/95 border-b border-[#FF6363]/30 shadow-lg backdrop-blur-sm"
          : "bg-[#0f0f1f] border-b border-[#543864]"
      }`}
    >
      {/* Top Accent Line */}
      <motion.div
        className="h-0.5 bg-gradient-to-r from-[#FF6363] via-[#FFBD69] to-[#543864]"
        variants={accentLineVariants}
      />

      <div className="w-full px-4 md:px-6 lg:px-8 py-3 flex items-center justify-between">
        {/* Logo - Left */}
        <motion.div variants={logoVariants}>
          <Link href="/" className="group flex items-center space-x-2">
            <motion.span
              className="bungee-font text-xl font-bold text-white tracking-wide group-hover:text-[#FFBD69] transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              SHINAKAMANA
            </motion.span>
          </Link>
        </motion.div>

        {/* Center Navigation - Desktop */}
        <motion.div
          className="hidden md:flex items-center space-x-1 absolute left-1/2 transform -translate-x-1/2"
          variants={navItemsVariants}
        >
          {menuItems.map((item, index) => (
            <motion.div
              key={item.href}
              variants={navItemVariants}
              whileHover="hover"
            >
              <Link
                href={item.href}
                prefetch={false}
                className="group flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 hover:bg-[#1a1a2f] text-white/80 hover:text-white border border-transparent hover:border-[#FF6363]/20"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <item.icon className="text-[#FFBD69] text-sm group-hover:text-[#FF6363] transition-colors duration-300" />
                </motion.div>
                <motion.span
                  className="font-medium text-sm tracking-wide"
                  whileHover={{ scale: 1.1 }}
                >
                  {item.label}
                </motion.span>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Right Side - Desktop */}
        <motion.div
          className="hidden md:flex items-center space-x-3"
          variants={rightSectionVariants}
        >
          {/* Playlist Button */}
          <motion.div
            variants={playlistButtonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            <Link href="/playlist" prefetch={false} className="group relative">
              <motion.div
                className="bg-[#FF6363] hover:bg-[#FF6363]/90 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-300 border-2 border-[#FFBD69] shadow-lg hover:shadow-[#FF6363]/25 flex items-center space-x-2"
                whileHover={{
                  scale: 1.05,
                  transition: { type: "spring", stiffness: 400 },
                }}
              >
                <motion.div
                  animate={{
                    rotate: [0, 10, 0],
                    transition: { duration: 2, repeat: Infinity },
                  }}
                >
                  <FiPlay className="text-xs" />
                </motion.div>
                <span className="text-sm tracking-wide">MY PLAYLIST</span>
              </motion.div>
            </Link>
          </motion.div>
        </motion.div>

        {/* Mobile Menu Button */}
        <motion.button
          className="md:hidden group p-2 rounded-lg bg-[#1a1a2f] border border-[#543864] hover:border-[#FF6363] transition-colors duration-300"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          variants={mobileButtonVariants}
          whileHover="hover"
          whileTap="tap"
        >
          <motion.div
            animate={{ rotate: isOpen ? 90 : 0 }}
            transition={{ duration: 0.3, type: "spring" }}
          >
            <FiMenu className="text-[#FFBD69] text-lg group-hover:text-[#FF6363] transition-colors duration-300" />
          </motion.div>
        </motion.button>
      </div>

      {/* Mobile Menu Component */}
      <MobileMenu isOpen={isOpen} setIsOpen={setIsOpen} />
    </nav>
  );
}
