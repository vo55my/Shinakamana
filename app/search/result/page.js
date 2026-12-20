import SearchResultPage from "@/components/pages/SearchResultPage";

const fallbackTitle = "Anime Search Results - Shinakamana";
const fallbackDescription =
  "Browse anime matching your search and selected filters.";

export async function generateMetadata({ searchParams }) {
  const params = await searchParams;
  const query =
    typeof params.q === "string" ? params.q.trim().slice(0, 100) : "";
  const title = query ? `Search: ${query} - Shinakamana` : fallbackTitle;
  const description = query
    ? `Anime search results for ${query}. Browse matching titles and details.`
    : fallbackDescription;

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

export default function SearchResultRoute() {
  return <SearchResultPage />;
}
