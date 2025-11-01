"use client";

import Link from "next/link";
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

  return (
    <>
      {/* Mobile Menu */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-[#0f0f1f] border-r border-[#FF6363]/30 z-40 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:hidden`}
      >
        {/* Mobile Header */}
        <div className="flex justify-between items-center px-4 py-4 border-b border-[#543864] bg-[#0f0f1f]">
          <Link
            href="/"
            onClick={handleLinkClick}
            className="flex items-center space-x-2"
          >
            <span className="bungee-font text-lg font-bold text-white tracking-wide">
              SHINAKAMANA
            </span>
          </Link>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-lg bg-[#1a1a2f] border border-[#543864] hover:border-[#FF6363] transition-colors duration-300"
            aria-label="Close menu"
          >
            <FiX className="text-[#FFBD69] hover:text-[#FF6363] transition-colors duration-300" />
          </button>
        </div>

        {/* Mobile Menu Items */}
        <div className="p-6 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              onClick={handleLinkClick}
              className="group flex items-center space-x-4 p-4 rounded-xl bg-[#1a1a2f] border border-[#543864] hover:border-[#FF6363] transition-all duration-300 hover:scale-105"
            >
              <div
                className={`p-3 rounded-lg bg-gradient-to-r ${item.color} shadow-lg`}
              >
                <item.icon className="text-white text-lg" />
              </div>
              <div>
                <div className="text-white font-bold text-md tracking-wide group-hover:text-[#FFBD69] transition-colors duration-300">
                  {item.label}
                </div>
                <div className="text-white/60 text-xs tracking-wide">
                  Explore {item.label.toLowerCase()} anime
                </div>
              </div>
            </Link>
          ))}

          {/* Mobile Playlist Button */}
          <div className="pt-4">
            <Link
              href="/playlist"
              prefetch={false}
              onClick={handleLinkClick}
              className="group flex items-center justify-center space-x-2 p-3 rounded-lg bg-[#FF6363] hover:bg-[#FF6363]/90 text-white font-semibold transition-all duration-300 border-2 border-[#FFBD69]"
            >
              <FiPlay className="text-sm" />
              <span className="text-sm">My Playlist</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}
