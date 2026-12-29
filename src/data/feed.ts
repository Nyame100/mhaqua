export type FeedStage = "starter" | "grower" | "finisher";

export interface FeedingGuideRow {
  fishWeight: string;
  pelletSize: string;
  feedingRate: string;
  feedsPerDay: string;
}

export interface AnalysisRow {
  label: string;
  value: string;
}

export interface FeedProduct {
  slug: FeedStage;
  name: string;
  stage: string;
  /** Weight range this product is fed at, for the feeding programme. */
  fishWeight: string;
  tagline: string;
  description: string;
  protein: string;
  fat: string;
  pelletSize: string;
  bagSize: string;
  feedingGuide: FeedingGuideRow[];
  analysis: AnalysisRow[];
  storage: string[];
}

const analysis: AnalysisRow[] = [
  { label: "Crude protein", value: "[X]%" },
  { label: "Crude fat", value: "[X]%" },
  { label: "Crude fibre", value: "[X]%" },
  { label: "Ash", value: "[X]%" },
  { label: "Moisture", value: "[X]%" },
];

const storage: string[] = [
  "Store bags off the floor in a cool, dry place",
  "Keep out of direct sun and away from damp",
  "Close opened bags tightly and use within [X] weeks",
  "Use by the date printed on the bag",
];

const feedingGuide: FeedingGuideRow[] = [
  {
    fishWeight: "[X–X g]",
    pelletSize: "[X] mm",
    feedingRate: "[X]% of body weight",
    feedsPerDay: "[X]",
  },
  {
    fishWeight: "[X–X g]",
    pelletSize: "[X] mm",
    feedingRate: "[X]% of body weight",
    feedsPerDay: "[X]",
  },
];

export const products: FeedProduct[] = [
  {
    slug: "starter",
    name: "Starter",
    stage: "Fry & fingerlings",
    fishWeight: "[X–X g]",
    tagline: "A strong start for young fish.",
    description:
      "Small, high-protein pellets for fry and fingerlings, the same feed we use in our own hatchery.",
    protein: "[XX]%",
    fat: "[XX]%",
    pelletSize: "[0.8–1.5] mm",
    bagSize: "[15] kg",
    feedingGuide,
    analysis,
    storage,
  },
  {
    slug: "grower",
    name: "Grower",
    stage: "Juveniles",
    fishWeight: "[X–X g]",
    tagline: "Steady growth through the juvenile stage.",
    description:
      "Balanced nutrition for juveniles, so fish grow evenly and stay healthy in the pond.",
    protein: "[XX]%",
    fat: "[XX]%",
    pelletSize: "[2–3] mm",
    bagSize: "[15] kg",
    feedingGuide,
    analysis,
    storage,
  },
  {
    slug: "finisher",
    name: "Finisher",
    stage: "Grow-out to harvest",
    fishWeight: "[X–X g]",
    tagline: "Bringing fish to market size.",
    description:
      "Larger pellets for grow-out, giving firm flesh and good weight gain right up to harvest.",
    protein: "[XX]%",
    fat: "[XX]%",
    pelletSize: "[4–6] mm",
    bagSize: "[15] kg",
    feedingGuide,
    analysis,
    storage,
  },
];

export function getProduct(slug: string): FeedProduct | undefined {
  return products.find((item) => item.slug === slug);
}
