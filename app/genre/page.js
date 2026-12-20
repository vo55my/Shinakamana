import GenrePage from "@/components/pages/GenrePage";

export const metadata = {
  title: "Anime Genres - Shinakamana",
  description: "Browse and explore different anime genres.",
  openGraph: {
    title: "Anime Genres - Shinakamana",
    description: "Browse and explore different anime genres.",
    type: "website",
    locale: "en_US",
  },
};

export default function GenreRoute() {
  return <GenrePage />;
}
