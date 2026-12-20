"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { useParams } from "next/navigation";
import {
  getAnimeFullById,
  getAnimeCharacters,
  getAnimeEpisodes,
  getAnimeRelations,
} from "@/lib/api";
import { playlistHelpers } from "@/lib/playlistHelpers";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import ScrollToTopButton from "@/components/buttons/ScrollToTopButton";
import InfoSection from "@/components/info/InfoSection";
import LoadingState from "@/components/state/LoadingState";
import ErrorState from "@/components/state/ErrorState";
import TabNavigation from "@/components/section/anime/TabNavigation";
import AnimeDetailHeader from "@/components/section/anime/AnimeDetailHeader";
import AnimeInfoTab from "@/components/section/anime/AnimeInfoTab";
import AnimeCharactersTab from "@/components/section/anime/AnimeCharactersTab";
import AnimeEpisodesTab from "@/components/section/anime/AnimeEpisodesTab";
import { FiInfo } from "react-icons/fi";
import toast from "react-hot-toast";

export default function AnimeDetailPage() {
  const { id } = useParams();

  const [anime, setAnime] = useState(null);
  const [relations, setRelations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showScroll, setShowScroll] = useState(false);

  // Tab state
  const [activeTab, setActiveTab] = useState("info");
  const tabs = [
    { key: "info", label: "Information" },
    { key: "characters", label: "Characters" },
    { key: "episodes", label: "Episodes" },
  ];

  // Local pagination states for characters
  const [allCharacters, setAllCharacters] = useState([]);
  const [charactersPage, setCharactersPage] = useState(1);
  const [charactersLoading, setCharactersLoading] = useState(false);
  const charactersPerPage = 10;
  const characterStartIndex = (charactersPage - 1) * charactersPerPage;
  const characters = allCharacters.slice(
    characterStartIndex,
    characterStartIndex + charactersPerPage,
  );
  const charactersPagination = {
    last_visible_page:
      Math.ceil(allCharacters.length / charactersPerPage) || 1,
  };

  // Episodes: server-side pagination
  const [episodes, setEpisodes] = useState([]);
  const [episodesPage, setEpisodesPage] = useState(1);
  const [episodesPagination, setEpisodesPagination] = useState(null);
  const [episodesLoading, setEpisodesLoading] = useState(false);

  const [isInPlaylist, setIsInPlaylist] = useState(false);
  const [isPlaylistLoading, setIsPlaylistLoading] = useState(false);

  const mountedRef = useRef(true);
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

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

  // Date formatting helper
  const formatEpisodeDate = (raw) => {
    if (!raw) return "Unknown Date";
    const possible = raw?.prop?.from || raw?.from || raw?.aired_from || raw;
    try {
      const d = new Date(possible);
      if (isNaN(d.getTime())) return "Unknown Date";
      return d.toLocaleDateString("en-GB");
    } catch {
      return "Unknown Date";
    }
  };

  // Fetch anime full info
  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    setAnime(null);

    async function fetchAnimeData() {
      try {
        const fullResp = await getAnimeFullById(id);
        const full = fullResp?.data ?? null;
        if (cancelled || !mountedRef.current) return;
        setAnime(full);
      } catch (err) {
        if (cancelled || !mountedRef.current) return;
        setError(err?.message || "Failed to load data");
      } finally {
        if (!cancelled && mountedRef.current) setLoading(false);
      }
    }

    fetchAnimeData();

    return () => {
      cancelled = true;
    };
  }, [id]);

  // Reset pagination page when id changes
  useEffect(() => {
    setCharactersPage(1);
    setEpisodesPage(1);
  }, [id]);

  // Fetch relations
  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    setRelations([]);

    async function fetchRelations() {
      try {
        const relsResp = await getAnimeRelations(id);
        const rels = relsResp?.data ?? [];
        if (cancelled || !mountedRef.current) return;
        setRelations(Array.isArray(rels) ? rels : []);
      } catch (err) {
        // console.error("Failed to load relations:", err);
      }
    }
    fetchRelations();

    return () => {
      cancelled = true;
    };
  }, [id]);

  // === CHARACTERS LOCAL PAGINATION ===
  useEffect(() => {
    if (!id || activeTab !== "characters") return;
    let cancelled = false;
    setCharactersLoading(true);
    setAllCharacters([]);

    async function fetchCharacters() {
      try {
        const charsResp = await getAnimeCharacters(id);
        const chars = charsResp?.data ?? [];
        if (cancelled || !mountedRef.current) return;
        setAllCharacters(Array.isArray(chars) ? chars : []);
      } catch (err) {
        // console.error("Failed to load characters:", err);
        if (!cancelled && mountedRef.current) setAllCharacters([]);
      } finally {
        if (!cancelled && mountedRef.current) setCharactersLoading(false);
      }
    }
    fetchCharacters();

    return () => {
      cancelled = true;
    };
  }, [id, activeTab]);

  // === EPISODES SERVER PAGINATION ===
  useEffect(() => {
    if (!id || activeTab !== "episodes") return;
    let cancelled = false;

    async function fetchEpisodes() {
      setEpisodesLoading(true);
      try {
        const epsResp = await getAnimeEpisodes(id, episodesPage);
        if (cancelled || !mountedRef.current) return;
        const eps = epsResp?.data ?? [];
        const pagination = epsResp?.pagination ?? {};
        setEpisodes(Array.isArray(eps) ? eps : []);
        setEpisodesPagination(pagination);
      } catch (err) {
        if (!cancelled) {
          // console.error("Failed to load episodes:", err);
          setEpisodes([]);
          setEpisodesPagination(null);
        }
      } finally {
        if (!cancelled && mountedRef.current) setEpisodesLoading(false);
      }
    }

    fetchEpisodes();

    return () => {
      cancelled = true;
    };
  }, [id, activeTab, episodesPage]);

  // Reset pagination when switching tabs
  const handleTabChange = (tabKey) => {
    setActiveTab(tabKey);
    if (tabKey === "characters") setCharactersPage(1);
    else if (tabKey === "episodes") setEpisodesPage(1);
  };

  // Check initial playlist state
  useEffect(() => {
    let cancelled = false;
    setIsInPlaylist(false);

    if (!anime?.mal_id) return undefined;

    playlistHelpers
      .isInPlaylist(anime.mal_id)
      .then((isSaved) => {
        if (!cancelled) setIsInPlaylist(isSaved);
      })
      .catch(() => {
        if (!cancelled) setIsInPlaylist(false);
      });

    return () => {
      cancelled = true;
    };
  }, [anime]);

  // Handle add to playlist
  const handleAddToPlaylist = async () => {
    if (isPlaylistLoading || !anime) return;

    setIsPlaylistLoading(true);
    try {
      if (isInPlaylist) {
        const success = await playlistHelpers.removeFromPlaylist(anime.mal_id);
        if (success) {
          setIsInPlaylist(false);
          toast.success(`"${anime.title}" removed from playlist`, {
            duration: 2000,
          });
          // console.log("Removed from playlist:", anime.title);
        } else {
          toast.error("Failed to remove from playlist");
          // console.warn("Failed to remove from playlist");
        }
      } else {
        const success = await playlistHelpers.addToPlaylist(anime);
        if (success) {
          setIsInPlaylist(true);
          toast.success(`"${anime.title}" added to playlist!`);
          // console.log("Added to playlist:", anime.title);
        } else {
          toast.error("Failed to add to playlist - storage might be full");
          // console.warn(
          //   "Failed to add to playlist - storage might be full or item already exists"
          // );
        }
      }
    } catch (error) {
      toast.error("Playlist operation failed");
      // console.error("Playlist operation failed:", error);
    } finally {
      setIsPlaylistLoading(false);
    }
  };

  // Invalid ID fallback
  if (!id) {
    return (
      <div className="flex flex-col min-h-screen bg-gradient-to-br from-[#0f0f1f] to-[#1a1a2f]">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-white text-lg">Invalid Anime ID</div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-[#0f0f1f] to-[#1a1a2f]">
      <Navbar />

      <main className="flex-1 pt-15">
        {/* Header */}
        <AnimeDetailHeader anime={anime} />

        {/* Loading State */}
        {loading && !error && <LoadingState />}

        {/* Error State */}
        {error && <ErrorState error="Failed to load anime details" />}

        {/* Content - Only show when not loading and no error */}
        {!loading && !error && anime && (
          <>
            {/* Tabs */}
            <section className="py-6 bg-[#0f0f1f] border-b border-[#543864]">
              <div className="container mx-auto px-4 sm:px-6">
                <TabNavigation
                  tabs={tabs}
                  activeTab={activeTab}
                  onTabChange={handleTabChange}
                />
              </div>
            </section>

            {/* === INFORMATION TAB === */}
            {activeTab === "info" && (
              <AnimeInfoTab
                anime={anime}
                relations={relations}
                isInPlaylist={isInPlaylist}
                isPlaylistLoading={isPlaylistLoading}
                onAddToPlaylist={handleAddToPlaylist}
              />
            )}

            {/* === CHARACTERS TAB === */}
            {activeTab === "characters" && (
              <AnimeCharactersTab
                characters={characters}
                charactersLoading={charactersLoading}
                charactersPagination={charactersPagination}
                charactersPage={charactersPage}
                onPageChange={setCharactersPage}
              />
            )}

            {/* === EPISODES TAB === */}
            {activeTab === "episodes" && (
              <AnimeEpisodesTab
                episodes={episodes}
                episodesLoading={episodesLoading}
                episodesPagination={episodesPagination}
                episodesPage={episodesPage}
                onPageChange={setEpisodesPage}
                formatEpisodeDate={formatEpisodeDate}
              />
            )}

            {/* Info Section */}
            <InfoSection
              icon={<FiInfo className="text-[#FFBD69] text-3xl mx-auto mb-4" />}
              title="ANIME DETAILS"
              description="Find detailed information about your favorite anime, including synopsis, background, characters, episodes, and more. All data is provided by Tenrai API."
              note="Data updated regularly from Tenrai API"
            />
          </>
        )}
      </main>

      {/* Scroll to top */}
      <ScrollToTopButton show={showScroll} onClick={scrollToTop} />

      <Footer />
    </div>
  );
}
