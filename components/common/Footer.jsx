"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FiHeart,
  FiStar,
  FiTrendingUp,
  FiCalendar,
  FiSearch,
  FiTag,
  FiUser,
} from "react-icons/fi";

export default function Footer() {
  const [year, setYear] = useState("");
  const [isLoved, setIsLoved] = useState(false);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const handleLoveClick = () => {
    setIsLoved(!isLoved);
  };

  // Animation variants
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20,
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
  };

  // Menu items data
  const menuItems = [
    { href: "/season", label: "Season", icon: FiStar },
    { href: "/popular", label: "Popular", icon: FiTrendingUp },
    { href: "/schedule", label: "Schedule", icon: FiCalendar },
    { href: "/genre", label: "Genre", icon: FiTag },
    { href: "/search", label: "Search", icon: FiSearch },
    {
      href: "https://dhaifullahhilmy.vercel.app/",
      label: "Meet the Dev",
      icon: FiUser,
      target: "_blank",
    },
  ];

  return (
    <footer className="bg-[#0f0f1f] border-t border-[#543864]">
      {/* Top Accent Line */}
      <div className="h-0.5 bg-gradient-to-r from-[#FF6363] via-[#FFBD69] to-[#543864]" />

      <div className="w-full max-w-screen-xl mx-auto p-6 md:py-6">
        {/* Main Content */}
        <div className="md:flex md:items-center md:justify-between md:space-x-6">
          {/* Logo & Brand Section */}
          <div className="flex flex-col items-center md:items-start mb-8 md:mb-0">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <Link href="/" className="group flex items-center space-x-3 mb-4">
                <div className="relative">
                  <Image
                    src="/Shinakamana.png"
                    alt="Shinakamana Logo"
                    width={40}
                    height={40}
                    className="rounded-full border-2 border-[#FFBD69] group-hover:border-[#FF6363] transition-all duration-300"
                    loading="lazy"
                  />
                </div>
                <span className="bungee-font text-xl font-bold text-white tracking-wide group-hover:text-[#FFBD69] transition-colors duration-300">
                  SHINAKAMANA
                </span>
              </Link>
            </motion.div>

            <p className="text-white/60 text-sm text-center md:text-left max-w-xs">
              Discover and explore your favorite anime series with detailed
              information and updates.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="flex flex-col items-center md:items-end space-y-4">
            <motion.h3
              className="text-white font-bold text-sm tracking-wider uppercase"
              variants={itemVariants}
            >
              EXPLORE
            </motion.h3>
            <div className="grid grid-cols-2 md:flex md:flex-wrap justify-center md:justify-end gap-3">
              {menuItems.map((item) => (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    target={item.target}
                    className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-[#1a1a2f] border border-[#543864] hover:border-[#FF6363] text-white/80 hover:text-white transition-all duration-300 group min-w-[100px] justify-center"
                    prefetch={false}
                  >
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <item.icon className="text-[#FFBD69] group-hover:text-[#FF6363] text-sm transition-colors duration-300" />
                    </motion.div>
                    <motion.span
                      className="text-sm font-medium"
                      whileHover={{ scale: 1.1 }}
                    >
                      {item.label}
                    </motion.span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Separator */}
        <div className="my-6 h-px bg-gradient-to-r from-transparent via-[#543864] to-transparent" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          {/* Copyright */}
          <div className="text-center sm:text-left">
            <span className="block text-white/60 text-sm">
              © {year || "...."}{" "}
              <Link
                href="/"
                className="bungee-font text-[#FFBD69] hover:text-[#FF6363] font-semibold transition-colors duration-300"
              >
                Shinakamana
              </Link>
              .
            </span>
            <span className="text-white/60 text-xs mt-1 block">
              Powered by Jikan API
            </span>
          </div>

          {/* Made with Love */}
          <div
            className="flex items-center justify-center sm:justify-end space-x-2 text-white/60 cursor-pointer group"
            onClick={handleLoveClick}
          >
            <span className="text-sm group-hover:text-white transition-colors duration-300">
              Made with
            </span>
            <div animate={isLoved ? "loved" : "unloved"}>
              {isLoved ? (
                <FiHeart className="text-[#FF6363] fill-[#FF6363] transition-all duration-300" />
              ) : (
                <FiHeart className="text-[#FF6363] group-hover:scale-110 transition-all duration-300" />
              )}
            </div>
            <span className="text-sm group-hover:text-white transition-colors duration-300">
              for anime fans
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Accent Line */}
      <div className="h-0.5 bg-gradient-to-r from-[#543864] via-[#FF6363] to-[#FFBD69] opacity-40" />
    </footer>
  );
}
