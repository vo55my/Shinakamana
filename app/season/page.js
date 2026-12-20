import SeasonPage from "@/components/pages/SeasonPage";

export const metadata = {
  title: "Anime Season - Shinakamana",
  description: "Discover currently airing anime by season.",
  openGraph: {
    title: "Anime Season - Shinakamana",
    description: "Discover currently airing anime by season.",
    type: "website",
    locale: "en_US",
  },
};

export default function SeasonRoute() {
  return <SeasonPage />;
}
