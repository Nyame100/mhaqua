import type { Metadata } from "next";
import type { ComponentType, SVGProps } from "react";
import { DropIcon, FishIcon, LeafIcon, UsersIcon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { IconCard } from "@/components/ui/IconCard";
import { MediaSplit } from "@/components/ui/MediaSplit";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Sustainability | MHAqua",
  description:
    "How MHAqua looks after water, feed, fish welfare and the community, and where we are still setting targets.",
};

interface FocusArea {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  today: string;
  target: string;
}

// "Today" texts repeat what the home page already states.
const focusAreas: FocusArea[] = [
  {
    icon: DropIcon,
    title: "Water",
    today: "Pond water treated and reused where possible.",
    target: "[Commitment/target]",
  },
  {
    icon: LeafIcon,
    title: "Feed",
    today: "Ingredients sourced locally where we can.",
    target: "[Commitment/target]",
  },
  {
    icon: FishIcon,
    title: "Fish welfare",
    today: "Healthy stocking densities and gentle handling.",
    target: "[Commitment/target]",
  },
  {
    icon: UsersIcon,
    title: "Community",
    today: "Training young farmers in [region].",
    target: "[Commitment/target]",
  },
];

export default function SustainabilityPage() {
  return (
    <main id="main">
      <PageHero
        crumbs={[{ label: "Sustainability" }]}
        eyebrow="Sustainability"
        tone="green"
        title="Good fish, grown responsibly."
        lead="How we look after the water, the feed, our fish and the people around the farm."
      />

      {/* Our approach */}
      <Section tone="white" aria-labelledby="approach-heading">
        <Container>
          <MediaSplit photoCaption="Ponds at the farm" photoTone="green">
            <Eyebrow tone="green">Our approach</Eyebrow>
            <h2
              id="approach-heading"
              className="mt-4 font-display text-[34px] leading-[1.08] font-extrabold lg:text-[52px] lg:leading-[1.04]"
            >
              Responsible at every step.
            </h2>
            <p className="mt-6 text-xl text-muted">
              Farmed fish is one of the most efficient ways to produce protein.
              We work to keep it that way, responsibly.
            </p>
            <p className="mt-4 text-lg text-muted">
              Because we breed, feed and grow our own fish, we can see every
              step and improve it.
            </p>
          </MediaSplit>
        </Container>
      </Section>

      {/* Focus areas */}
      <Section tone="leaf" aria-labelledby="focus-heading">
        <Container>
          <SectionHeading
            id="focus-heading"
            eyebrow="Focus areas"
            tone="green"
            title="Four things we focus on."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {focusAreas.map((area) => (
              <IconCard
                key={area.title}
                as="li"
                tone="green"
                icon={area.icon}
                title={area.title}
              >
                <dl className="space-y-4">
                  <div>
                    <dt className="font-semibold text-abyss">Today</dt>
                    <dd className="mt-1">{area.today}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-abyss">Our target</dt>
                    <dd className="mt-1">{area.target}</dd>
                  </div>
                </dl>
              </IconCard>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Honest note */}
      <Section tone="white" aria-labelledby="honest-heading">
        <Container>
          <div className="max-w-3xl rounded-panel border border-line p-8 lg:p-12">
            <Eyebrow tone="green">Where we are honest</Eyebrow>
            <h2
              id="honest-heading"
              className="mt-4 font-display text-[34px] leading-[1.08] font-extrabold lg:text-[44px]"
            >
              We&apos;re still growing.
            </h2>
            <p className="mt-6 text-lg text-muted">
              MHAqua is a growing farm. Some of our targets are still being set.
            </p>
            <p className="mt-4 text-lg text-muted">[Report coming]</p>
          </div>
        </Container>
      </Section>

      <CtaBand
        title="Questions about how we farm?"
        text="Ask us about our water, feed or fish."
        primary={{ label: "Contact us", href: "/contact" }}
      />
    </main>
  );
}
