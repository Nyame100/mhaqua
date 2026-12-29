import {
  EggIcon,
  ScaleIcon,
  TruckIcon,
  WavesIcon,
  WheatIcon,
} from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StepCards, type StepItem } from "@/components/ui/StepCards";

const steps: StepItem[] = [
  {
    icon: EggIcon,
    title: "Hatchery",
    text: "Selected broodstock give strong, healthy fingerlings.",
  },
  {
    icon: WheatIcon,
    title: "Feed",
    text: "MHAqua Feed, made for each stage of growth.",
    accent: true,
  },
  {
    icon: WavesIcon,
    title: "Grow-out",
    text: "Ponds and tanks with water checked daily.",
  },
  {
    icon: ScaleIcon,
    title: "Harvest",
    text: "Graded and harvested at the right size.",
  },
  {
    icon: TruckIcon,
    title: "Delivery",
    text: "Fresh to markets, kitchens and homes.",
  },
];

export function ValueChain() {
  return (
    <Section tone="foam" aria-labelledby="value-chain-heading">
      <Container>
        <SectionHeading
          id="value-chain-heading"
          eyebrow="Our value chain"
          title="From egg to plate, all under one roof."
          aside={
            <p className="text-lg text-muted">
              Every fish we sell has passed through five steps, and we run every
              one of them ourselves.
            </p>
          }
        />

        <StepCards
          items={steps}
          variant="circle"
          columns={5}
          className="mt-14"
        />
      </Container>
    </Section>
  );
}
