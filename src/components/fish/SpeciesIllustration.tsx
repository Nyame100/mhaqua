import { Catfish } from "@/components/illustrations/Catfish";
import { Tilapia } from "@/components/illustrations/Tilapia";
import type { FishSpecies } from "@/data/fish";

interface SpeciesIllustrationProps {
  illustration: FishSpecies["illustration"];
  className?: string;
}

export function SpeciesIllustration({
  illustration,
  className = "",
}: SpeciesIllustrationProps) {
  return illustration === "catfish" ? (
    <Catfish className={className} />
  ) : (
    <Tilapia className={className} />
  );
}
