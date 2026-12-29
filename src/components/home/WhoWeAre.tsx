import Link from "next/link";
import { companyValues } from "@/components/brand/values";
import { ArrowRightIcon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { Section } from "@/components/ui/Section";
import { ValueList } from "@/components/ui/ValueList";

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

          <ValueList items={companyValues} className="mt-10" />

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
