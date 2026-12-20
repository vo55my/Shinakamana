import AnimeDetailPage from "@/components/pages/AnimeDetailPage";
import { getAnimeFullById } from "@/lib/api";

const fallbackTitle = "Anime Details - Shinakamana";
const fallbackDescription =
  "Explore anime information, characters, episodes, and related titles.";

export async function generateMetadata({ params }) {
  const { id } = await params;
  let title = fallbackTitle;
  let description = fallbackDescription;

  try {
    const response = await getAnimeFullById(id);
    const anime = response?.data;
    const animeTitle = anime?.title || anime?.title_english;

    if (animeTitle) {
      title = `${animeTitle} - Shinakamana`;
      description = `Explore details for ${animeTitle}, including characters, episodes, and related titles.`;
    }
  } catch {
    // Keep generic metadata when the external API is unavailable.
  }

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      locale: "en_US",
    },
  };
}

export default function AnimeDetailRoute() {
  return <AnimeDetailPage />;
}
