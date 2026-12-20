import PopularPage from "@/components/pages/PopularPage";

export const metadata = {
  title: "Popular Anime - Shinakamana",
  description: "Discover the most popular anime based on ratings and community favorites.",
  openGraph: {
    title: "Popular Anime - Shinakamana",
    description: "Discover the most popular anime based on ratings and community favorites.",
    type: "website",
    locale: "en_US",
  },
};

export default function PopularRoute() {
  return <PopularPage />;
}
