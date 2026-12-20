import PlaylistPage from "@/components/pages/PlaylistPage";

export const metadata = {
  title: "My Playlist - Shinakamana",
  description: "Manage your personal anime playlist.",
  openGraph: {
    title: "My Playlist - Shinakamana",
    description: "Manage your personal anime playlist.",
    type: "website",
    locale: "en_US",
  },
};

export default function PlaylistRoute() {
  return <PlaylistPage />;
}
