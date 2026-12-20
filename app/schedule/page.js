import SchedulePage from "@/components/pages/SchedulePage";

export const metadata = {
  title: "Anime Schedule - Shinakamana",
  description: "Track your favorite anime airing schedule.",
  openGraph: {
    title: "Anime Schedule - Shinakamana",
    description: "Track your favorite anime airing schedule.",
    type: "website",
    locale: "en_US",
  },
};

export default function ScheduleRoute() {
  return <SchedulePage />;
}
