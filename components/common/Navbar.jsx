import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import MobileMenu from "./MobileMenu";
import PrimaryButton from "@/components/buttons/PrimaryButton";
import {
  FiStar,
  FiSearch,
  FiCalendar,
  FiTrendingUp,
  FiPlay,
  FiTag,
} from "react-icons/fi";

export default function Navbar() {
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

  // Animation variants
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
      <nav className="bg-night fixed top-0 left-0 w-full z-50 py-3 border-b border-plum">
        <div className="h-0.5 bg-gradient-to-r from-coral via-amber to-plum opacity-0"></div>
        <div className="w-full px-4 md:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="font-bungee text-xl font-bold text-white opacity-0">
            SHINAKAMANA
          </div>
          <div className="hidden lg:flex space-x-1 absolute left-1/2 transform -translate-x-1/2 opacity-0">
            {menuItems.map((item) => (
              <div key={item.href} className="px-4 py-2">
                <div className="w-16 h-4 bg-transparent"></div>
              </div>
            ))}
          </div>
          <div className="hidden lg:flex opacity-0">
            <div className="px-4 py-2 bg-transparent rounded-lg">
              <div className="w-24 h-4 bg-transparent"></div>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 ${
          isScrolled
            ? "bg-night/95 border-b border-coral/30 shadow-lg backdrop-blur-sm"
            : "bg-night border-b border-plum"
        }`}
      >
        {/* Top Accent Line */}
        <div className="h-0.5 bg-gradient-to-r from-coral via-amber to-plum"></div>

        <div className="w-full px-4 md:px-6 lg:px-8 py-3 flex items-center justify-between">
          {/* Logo - Left */}
          <motion.div variants={logoVariants}>
            <Link href="/" className="group flex items-center space-x-2">
              <motion.span
                className="font-bungee text-xl font-bold text-white tracking-wide group-hover:text-amber transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                SHINAKAMANA
              </motion.span>
            </Link>
          </motion.div>

          {/* Center Navigation - Desktop */}
          <motion.div
            className="hidden lg:flex items-center space-x-1 absolute left-1/2 transform -translate-x-1/2"
            variants={navItemsVariants}
          >
            {menuItems.map((item) => (
              <motion.div
                key={item.href}
                variants={navItemVariants}
                whileHover="hover"
              >
                <Link
                  href={item.href}
                  prefetch={false}
                  className="group flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 hover:bg-midnight text-white/80 hover:text-white border border-transparent hover:border-coral/20"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <item.icon className="text-amber text-sm group-hover:text-coral transition-colors duration-300" />
                  </motion.div>
                  <span className="font-medium text-sm tracking-wide">
                    {item.label}
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* Right Side - Desktop */}
          <motion.div
            className="hidden lg:flex items-center space-x-3"
            variants={rightSectionVariants}
          >
            {/* Playlist Button */}
            <motion.div
              variants={playlistButtonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <PrimaryButton
                href="/playlist"
                icon={FiPlay}
                className="px-4 py-2 tracking-wide shadow-lg hover:shadow-coral/25"
              >
                MY PLAYLIST
              </PrimaryButton>
            </motion.div>
          </motion.div>

        </div>
      </nav>

      <MobileMenu />
    </>
  );
}
