"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiStar,
  FiSearch,
  FiCalendar,
  FiTrendingUp,
  FiPlay,
  FiTag,
  FiHome,
} from "react-icons/fi";

const menuItems = [
  { href: "/", label: "Home", icon: FiHome },
  { href: "/season", label: "Season", icon: FiStar },
  { href: "/popular", label: "Popular", icon: FiTrendingUp },
  { href: "/schedule", label: "Schedule", icon: FiCalendar },
  { href: "/genre", label: "Genre", icon: FiTag },
  { href: "/search", label: "Search", icon: FiSearch },
  { href: "/playlist", label: "Playlist", icon: FiPlay },
];

export default function MobileMenu() {
  const pathname = usePathname();
  const [tooltipHref, setTooltipHref] = useState(null);
  const tooltipTimerRef = useRef(null);

  useEffect(() => {
    return () => window.clearTimeout(tooltipTimerRef.current);
  }, []);

  const handleNavigationClick = (href) => {
    setTooltipHref(href);
    window.clearTimeout(tooltipTimerRef.current);
    tooltipTimerRef.current = window.setTimeout(() => {
      setTooltipHref(null);
    }, 1000);
  };

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-4 left-1/2 z-50 flex w-[calc(100vw-1rem)] max-w-[26rem] -translate-x-1/2 items-center gap-0.5 rounded-2xl border border-plum/80 bg-night/95 p-1.5 shadow-2xl shadow-black/40 backdrop-blur-xl sm:w-auto sm:gap-1 sm:p-2 lg:hidden"
    >
      {menuItems.map((item) => {
        const Icon = item.icon;
        const isActive =
          pathname === item.href || pathname?.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            prefetch={false}
            aria-label={item.label}
            aria-current={isActive ? "page" : undefined}
            onClick={() => handleNavigationClick(item.href)}
            className={`group relative flex h-10 min-w-0 flex-1 items-center justify-center rounded-xl transition-colors duration-200 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral sm:h-11 sm:w-11 sm:flex-none ${
              isActive
                ? "bg-coral/15 text-amber ring-1 ring-coral/50"
                : "text-white/70 hover:bg-midnight hover:text-white"
            }`}
          >
            <Icon size={20} aria-hidden="true" />
            <span
              className={`pointer-events-none absolute bottom-[calc(100%+0.65rem)] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-plum bg-midnight px-3 py-1.5 text-xs font-semibold text-white shadow-lg transition-opacity duration-200 motion-reduce:transition-none ${
                tooltipHref === item.href
                  ? "opacity-100"
                  : "opacity-0 group-focus-visible:opacity-100"
              }`}
            >
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
