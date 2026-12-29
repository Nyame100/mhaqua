import type { Metadata } from "next";
import type { ComponentType, SVGProps } from "react";
import {
  EggIcon,
  FishIcon,
  ScaleIcon,
  ShieldIcon,
  ThermometerIcon,
  TruckIcon,
  WavesIcon,
  WheatIcon,
} from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { IconCard } from "@/components/ui/IconCard";
import { MediaSplit } from "@/components/ui/MediaSplit";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatsBar, type Stat } from "@/components/ui/StatsBar";

export const metadata: Metadata = {
  title: "Farming | MHAqua",
  description:
    "How we raise catfish and tilapia, from hatchery to harvest, on one farm.",
};

interface CycleStep {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  text: string;
  photo: string;
  feed?: boolean;
}

const cycle: CycleStep[] = [
  {
    icon: EggIcon,
    title: "Hatchery",
    text: "Selected broodstock give strong, healthy fingerlings. [Spawning and hatching details.]",
    photo: "Hatchery tanks",
  },
  {
    icon: FishIcon,
    title: "Nursery",
    text: "[How fry are raised to fingerlings in the nursery.]",
    photo: "Nursery tanks",
  },
  {
    icon: WavesIcon,
    title: "Grow-out",
    text: "Ponds and tanks with water checked daily.",
    photo: "Grow-out ponds",
  },
  {
    icon: WheatIcon,
    title: "Feeding",
    text: "MHAqua Feed, made for each stage of growth: Starter, Grower and Finisher.",
    photo: "Feeding time at the pond",
    feed: true,
  },
  {
    icon: ScaleIcon,
    title: "Harvest",
    text: "Graded and harvested at the right size.",
    photo: "Harvest day",
  },
  {
    icon: TruckIcon,
    title: "Delivery",
    text: "Fresh to markets, kitchens and homes. Pickup from the farm or delivery across [region].",
    photo: "Fish ready for delivery",
  },
];

interface Practice {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  text: string;
}

const practices: Practice[] = [
  {
    icon: ThermometerIcon,
    title: "Water testing",
    text: "Oxygen, temperature and pH checked [X]× a day.",
  },
  {
    icon: FishIcon,
    title: "Stocking density",
    text: "Kept at [X] fish per m³ [so fish have room to grow].",
  },
  {
    icon: ShieldIcon,
    title: "Health checks",
    text: "Fish checked for health every [X] days.",
  },
];

const stats: Stat[] = [
  { value: "[X]", label: "ponds and tanks" },
  { value: "[X] t", label: "fish a year" },
  { value: "[X] t", label: "MHAqua Feed a year" },
  { value: "[X]", label: "water checks a day" },
];

export default function FarmingPage() {
  return (
    <main id="main">
      <PageHero
        crumbs={[{ label: "Farming" }]}
        eyebrow="Farming"
        title="From egg to harvest, all on one farm."
        lead="We run every step ourselves, from breeding fingerlings to delivering fresh fish."
      />

      {/* The full cycle */}
      <Section tone="white" aria-labelledby="cycle-heading">
        <Container>
          <SectionHeading
            id="cycle-heading"
            eyebrow="The full cycle"
            title="Six steps, one farm."
          />
          <ol className="mt-14 space-y-16 lg:space-y-24">
            {cycle.map(({ icon: Icon, title, text, photo, feed }, index) => (
              <li key={title}>
                <MediaSplit
                  photoCaption={photo}
                  photoTone={feed ? "green" : "sea"}
                  photoClassName="h-48 lg:h-[480px]"
                  reverse={index % 2 === 1}
                >
                  <div className="flex items-center gap-5">
                    <span
                      className={`flex size-16 shrink-0 items-center justify-center rounded-pill text-white ${
                        feed ? "bg-green" : "bg-sea-deep"
                      }`}
                    >
                      <Icon width={28} height={28} />
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-display text-6xl leading-none font-extrabold text-mist"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-6 text-3xl font-extrabold">{title}</h3>
                  <p className="mt-3 text-lg text-muted">{text}</p>
                </MediaSplit>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Water and fish health */}
      <Section tone="foam" aria-labelledby="health-heading">
        <Container>
          <SectionHeading
            id="health-heading"
            eyebrow="Water and fish health"
            title="Healthy water, healthy fish."
          />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {practices.map((practice) => (
              <IconCard
                key={practice.title}
                as="li"
                icon={practice.icon}
                title={practice.title}
              >
                <p>{practice.text}</p>
              </IconCard>
            ))}
          </ul>
        </Container>
      </Section>

      <StatsBar
        stats={stats}
        heading={{
          id: "numbers-heading",
          eyebrow: "Farm in numbers",
          title: "The farm today.",
        }}
      />

      <CtaBand
        title="Want fish from our farm?"
        text="Tell us the species, size and quantity."
        primary={{ label: "Order fish", href: "/contact" }}
        secondary={{ label: "Our fish", href: "/our-fish" }}
        className="pt-18 lg:pt-28"
      />
    </main>
  );
}
