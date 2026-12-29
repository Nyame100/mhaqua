import Link from "next/link";
import type { ComponentType } from "react";
import { ArrowRightIcon } from "@/components/icons";
import { Catfish } from "@/components/illustrations/Catfish";
import { Tilapia } from "@/components/illustrations/Tilapia";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface IllustrationProps {
  className?: string;
}

interface FishCard {
  name: string;
  href: string;
  text: string;
  bg: string;
  Illustration: ComponentType<IllustrationProps>;
}

const fish: FishCard[] = [
  {
    name: "Catfish",
    href: "/our-fish/catfish",
    text: "Hardy, fast-growing and full of flavour. Firm flesh, ideal for pepper soup, grilling and smoking.",
    bg: "bg-foam",
    Illustration: Catfish,
  },
  {
    name: "Tilapia",
    href: "/our-fish/tilapia",
    text: "Mild, white and versatile. A favourite for frying and grilling, with a clean, sweet taste.",
    bg: "bg-leaf",
    Illustration: Tilapia,
  },
];

const sizes = ["Fingerlings", "Juveniles", "Table-size"];

export function FishTeaser() {
  return (
    <Section tone="white" aria-labelledby="our-fish-heading">
      <Container>
        <SectionHeading
          id="our-fish-heading"
          eyebrow="Our fish"
          title="Two species, raised right."
          aside={
            <ButtonLink href="/our-fish" variant="outline" arrow>
              All fish products
            </ButtonLink>
          }
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {fish.map(({ name, href, text, bg, Illustration }) => (
            <Link
              key={href}
              href={href}
              className={`group relative flex flex-col rounded-panel p-10 pt-24 sm:pt-10 ${bg} focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-sea-deep`}
            >
              <Illustration className="mx-auto w-full max-w-[420px]" />
              <h3 className="mt-8 text-[36px] leading-tight font-extrabold">
                {name}
              </h3>
              <p className="mt-3 text-muted">{text}</p>
              <div className="mt-8 flex items-end justify-between gap-4">
                <ul className="flex w-full flex-wrap gap-2 sm:w-auto">
                  {sizes.map((size) => (
                    <li
                      key={size}
                      className="rounded-pill bg-white px-4 py-2 text-sm font-semibold"
                    >
                      {size}
                    </li>
                  ))}
                </ul>
                <span
                  aria-hidden="true"
                  className="absolute top-6 right-6 flex size-14 shrink-0 items-center justify-center rounded-pill bg-abyss text-white transition-colors group-hover:bg-sea-deep sm:static"
                >
                  <ArrowRightIcon />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
