import HomePage from "@/components/pages/HomePage";

export const metadata = {
  title: "Shinakamana - Discover and explore anime.",
  description: "Discover and explore anime.",
  openGraph: {
    title: "Shinakamana - Discover and explore anime.",
    description: "Discover and explore anime.",
    type: "website",
    locale: "en_US",
  },
};

export default function HomeRoute() {
  return <HomePage />;
}
