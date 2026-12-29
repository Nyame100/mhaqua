import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import {
  ArrowRightIcon,
  DropIcon,
  HandshakeIcon,
  ShieldIcon,
} from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { Section } from "@/components/ui/Section";

interface Value {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  text: string;
}

const values: Value[] = [
  { icon: ShieldIcon, title: "Quality", text: "Consistent size and taste" },
  {
    icon: DropIcon,
    title: "Responsibility",
    text: "Clean water, healthy fish",
  },
  {
    icon: HandshakeIcon,
    title: "Partnership",
    text: "Growing with local farmers",
  },
];

export function WhoWeAre() {
  return (
    <Section tone="white" aria-labelledby="who-we-are-heading">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative lg:mr-8 lg:mb-8">
          <PhotoPlaceholder
            caption="The MHAqua team at the hatchery"
            className="h-80 lg:h-[560px]"
          />
          <div className="absolute right-4 bottom-20 max-w-[220px] rounded-card bg-green p-6 text-leaf lg:-right-8 lg:-bottom-8">
            <p className="font-display text-[46px] leading-none font-extrabold text-white">
              100%
            </p>
            <p className="mt-2 text-sm font-medium">
              of our fish are raised on MHAqua Feed
            </p>
          </div>
        </div>

        <div>
          <Eyebrow>Who we are</Eyebrow>
          <h2
            id="who-we-are-heading"
            className="mt-4 font-display text-[34px] leading-[1.08] font-extrabold lg:text-[52px] lg:leading-[1.04]"
          >
            We control every step, so you can trust every fish.
          </h2>
          <p className="mt-6 text-xl text-muted">
            We breed our own fingerlings, grow them in clean, monitored water
            and feed them with feed we make ourselves. Owning the whole chain
            means steady quality for buyers, and proven feed for farmers.
          </p>

          <ul className="mt-10 grid gap-6 sm:grid-cols-3">
            {values.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4 sm:block">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-foam text-sea-deep">
                  <Icon />
                </span>
                <div>
                  <h3 className="text-lg font-bold sm:mt-4">{title}</h3>
                  <p className="mt-1 text-sm text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          <Link
            href="/about"
            className="mt-10 inline-flex items-center gap-2 rounded-sm font-semibold text-sea-deep hover:text-abyss focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sea-deep"
          >
            Our story
            <ArrowRightIcon width={20} height={20} />
          </Link>
        </div>
      </Container>
    </Section>
  );
}
