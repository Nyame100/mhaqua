import type { Metadata } from "next";
import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import {
  ArrowRightIcon,
  ChatIcon,
  CheckIcon,
  HandshakeIcon,
  PhoneIcon,
  StoreIcon,
  TruckIcon,
  UsersIcon,
} from "@/components/icons";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Faq, type FaqItem } from "@/components/ui/Faq";
import { MediaSplit } from "@/components/ui/MediaSplit";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StepCards, type StepItem } from "@/components/ui/StepCards";

export const metadata: Metadata = {
  title: "Partner with us | MHAqua",
  description:
    "Work with MHAqua as a feed stockist, a bulk fish buyer or a fish farmer.",
};

interface PartnerWay {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  text: string;
  anchor: string;
}

const ways: PartnerWay[] = [
  {
    icon: StoreIcon,
    title: "Stockists",
    text: "Stock MHAqua Feed in your area.",
    anchor: "stockists",
  },
  {
    icon: HandshakeIcon,
    title: "Bulk buyers",
    text: "A steady supply of fresh fish for your business.",
    anchor: "buyers",
  },
  {
    icon: UsersIcon,
    title: "Farmers",
    text: "Fingerlings, feed and practical advice.",
    anchor: "farmers",
  },
];

const steps: StepItem[] = [
  {
    icon: ChatIcon,
    title: "Get in touch",
    text: "Tell us what you're looking for.",
  },
  {
    icon: PhoneIcon,
    title: "We call or visit",
    text: "[We call you or visit within [X] days.]",
  },
  {
    icon: HandshakeIcon,
    title: "Agree terms",
    text: "[Volumes, pricing and terms agreed together.]",
  },
  {
    icon: TruckIcon,
    title: "Start",
    text: "First delivery or first order.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is there a minimum order?",
    answer: "[Minimum order for stockists and buyers.]",
  },
  { question: "What are the payment terms?", answer: "[Payment terms.]" },
  {
    question: "Do you deliver to stockists and buyers?",
    answer: "Yes, across [region]. [Delivery terms.]",
  },
  { question: "Can I visit the farm first?", answer: "[Answer]" },
  {
    question: "Do you offer training for new farmers?",
    answer: "Yes, we train young farmers in [region]. [Training details.]",
  },
];

const h2Class =
  "mt-4 font-display text-[34px] leading-[1.08] font-extrabold lg:text-[52px] lg:leading-[1.04]";

interface CheckListProps {
  title: string;
  items: string[];
}

function CheckList({ title, items }: CheckListProps) {
  return (
    <div className="mt-8">
      <h3 className="text-lg font-bold">{title}</h3>
      <ul className="mt-3 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-pill bg-mint text-green-deep">
              <CheckIcon width={14} height={14} strokeWidth={3} />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PartnerPage() {
  return (
    <main id="main">
      <PageHero
        crumbs={[{ label: "Partner with us" }]}
        eyebrow="Partner with us"
        title="Grow with MHAqua."
        lead="Whether you sell feed, buy fish in bulk or farm fish yourself, there's a way to work with us."
      />

      {/* Ways to partner */}
      <Section tone="white" aria-labelledby="ways-heading">
        <Container>
          <SectionHeading
            id="ways-heading"
            eyebrow="Ways to partner"
            title="Three ways to work with us."
          />
          <ul className="mt-12 grid gap-6 lg:grid-cols-3">
            {ways.map(({ icon: Icon, title, text, anchor }) => (
              <li key={anchor}>
                <Link
                  href={`#${anchor}`}
                  className="group flex h-full flex-col rounded-card border border-line bg-white p-8 transition-colors hover:border-sea-deep focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-sea-deep"
                >
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-foam text-sea-deep">
                    <Icon />
                  </span>
                  <h3 className="mt-6 text-2xl font-bold">{title}</h3>
                  <p className="mt-3 text-muted">{text}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-8 font-semibold text-sea-deep group-hover:text-abyss">
                    Find out more
                    <ArrowRightIcon width={20} height={20} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Stockists */}
      <Section tone="foam" id="stockists" aria-labelledby="stockists-heading">
        <Container>
          <MediaSplit photoCaption="Feed bags in a stockist's shop">
            <Eyebrow>Stockists</Eyebrow>
            <h2 id="stockists-heading" className={h2Class}>
              Become an MHAqua Feed stockist.
            </h2>
            <CheckList
              title="What you get"
              items={[
                "Reliable supply of MHAqua Feed",
                "[Margin]",
                "[Marketing support]",
              ]}
            />
            <CheckList title="What we ask" items={["[Minimum order]"]} />
            <ButtonLink
              href="/contact?topic=stockist"
              variant="primary"
              arrow
              className="mt-10"
            >
              Become a stockist
            </ButtonLink>
          </MediaSplit>
        </Container>
      </Section>

      {/* Bulk buyers */}
      <Section tone="white" id="buyers" aria-labelledby="buyers-heading">
        <Container>
          <MediaSplit photoCaption="Harvest ready for collection" reverse>
            <Eyebrow>Bulk buyers</Eyebrow>
            <h2 id="buyers-heading" className={h2Class}>
              Fresh fish, supplied to order.
            </h2>
            <CheckList
              title="Who we supply"
              items={["Markets", "Restaurants", "Hotels", "Wholesalers"]}
            />
            <CheckList
              title="What we offer"
              items={["Regular harvests", "Sizes to order", "[Delivery]"]}
            />
            <dl className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="rounded-card bg-foam p-4">
                <dt className="text-sm text-muted">Minimum order</dt>
                <dd className="font-semibold">[Minimum order]</dd>
              </div>
              <div className="rounded-card bg-foam p-4">
                <dt className="text-sm text-muted">Payment</dt>
                <dd className="font-semibold">[Payment terms]</dd>
              </div>
            </dl>
            <ButtonLink
              href="/contact?topic=buyer"
              variant="primary"
              arrow
              className="mt-10"
            >
              Talk to us about supply
            </ButtonLink>
          </MediaSplit>
        </Container>
      </Section>

      {/* Farmers */}
      <Section tone="leaf" id="farmers" aria-labelledby="farmers-heading">
        <Container>
          <MediaSplit
            photoCaption="Fingerlings ready for stocking"
            photoTone="green"
          >
            <Eyebrow tone="green">Farmers</Eyebrow>
            <h2 id="farmers-heading" className={h2Class}>
              Start farming with us.
            </h2>
            <CheckList
              title="What we offer"
              items={[
                "Fingerlings from our hatchery",
                "MHAqua Feed for every stage",
                "Practical advice from a farm that does it every day",
                "Training for young farmers in [region]",
              ]}
            />
            <ButtonLink
              href="/contact?topic=farmer"
              variant="green"
              arrow
              className="mt-10"
            >
              Start farming with us
            </ButtonLink>
          </MediaSplit>
        </Container>
      </Section>

      {/* How it works */}
      <Section tone="white" aria-labelledby="how-heading">
        <Container>
          <SectionHeading
            id="how-heading"
            eyebrow="How it works"
            title="How it works."
          />
          <StepCards items={steps} className="mt-12" />
        </Container>
      </Section>

      {/* FAQ */}
      <Section tone="foam" aria-labelledby="faq-heading">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <SectionHeading
            id="faq-heading"
            eyebrow="FAQ"
            title="Good to know."
          />
          <Faq items={faqs} />
        </Container>
      </Section>

      <CtaBand
        title="Let's talk."
        text="Tell us how you'd like to work with MHAqua."
        primary={{ label: "Get in touch", href: "/contact?topic=partner" }}
        className="pt-18 lg:pt-28"
      />
    </main>
  );
}
