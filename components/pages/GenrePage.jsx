"use client";

import { useEffect, useState, useCallback } from "react";
import { getAnimeGenres } from "@/lib/api";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import GenreCard from "@/components/cards/GenreCard";
import EmptyState from "@/components/state/EmptyState";
import PageHeader from "@/components/common/PageHeader";
import InfoSection from "@/components/info/InfoSection";
import ScrollToTopButton from "@/components/buttons/ScrollToTopButton";
import Loading from "@/components/common/Loading";
import { motion } from "framer-motion";
import { FiTag, FiGrid } from "react-icons/fi";

export default function GenrePage() {
  const [allGenres, setAllGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isClient, setIsClient] = useState(false);
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    async function fetchGenres() {
      try {
        const result = await getAnimeGenres();

        // Ambil semua data tanpa filter
        const data = result?.data ?? [];

        // Tampilkan semua genre dalam satu array
        setAllGenres(data);
      } catch (err) {
        setError(err?.message || "Failed to load genres");
        setAllGenres([]);
      } finally {
        setLoading(false);
      }
    }

    fetchGenres();
  }, [isClient]);

  // Scroll button
  useEffect(() => {
    let rafId = null;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        setShowScroll(window.scrollY > 400);
        rafId = null;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  if (!isClient) {
    return <Loading />;
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-[#0f0f1f] to-[#1a1a2f]">
      <Navbar />

      <main className="flex-1 pt-15">
        {/* Header Section */}
        <PageHeader
          title="ANIME GENRES"
          subtitle={`Discover ${allGenres.length} anime genres, themes, and demographics`}
          icon={
            <FiTag className="text-[#FF6363] text-3xl sm:text-4xl md:text-5xl" />
          }
        />

        {/* Content Section */}
        <section className="py-12 bg-[#1a1a2f]">
          <div className="container mx-auto px-4 sm:px-6">
            <motion.div
              className="flex items-center space-x-3 mb-6"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.05 }}
            >
              <FiGrid className="text-[#FF6363] text-xl" />
              <h2 className="text-2xl font-black text-white">
                ALL GENRES ({allGenres.length})
              </h2>
            </motion.div>
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 animate-pulse">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-24 bg-[#543864]/40 rounded-xl"
                  ></div>
                ))}
              </div>
            ) : error ? (
              <EmptyState
                icon={<FiTag className="text-[#FF6363] text-4xl mx-auto mb-4" />}
                title="Failed to load genres."
                description="Please try refreshing the page."
              />
            ) : allGenres.length === 0 ? (
              <EmptyState
                icon={<FiTag className="text-[#FFBD69] text-4xl mx-auto mb-4" />}
                title="No genres available."
                description="Please check back later for available anime genres."
              />
            ) : (
              <motion.div
                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.08 }}
              >
                {allGenres.map((g, index) => (
                  <motion.div
                    key={g.mal_id}
                    className="h-full"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: 0.05 * index }}
                  >
                    <GenreCard
                      name={g.name}
                      count={g.count}
                      href={`/genre/result?genres=${g.mal_id}`}
                    />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </section>

        {/* Info Section */}
        <InfoSection
          icon={<FiTag className="text-[#FFBD69] text-3xl mx-auto mb-4" />}
          title="ANIME GENRES"
          description="Explore thousands of anime organized by genre, theme, and demographic. From action-packed adventures to heartwarming romances, find exactly what you're looking for with our comprehensive genre catalog."
          note="Genre data provided by Tenrai API • Updated regularly"
        />
      </main>

      {/* Scroll to top */}
      <ScrollToTopButton show={showScroll} onClick={scrollToTop} />

      <Footer />
    </div>
  );
}
