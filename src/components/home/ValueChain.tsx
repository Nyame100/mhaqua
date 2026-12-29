import type { ComponentType, SVGProps } from "react";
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

interface Step {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  text: string;
  feed?: boolean;
}

const steps: Step[] = [
  {
    icon: EggIcon,
    title: "Hatchery",
    text: "Selected broodstock give strong, healthy fingerlings.",
  },
  {
    icon: WheatIcon,
    title: "Feed",
    text: "MHAqua Feed, made for each stage of growth.",
    feed: true,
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

        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map(({ icon: Icon, title, text, feed }, index) => (
            <li
              key={title}
              className="relative rounded-card border border-line bg-white p-6"
            >
              <span
                aria-hidden="true"
                className="absolute top-5 right-6 font-display text-5xl leading-none font-extrabold text-mist"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span
                className={`flex size-18 items-center justify-center rounded-pill text-white ${
                  feed ? "bg-green" : "bg-sea-deep"
                }`}
              >
                <Icon width={32} height={32} />
              </span>
              <h3 className="mt-6 text-xl font-bold">{title}</h3>
              <p className="mt-2 text-sm text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
