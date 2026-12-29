import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ComponentType, SVGProps } from "react";
import { SpeciesIllustration } from "@/components/fish/SpeciesIllustration";
import {
  ArrowRightIcon,
  CalendarIcon,
  ChatIcon,
  CheckIcon,
  FishIcon,
  ThermometerIcon,
  TruckIcon,
  WheatIcon,
} from "@/components/icons";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSpecies, species } from "@/data/fish";
import { siteConfig, waHref } from "@/lib/site";

interface Fact {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  value: string;
}

// Simple blocking route: params are read at the top and both species are prerendered.
export const instant = false;

export function generateStaticParams() {
  return species.map((fish) => ({ species: fish.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/our-fish/[species]">): Promise<Metadata> {
  const fish = getSpecies((await params).species);
  if (!fish) notFound();

  return {
    title: `${fish.name} | MHAqua`,
    description: `${fish.summary} ${fish.description}`,
  };
}

export default async function SpeciesPage({
  params,
}: PageProps<"/our-fish/[species]">) {
  const fish = getSpecies((await params).species);
  if (!fish) notFound();

  const isSea = fish.tone === "sea";
  const other = species.find((item) => item.slug !== fish.slug);
  const facts: Fact[] = [
    { icon: FishIcon, label: "Available as", value: fish.availableAs },
    { icon: CalendarIcon, label: "Harvest", value: fish.harvest },
    { icon: WheatIcon, label: "Fed on", value: "MHAqua Feed" },
    { icon: TruckIcon, label: "Delivery", value: fish.delivery },
  ];

  return (
    <main id="main">
      {/* Hero */}
      <section
        aria-labelledby="page-title"
        className="bg-foam pt-10 pb-18 lg:pt-14 lg:pb-28"
      >
        <Container>
          <Breadcrumbs
            crumbs={[
              { label: "Our Fish", href: "/our-fish" },
              { label: fish.name },
            ]}
          />

          <div className="mt-10 grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="rounded-panel bg-white p-8 lg:p-12">
                <SpeciesIllustration
                  illustration={fish.illustration}
                  className="mx-auto w-full max-w-[520px]"
                />
              </div>
              <div className="mt-4 hidden grid-cols-3 gap-4 sm:grid">
                {["Pond", "Harvest", "Dish"].map((caption) => (
                  <PhotoPlaceholder
                    key={caption}
                    caption={caption}
                    tone={fish.tone}
                    compact
                    className="h-36"
                  />
                ))}
              </div>
            </div>

            <div>
              <nav aria-label="Species">
                <ul className="flex flex-wrap gap-2">
                  {species.map((item) => {
                    const current = item.slug === fish.slug;
                    return (
                      <li key={item.slug}>
                        <Link
                          href={`/our-fish/${item.slug}`}
                          aria-current={current ? "page" : undefined}
                          className={`inline-flex rounded-pill border-2 px-5 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sea-deep ${
                            current
                              ? "border-abyss bg-abyss text-white"
                              : "border-line bg-white text-abyss hover:border-abyss"
                          }`}
                        >
                          {item.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <h1
                id="page-title"
                className="mt-8 font-display text-[42px] leading-[1.04] font-extrabold lg:text-[76px] lg:leading-[1]"
              >
                {fish.name}
              </h1>
              <p className="mt-2 text-lg text-muted italic">
                {fish.scientificName}
              </p>
              <p className="mt-6 text-xl">{fish.description}</p>

              <dl className="mt-8 grid gap-3 sm:grid-cols-2">
                {facts.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="flex items-start gap-3 rounded-card bg-white p-4"
                  >
                    <span
                      className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${
                        isSea ? "bg-foam text-sea-deep" : "bg-leaf text-green"
                      }`}
                    >
                      <Icon width={20} height={20} />
                    </span>
                    <div>
                      <dt className="text-sm text-muted">{label}</dt>
                      <dd className="font-semibold">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>

              <ButtonLink
                href="/contact"
                variant={isSea ? "primary" : "green"}
                arrow
                className="mt-8"
              >
                Order {fish.name}
              </ButtonLink>
              <p className="mt-5 flex items-center gap-2 text-sm text-muted">
                <ChatIcon width={18} height={18} />
                <span>
                  Quick question? WhatsApp us on{" "}
                  <a
                    href={waHref(siteConfig.whatsapp)}
                    className="rounded-sm font-semibold text-sea-deep underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sea-deep"
                  >
                    {siteConfig.whatsapp}
                  </a>
                </span>
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Sizes */}
      <Section tone="white" aria-labelledby="sizes-heading">
        <Container>
          <SectionHeading
            id="sizes-heading"
            eyebrow="Sizes"
            title="Choose the right size."
          />
          <ul className="mt-12 grid gap-5 lg:grid-cols-3">
            {fish.sizes.map((size, index) => {
              const dark = index === fish.sizes.length - 1;
              return (
                <li
                  key={size.stage}
                  className={`rounded-card p-8 ${
                    dark
                      ? "bg-abyss text-mist"
                      : "border border-line bg-white text-muted"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3
                      className={`text-xl font-bold ${dark ? "text-white" : "text-abyss"}`}
                    >
                      {size.stage}
                    </h3>
                    <span
                      className={`rounded-pill px-3 py-1 text-xs font-bold ${
                        dark ? "bg-abyss-2 text-mint" : "bg-foam text-sea-deep"
                      }`}
                    >
                      {size.availability}
                    </span>
                  </div>
                  <p
                    className={`mt-6 font-display text-4xl font-extrabold ${
                      dark ? "text-white" : "text-abyss"
                    }`}
                  >
                    {size.size}
                  </p>
                  <p className="mt-2 text-sm">Age: {size.age}</p>
                  <p className="mt-4">{size.bestFor}</p>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      {/* Raising */}
      <Section tone="foam" aria-labelledby="raising-heading">
        <Container>
          <SectionHeading
            id="raising-heading"
            eyebrow="How we raise them"
            title="Raised by us, start to finish."
            aside={
              <ButtonLink href="/farming" variant="outline" arrow>
                How we farm
              </ButtonLink>
            }
          />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {fish.raising.map((step) => (
              <li key={step.title} className="rounded-panel bg-white p-4">
                <PhotoPlaceholder
                  caption={step.photo}
                  tone={fish.tone}
                  className="h-56"
                />
                <div className="px-3 pt-6 pb-4">
                  <h3 className="text-xl font-bold">{step.title}</h3>
                  <p className="mt-2 text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Handling, cooking and the other species */}
      <div className="py-18 lg:py-28">
        <Container className="grid gap-6 lg:grid-cols-2">
          <section
            aria-labelledby="handling-heading"
            className="rounded-panel border border-line bg-white p-8 lg:p-10"
          >
            <span className="flex size-12 items-center justify-center rounded-2xl bg-foam text-sea-deep">
              <ThermometerIcon />
            </span>
            <h2 id="handling-heading" className="mt-6 text-3xl font-extrabold">
              Handling &amp; storage
            </h2>
            <ul className="mt-6 space-y-4">
              {fish.handling.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-pill bg-mint text-green-deep">
                    <CheckIcon width={14} height={14} strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="cooking-heading"
            className="rounded-panel bg-leaf p-8 lg:p-10"
          >
            <span className="flex size-12 items-center justify-center rounded-2xl bg-white text-green">
              <FishIcon />
            </span>
            <h2 id="cooking-heading" className="mt-6 text-3xl font-extrabold">
              Cooking ideas
            </h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {fish.cooking.map((idea) => (
                <li
                  key={idea}
                  className="rounded-pill bg-white px-4 py-2 font-semibold"
                >
                  {idea}
                </li>
              ))}
            </ul>
          </section>

          {other && (
            <section aria-labelledby="also-heading" className="lg:col-span-2">
              <Link
                href={`/our-fish/${other.slug}`}
                className={`group flex flex-col items-center gap-8 rounded-panel p-8 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-sea-deep sm:flex-row lg:p-10 ${
                  other.tone === "sea" ? "bg-foam" : "bg-leaf"
                }`}
              >
                <SpeciesIllustration
                  illustration={other.illustration}
                  className="w-full max-w-[260px] shrink-0"
                />
                <div className="flex-1">
                  <h2 id="also-heading">
                    {/* Eyebrow renders a <p>, which can't sit inside an h2. */}
                    <span
                      className={`flex items-center gap-2 font-body text-[13px] font-bold tracking-[0.14em] uppercase ${
                        other.tone === "sea" ? "text-sea-deep" : "text-green"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="size-2 rounded-pill bg-current"
                      />
                      Also from MHAqua
                    </span>
                    <span className="mt-3 block font-display text-4xl font-extrabold">
                      {other.name}
                    </span>
                  </h2>
                  <p className="mt-2 text-muted">{other.summary}</p>
                </div>
                <span
                  aria-hidden="true"
                  className="flex size-14 shrink-0 items-center justify-center self-end rounded-pill bg-abyss text-white transition-colors group-hover:bg-sea-deep sm:self-center"
                >
                  <ArrowRightIcon />
                </span>
              </Link>
            </section>
          )}
        </Container>
      </div>

      <CtaBand
        title={`Order ${fish.name} for this week.`}
        text="Live, fresh or ready to cook. Pickup or delivery."
        primary={{ label: "Send an enquiry", href: "/contact" }}
      />
    </main>
  );
}
