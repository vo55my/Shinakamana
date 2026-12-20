import GenreResultPage from "@/components/pages/GenreResultPage";
import { getAnimeGenres } from "@/lib/api";

const fallbackTitle = "Anime by Genre - Shinakamana";
const fallbackDescription = "Browse anime titles by selected genres.";

export async function generateMetadata({ searchParams }) {
  const params = await searchParams;
  const genreIds =
    typeof params.genres === "string"
      ? params.genres
          .split(",")
          .map((id) => id.trim())
          .filter((id) => /^\d+$/.test(id))
      : [];

  if (genreIds.length === 0) {
    return {
      title: fallbackTitle,
      description: fallbackDescription,
      openGraph: {
        title: fallbackTitle,
        description: fallbackDescription,
        type: "website",
        locale: "en_US",
      },
    };
  }

  let genreNames = [];
  try {
    const response = await getAnimeGenres();
    const genres = Array.isArray(response?.data) ? response.data : [];
    const genresById = new Map(
      genres.map((genre) => [String(genre.mal_id), genre.name]),
    );
    genreNames = genreIds.map((id) => genresById.get(id)).filter(Boolean);
  } catch {
    // Keep generic metadata when the external API is unavailable.
  }

  const genreLabel =
    genreNames.length > 0
      ? genreNames.length === 1
        ? genreNames[0]
        : `${genreNames[0]} + ${genreNames.length - 1} more genres`
      : "Selected genres";
  const title = `${genreLabel} Anime - Shinakamana`;
  const description = `Browse anime in the ${genreLabel.toLowerCase()} genre selection.`;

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

export default function GenreResultRoute() {
  return <GenreResultPage />;
}
