import type { ComponentType, SVGProps } from "react";
import { DropIcon, FishIcon, LeafIcon, UsersIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";

interface Commitment {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  text: string;
}

const commitments: Commitment[] = [
  {
    icon: FishIcon,
    title: "Fish welfare",
    text: "Healthy stocking densities and gentle handling.",
  },
  {
    icon: DropIcon,
    title: "Clean water",
    text: "Pond water treated and reused where possible.",
  },
  {
    icon: LeafIcon,
    title: "Responsible feed",
    text: "Ingredients sourced locally where we can.",
  },
  {
    icon: UsersIcon,
    title: "Local jobs",
    text: "Training young farmers in [region].",
  },
];

export function SustainabilityTeaser() {
  return (
    <Section tone="white" aria-labelledby="sustainability-heading">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Eyebrow>Sustainability</Eyebrow>
          <h2
            id="sustainability-heading"
            className="mt-4 font-display text-[34px] leading-[1.08] font-extrabold lg:text-[52px] lg:leading-[1.04]"
          >
            Good for the fish, the water and the community.
          </h2>
          <p className="mt-6 text-xl text-muted">
            Farmed fish is one of the most efficient ways to produce protein. We
            work to keep it that way, responsibly.
          </p>
          <ButtonLink
            href="/sustainability"
            variant="primary"
            arrow
            className="mt-10"
          >
            Our commitments
          </ButtonLink>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2">
          {commitments.map(({ icon: Icon, title, text }, index) => {
            const dark = index === 0;
            return (
              <li
                key={title}
                className={`rounded-card p-7 ${
                  dark ? "bg-abyss" : "border border-line bg-white"
                }`}
              >
                <span
                  className={`flex size-12 items-center justify-center rounded-2xl ${
                    dark ? "bg-abyss-2 text-mint" : "bg-foam text-sea-deep"
                  }`}
                >
                  <Icon />
                </span>
                <h3
                  className={`mt-5 text-xl font-bold ${dark ? "text-white" : ""}`}
                >
                  {title}
                </h3>
                <p
                  className={`mt-2 text-sm ${dark ? "text-mist" : "text-muted"}`}
                >
                  {text}
                </p>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
