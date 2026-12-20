"use client";

import { useState, useEffect } from "react";
import { getAnimeGenres } from "@/lib/api";
import { FiFilter, FiX } from "react-icons/fi";

function FilterChip({ filterKey, label, className, onRemove }) {
  return (
    <button
      type="button"
      onClick={() => onRemove(filterKey)}
      aria-label={`Remove ${label} filter`}
      className={`${className} inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium`}
    >
      <span>{label}</span>
      <FiX aria-hidden="true" className="shrink-0" />
    </button>
  );
}

export default function ActiveFilters({ searchQuery, onRemoveFilter }) {
  const [genres, setGenres] = useState([]);

  // Fetch genre data menggunakan API
  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const response = await getAnimeGenres();
        setGenres(response.data || []);
      } catch (error) {
        console.error("Failed to fetch genres:", error);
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
          <div className="text-xs text-white/60 font-bold mb-2">
            Active filters
          </div>
          <div className="flex flex-wrap gap-2">
            {searchQuery.q && (
              <FilterChip
                filterKey="q"
                label={`Keyword: ${searchQuery.q}`}
                className="bg-[#FF6363] text-white"
                onRemove={onRemoveFilter}
              />
            )}
            {searchQuery.type && (
              <FilterChip
                filterKey="type"
                label={`Type: ${searchQuery.type}`}
                className="bg-[#FFBD69] text-white"
                onRemove={onRemoveFilter}
              />
            )}
            {searchQuery.status && (
              <FilterChip
                filterKey="status"
                label={`Status: ${searchQuery.status}`}
                className="bg-[#543864] text-white"
                onRemove={onRemoveFilter}
              />
            )}
            {searchQuery.rating && (
              <FilterChip
                filterKey="rating"
                label={`Rating: ${searchQuery.rating}`}
                className="bg-[#FF6363] text-white"
                onRemove={onRemoveFilter}
              />
            )}
            {searchQuery.order_by && (
              <FilterChip
                filterKey="order_by"
                label={`Order by: ${searchQuery.order_by}`}
                className="bg-[#6366F1] text-white"
                onRemove={onRemoveFilter}
              />
            )}
            {searchQuery.sort && (
              <FilterChip
                filterKey="sort"
                label={`Sort: ${searchQuery.sort}`}
                className="bg-[#6366F1] text-white"
                onRemove={onRemoveFilter}
              />
            )}
            {genreNames.length > 0 && (
              <FilterChip
                filterKey="genres"
                label={`Genres: ${genreNames.join(", ")}`}
                className="bg-[#10B981] text-white"
                onRemove={onRemoveFilter}
              />
            )}
            {excludedGenreNames.length > 0 && (
              <FilterChip
                filterKey="genres_exclude"
                label={`Exclude: ${excludedGenreNames.join(", ")}`}
                className="bg-[#EF4444] text-white"
                onRemove={onRemoveFilter}
              />
            )}
            {searchQuery.start_date && (
              <FilterChip
                filterKey="start_date"
                label={`Start Date: ${searchQuery.start_date}`}
                className="bg-[#543864] text-white"
                onRemove={onRemoveFilter}
              />
            )}
            {searchQuery.end_date && (
              <FilterChip
                filterKey="end_date"
                label={`End Date: ${searchQuery.end_date}`}
                className="bg-[#543864] text-white"
                onRemove={onRemoveFilter}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
