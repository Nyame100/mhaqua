import type { Metadata } from "next";
import type { ComponentType, SVGProps } from "react";
import { SpeciesIllustration } from "@/components/fish/SpeciesIllustration";
import {
  CalendarIcon,
  ChatIcon,
  MailIcon,
  PlusIcon,
  TruckIcon,
} from "@/components/icons";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { species, type FishSpecies } from "@/data/fish";

export const metadata: Metadata = {
  title: "Our fish | MHAqua",
};

interface OrderStep {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  text: string;
}

const orderSteps: OrderStep[] = [
  {
    icon: ChatIcon,
    title: "Send an enquiry",
    text: "Use the form, call us or send a WhatsApp.",
  },
  {
    icon: MailIcon,
    title: "Get a quote",
    text: "Price and availability within [X] hours.",
  },
  {
    icon: CalendarIcon,
    title: "Confirm",
    text: "Agree the date and pay by [methods].",
  },
  {
    icon: TruckIcon,
    title: "Pickup or delivery",
    text: "From the farm or delivered across [region].",
  },
];

interface Faq {
  question: string;
  answer: string;
}

const faqs: Faq[] = [
  {
    question: "Do you deliver? Where?",
    answer:
      "Yes, across [region]. Delivery is priced by distance and volume; pickup from the farm is free.",
  },
  { question: "How are fingerlings transported?", answer: "[Answer]" },
  { question: "Can I set up a weekly order?", answer: "[Answer]" },
  { question: "Do you sell to individuals?", answer: "[Answer]" },
];

function availableAsList(value: string) {
  return value
    .split(", ")
    .map((item) => item.charAt(0).toUpperCase() + item.slice(1));
}

interface SpeciesCardProps {
  fish: FishSpecies;
}

function SpeciesCard({ fish }: SpeciesCardProps) {
  const isSea = fish.tone === "sea";
  const headingId = `${fish.slug}-heading`;

  return (
    <section
      aria-labelledby={headingId}
      className={`flex flex-col rounded-panel p-8 lg:p-10 ${
        isSea ? "bg-foam" : "bg-leaf"
      }`}
    >
      <SpeciesIllustration
        illustration={fish.illustration}
        className="mx-auto w-full max-w-[460px]"
      />
      <h2
        id={headingId}
        className="mt-8 text-[40px] leading-tight font-extrabold"
      >
        {fish.name}
      </h2>
      <p className="text-muted italic">{fish.scientificName}</p>
      <p className="mt-4 text-lg">{fish.summary}</p>
      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Available as">
        {availableAsList(fish.availableAs).map((item) => (
          <li
            key={item}
            className="rounded-pill bg-white px-4 py-2 text-sm font-semibold"
          >
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap gap-3 pt-8">
        <ButtonLink
          href={`/our-fish/${fish.slug}`}
          variant={isSea ? "primary" : "green"}
          arrow
        >
          View {fish.name}
        </ButtonLink>
        <ButtonLink href="/contact" variant="outline">
          Order
        </ButtonLink>
      </div>
    </section>
  );
}

export default function OurFishPage() {
  // Rows follow the first species' stages; "Best for" and "Minimum order"
  // are shared across species, so they come from that row too.
  const [first] = species;
  const catfish = species.find((item) => item.slug === "catfish");
  const tilapia = species.find((item) => item.slug === "tilapia");
  const sizeFor = (fish: FishSpecies | undefined, stage: string) =>
    fish?.sizes.find((size) => size.stage === stage)?.size ?? "–";

  return (
    <main id="main">
      <PageHero
        crumbs={[{ label: "Our Fish" }]}
        title="Fresh catfish and tilapia, raised right."
        lead="From fingerlings for farmers to table-size fish for markets and kitchens. Bred in our hatchery, grown on MHAqua Feed."
      />

      <div className="py-18 lg:py-28">
        <Container className="grid gap-6 lg:grid-cols-2">
          {species.map((fish) => (
            <SpeciesCard key={fish.slug} fish={fish} />
          ))}
        </Container>
      </div>

      <Section tone="foam" aria-labelledby="sizes-heading">
        <Container>
          <SectionHeading
            id="sizes-heading"
            eyebrow="What you can buy"
            title="Sizes, and who they're for."
          />
          <div className="mt-12 overflow-x-auto rounded-card border border-line bg-white">
            <table className="w-full min-w-[720px] text-left">
              <thead className="bg-mist/50 text-sm">
                <tr>
                  <th scope="col" className="px-6 py-4 font-bold">
                    Product
                  </th>
                  <th scope="col" className="px-6 py-4 font-bold">
                    Catfish
                  </th>
                  <th scope="col" className="px-6 py-4 font-bold">
                    Tilapia
                  </th>
                  <th scope="col" className="px-6 py-4 font-bold">
                    Best for
                  </th>
                  <th scope="col" className="px-6 py-4 font-bold">
                    Minimum order
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {first.sizes.map((row) => (
                  <tr key={row.stage}>
                    <th scope="row" className="px-6 py-5 font-bold">
                      {row.stage}
                    </th>
                    <td className="px-6 py-5">{sizeFor(catfish, row.stage)}</td>
                    <td className="px-6 py-5">{sizeFor(tilapia, row.stage)}</td>
                    <td className="px-6 py-5 text-muted">{row.bestFor}</td>
                    <td className="px-6 py-5">{row.minOrder}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      <Section tone="white" aria-labelledby="ordering-heading">
        <Container>
          <SectionHeading
            id="ordering-heading"
            eyebrow="Ordering"
            title="How ordering works."
          />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {orderSteps.map(({ icon: Icon, title, text }, index) => (
              <li
                key={title}
                className="relative rounded-card border border-line bg-white p-7"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-6 right-7 font-display text-5xl leading-none font-extrabold text-mist"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex size-12 items-center justify-center rounded-2xl bg-foam text-sea-deep">
                  <Icon />
                </span>
                <h3 className="mt-6 text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section tone="foam" aria-labelledby="faq-heading">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <SectionHeading
            id="faq-heading"
            eyebrow="FAQ"
            title="Good to know."
          />
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-card border border-line bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-card px-6 py-5 text-lg font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sea-deep [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-pill bg-foam text-sea-deep transition-transform group-open:rotate-45">
                    <PlusIcon width={18} height={18} />
                  </span>
                </summary>
                <p className="px-6 pb-6 text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand
        title="Need fish this week?"
        text="Tell us the species, size and quantity."
        primary={{ label: "Order fish", href: "/contact" }}
        className="pt-18 lg:pt-28"
      />
    </main>
  );
}
