export interface FishSize {
  stage: string;
  size: string;
  age: string;
  availability: string;
  bestFor: string;
  minOrder: string;
}

export interface RaisingStep {
  title: string;
  text: string;
  photo: string;
}

export interface FishSpecies {
  slug: string;
  name: string;
  scientificName: string;
  summary: string;
  description: string;
  illustration: "catfish" | "tilapia";
  tone: "sea" | "green";
  availableAs: string;
  harvest: string;
  delivery: string;
  sizes: FishSize[];
  raising: RaisingStep[];
  handling: string[];
  cooking: string[];
}

const raising: RaisingStep[] = [
  {
    title: "Bred in our hatchery",
    text: "Selected broodstock, controlled spawning.",
    photo: "Hatchery tanks",
  },
  {
    title: "Grown on MHAqua Feed",
    text: "Starter, Grower and Finisher as they grow.",
    photo: "Feeding time at the pond",
  },
  {
    title: "Clean, monitored water",
    text: "Oxygen, temperature and pH checked daily.",
    photo: "Water testing",
  },
];

const handling: string[] = [
  "Keep fresh fish on ice, 0–4 °C",
  "Cook or freeze within [2] days",
  "Live fish: transport in aerated water",
];

function sizes(tableSize: string): FishSize[] {
  return [
    {
      stage: "Fingerlings",
      size: "[X–X g]",
      age: "[X] weeks",
      availability: "In stock",
      bestFor: "Farmers stocking new ponds",
      minOrder: "[X] pcs",
    },
    {
      stage: "Juveniles",
      size: "[X–X g]",
      age: "[X] weeks",
      availability: "Pre-order",
      bestFor: "Shorter grow-out, faster harvest",
      minOrder: "[X] pcs",
    },
    {
      stage: "Table-size",
      size: tableSize,
      age: "[X] months",
      availability: "Weekly harvest",
      bestFor: "Markets, restaurants and homes",
      minOrder: "[X] kg",
    },
  ];
}

export const species: FishSpecies[] = [
  {
    slug: "catfish",
    name: "Catfish",
    scientificName: "[Clarias gariepinus]",
    summary: "Hardy, fast-growing and full of flavour.",
    description:
      "Bred in our own hatchery and grown on MHAqua Feed, so every batch has the same firm flesh and clean taste.",
    illustration: "catfish",
    tone: "sea",
    availableAs: "Live, fresh, [smoked]",
    harvest: "[Weekly], all year",
    delivery: "[Region]",
    sizes: sizes("[X–X kg]"),
    raising,
    handling,
    cooking: ["Pepper soup", "Grilled with spices", "Smoked", "Stew", "Fried"],
  },
  {
    slug: "tilapia",
    name: "Tilapia",
    scientificName: "[Oreochromis niloticus]",
    summary: "Mild, white and versatile.",
    description:
      "Raised in clean, well-oxygenated water and fed on MHAqua Feed for a sweet, clean taste and consistent size.",
    illustration: "tilapia",
    tone: "green",
    availableAs: "Live, fresh, [fillets]",
    harvest: "[Weekly], all year",
    delivery: "[Region]",
    sizes: sizes("[X–X g]"),
    raising,
    handling,
    cooking: ["Grilled whole", "Fried", "Pepper soup", "Stew"],
  },
];

export function getSpecies(slug: string): FishSpecies | undefined {
  return species.find((item) => item.slug === slug);
}
