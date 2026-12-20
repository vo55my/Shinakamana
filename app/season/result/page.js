import SeasonResultPage from "@/components/pages/SeasonResultPage";

const fallbackTitle = "Season Results - Shinakamana";
const fallbackDescription = "Explore anime from a selected season and year.";

export async function generateMetadata({ searchParams }) {
  const params = await searchParams;
  const season = typeof params.season === "string" ? params.season : "";
  const year = typeof params.year === "string" ? params.year : "";
  const isValidSeason = ["winter", "spring", "summer", "fall"].includes(
    season.toLowerCase(),
  );
  const isValidYear = /^\d{4}$/.test(year);
  const seasonLabel = season
    ? `${season.charAt(0).toUpperCase()}${season.slice(1).toLowerCase()}`
    : "";
  const title =
    isValidSeason && isValidYear
      ? `${seasonLabel} ${year} Anime - Shinakamana`
      : fallbackTitle;
  const description =
    isValidSeason && isValidYear
      ? `Browse anime from the ${seasonLabel} ${year} season.`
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

export default function SeasonResultRoute() {
  return <SeasonResultPage />;
}
