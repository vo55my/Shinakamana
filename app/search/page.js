import SearchPage from "@/components/pages/SearchPage";

export const metadata = {
  title: "Search Anime - Shinakamana",
  description: "Search and discover your favorite anime with detailed filters.",

  openGraph: {
    title: "Search Anime - Shinakamana",
    description: "Search and discover your favorite anime with detailed filters.",
    type: "website",
    locale: "en_US",
  },
};

export default function SearchRoute() {
  return <SearchPage />;
}
