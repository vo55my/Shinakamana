"use client";

import { useState, useEffect } from "react";
import { getAnimeGenres } from "@/lib/api";
import { FiFilter } from "react-icons/fi";

export default function ActiveFilters({ searchQuery }) {
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch genre data menggunakan API
  useEffect(() => {
    const fetchGenres = async () => {
      setLoading(true);
      try {
        const response = await getAnimeGenres();
        setGenres(response.data || []);
      } catch (error) {
        console.error("Failed to fetch genres:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGenres();
  }, []);

  // Fungsi untuk mendapatkan nama genre dari ID
  const getGenreNames = (genreIds) => {
    if (!genreIds || !genres.length) return [];

    const ids = Array.isArray(genreIds) ? genreIds : genreIds.split(",");

    return ids
      .map((id) => {
        const genre = genres.find((g) => g.mal_id.toString() === id.toString());
        return genre ? genre.name : id;
      })
      .filter(Boolean);
  };

  const hasActiveFilters =
    searchQuery.q ||
    searchQuery.type ||
    searchQuery.status ||
    searchQuery.rating ||
    searchQuery.genres ||
    searchQuery.genres_exclude ||
    searchQuery.start_date ||
    searchQuery.end_date ||
    searchQuery.order_by ||
    searchQuery.sort;

  if (!hasActiveFilters) return null;

  const genreNames = getGenreNames(searchQuery.genres);
  const excludedGenreNames = getGenreNames(searchQuery.genres_exclude);

  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
      <div className="flex items-center space-x-3">
        <FiFilter className="text-[#FF6363] text-lg" />
        <div className="bg-[#1a1a2f] border border-[#543864] rounded-xl p-4 lg:max-w-4xl">
          <div className="text-xs text-white/60 uppercase font-bold mb-2">
            ACTIVE FILTERS
          </div>
          <div className="flex flex-wrap gap-2 uppercase">
            {searchQuery.q && (
              <span className="px-3 py-1 bg-[#FF6363] text-white text-sm rounded-full font-medium">
                Keyword: {searchQuery.q}
              </span>
            )}
            {searchQuery.type && (
              <span className="px-3 py-1 bg-[#FFBD69] text-[#0f0f1f] text-sm rounded-full font-medium">
                Type: {searchQuery.type}
              </span>
            )}
            {searchQuery.status && (
              <span className="px-3 py-1 bg-[#543864] text-white text-sm rounded-full font-medium">
                Status: {searchQuery.status}
              </span>
            )}
            {searchQuery.rating && (
              <span className="px-3 py-1 bg-[#FF6363] text-white text-sm rounded-full font-medium">
                Rating: {searchQuery.rating}
              </span>
            )}
            {searchQuery.order_by && (
              <span className="px-3 py-1 bg-[#6366F1] text-white text-sm rounded-full font-medium">
                Order by: {searchQuery.order_by}
              </span>
            )}
            {searchQuery.sort && (
              <span className="px-3 py-1 bg-[#6366F1] text-white text-sm rounded-full font-medium">
                Sort: {searchQuery.sort}
              </span>
            )}
            {genreNames.length > 0 && (
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-[#10B981] text-white text-sm rounded-full font-medium">
                  Genres: {genreNames.join(", ")}
                </span>
              </div>
            )}
            {excludedGenreNames.length > 0 && (
              <span className="px-3 py-1 bg-[#EF4444] text-white text-sm rounded-full font-medium">
                Exclude: {excludedGenreNames.join(", ")}
              </span>
            )}
            {searchQuery.start_date && (
              <span className="px-3 py-1 bg-[#543864] text-white text-sm rounded-full font-medium">
                Start Date: {searchQuery.start_date}
              </span>
            )}
            {searchQuery.end_date && (
              <span className="px-3 py-1 bg-[#543864] text-white text-sm rounded-full font-medium">
                End Date: {searchQuery.end_date}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
