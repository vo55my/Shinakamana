import CharacterDetailPage from "@/components/pages/CharacterDetailPage";
import { getCharacterFullById } from "@/lib/api";

const fallbackTitle = "Character Details - Shinakamana";
const fallbackDescription =
  "Explore character profiles, anime appearances, and voice actors.";

export async function generateMetadata({ params }) {
  const { id } = await params;
  let title = fallbackTitle;
  let description = fallbackDescription;

  try {
    const response = await getCharacterFullById(id);
    const characterName = response?.data?.name;

    if (characterName) {
      title = `${characterName} - Shinakamana`;
      description = `Explore ${characterName}'s character profile, anime appearances, and voice actors.`;
    }
  } catch {
    // Keep generic metadata when the external API is unavailable.
  }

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

export default function CharacterDetailRoute() {
  return <CharacterDetailPage />;
}
