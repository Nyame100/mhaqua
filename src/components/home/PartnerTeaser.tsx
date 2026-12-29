import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import {
  ArrowRightIcon,
  HandshakeIcon,
  StoreIcon,
  UsersIcon,
} from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface PartnerType {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  text: string;
  action: string;
  /** Section id on /partner. */
  anchor: "buyers" | "stockists" | "farmers";
}

const partnerTypes: PartnerType[] = [
  {
    icon: StoreIcon,
    title: "Wholesale buyers",
    text: "Markets, hotels, restaurants and retailers. A steady supply of fresh fish on your schedule.",
    action: "Request a supply quote",
    anchor: "buyers",
  },
  {
    icon: HandshakeIcon,
    title: "Feed distributors",
    text: "Stock MHAqua Feed in your area. We support you with pricing, supply and training.",
    action: "Apply to distribute",
    anchor: "stockists",
  },
  {
    icon: UsersIcon,
    title: "Fish farmers",
    text: "Fingerlings, feed and practical advice from a farm that does it every day.",
    action: "Talk to our team",
    anchor: "farmers",
  },
];

export function PartnerTeaser() {
  return (
    <Section tone="foam" aria-labelledby="partner-heading">
      <Container>
        <SectionHeading
          id="partner-heading"
          eyebrow="Partner with us"
          title="Grow with MHAqua."
          aside={
            <p className="text-lg text-muted">
              Whether you buy fish, sell feed or farm fish yourself,
              there&apos;s a way to work with us.
            </p>
          }
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {partnerTypes.map(({ icon: Icon, title, text, action, anchor }) => (
            <Link
              key={title}
              href={`/partner#${anchor}`}
              className="group flex flex-col rounded-card border border-line bg-white p-8 transition-colors hover:border-sea-deep focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-sea-deep"
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-foam text-sea-deep">
                <Icon />
              </span>
              <h3 className="mt-6 text-2xl font-bold">{title}</h3>
              <p className="mt-3 text-muted">{text}</p>
              <span className="mt-auto inline-flex items-center gap-2 pt-8 font-semibold text-sea-deep group-hover:text-abyss">
                {action}
                <ArrowRightIcon width={20} height={20} />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
