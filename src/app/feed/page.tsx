import type { Metadata } from "next";
import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import {
  ArrowRightIcon,
  FishIcon,
  ScaleIcon,
  ShieldIcon,
  StoreIcon,
  TruckIcon,
} from "@/components/icons";
import { FeedBag } from "@/components/illustrations/FeedBag";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { products } from "@/data/feed";
import { siteConfig, waHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "MHAqua Feed | MHAqua",
};

interface Reason {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  text: string;
}

const reasons: Reason[] = [
  {
    icon: FishIcon,
    title: "Tested on our own farm",
    text: "Every batch feeds our own catfish and tilapia before it reaches you.",
  },
  {
    icon: ShieldIcon,
    title: "Consistent batches",
    text: "The same recipe and quality checks, bag after bag.",
  },
  {
    icon: ScaleIcon,
    title: "The right pellet for each stage",
    text: "Starter, Grower and Finisher, sized for the fish you're feeding.",
  },
  {
    icon: TruckIcon,
    title: "Local supply and delivery",
    text: "Made locally, with delivery and stockists across [region].",
  },
];

export default function FeedPage() {
  return (
    <main id="main">
      <PageHero
        crumbs={[{ label: "MHAqua Feed" }]}
        eyebrow="MHAqua Feed"
        tone="green"
        title="Feed made by fish farmers, for fish farmers."
        lead="Every bag is tested on our own catfish and tilapia ponds before it reaches yours."
      />

      {/* The range */}
      <Section tone="white" aria-labelledby="range-heading">
        <Container>
          <SectionHeading
            id="range-heading"
            eyebrow="The range"
            tone="green"
            title="One feed for every stage."
          />
          <ul className="mt-12 grid gap-6 lg:grid-cols-3">
            {products.map((product) => (
              <li
                key={product.slug}
                className="flex flex-col rounded-panel bg-leaf p-8"
              >
                <FeedBag
                  stage={product.slug}
                  className="mx-auto w-full max-w-[220px]"
                />
                <h3 className="mt-8 text-3xl font-extrabold">{product.name}</h3>
                <p className="text-muted">{product.stage}</p>
                <dl className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-card bg-white p-4">
                    <dt className="text-sm text-muted">Protein</dt>
                    <dd className="font-display text-xl font-extrabold">
                      {product.protein}
                    </dd>
                  </div>
                  <div className="rounded-card bg-white p-4">
                    <dt className="text-sm text-muted">Pellet size</dt>
                    <dd className="font-display text-xl font-extrabold">
                      {product.pelletSize}
                    </dd>
                  </div>
                </dl>
                <div className="mt-auto flex flex-wrap gap-3 pt-8">
                  <ButtonLink
                    href={`/feed/${product.slug}`}
                    variant="green"
                    arrow
                  >
                    View {product.name}
                  </ButtonLink>
                  <ButtonLink href="/contact" variant="outline">
                    Order
                  </ButtonLink>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Why MHAqua Feed */}
      <Section tone="leaf" aria-labelledby="why-heading">
        <Container>
          <SectionHeading
            id="why-heading"
            eyebrow="Why MHAqua Feed"
            tone="green"
            title="Proven in our ponds first."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-card bg-white p-7">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-leaf text-green">
                  <Icon />
                </span>
                <h3 className="mt-6 text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Feeding programme */}
      <Section tone="white" aria-labelledby="programme-heading">
        <Container>
          <SectionHeading
            id="programme-heading"
            eyebrow="Feeding programme"
            tone="green"
            title="Which feed, when."
          />
          <div className="mt-12 overflow-x-auto rounded-card border border-line bg-white">
            <table
              aria-labelledby="programme-heading"
              className="w-full min-w-[640px] text-left"
            >
              <thead className="bg-leaf text-sm">
                <tr>
                  <th scope="col" className="px-6 py-4 font-bold">
                    Stage
                  </th>
                  <th scope="col" className="px-6 py-4 font-bold">
                    Fish weight
                  </th>
                  <th scope="col" className="px-6 py-4 font-bold">
                    Product
                  </th>
                  <th scope="col" className="px-6 py-4 font-bold">
                    Pellet size
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {products.map((product) => (
                  <tr key={product.slug}>
                    <th scope="row" className="px-6 py-5 font-bold">
                      {product.stage}
                    </th>
                    <td className="px-6 py-5">{product.fishWeight}</td>
                    <td className="px-6 py-5">
                      <Link
                        href={`/feed/${product.slug}`}
                        className="rounded-sm font-semibold text-green underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green"
                      >
                        MHAqua {product.name}
                      </Link>
                    </td>
                    <td className="px-6 py-5">{product.pelletSize}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      {/* Where to buy */}
      <Section tone="green" aria-labelledby="buy-heading">
        <Container>
          <SectionHeading
            id="buy-heading"
            eyebrow="Where to buy"
            tone="onDark"
            title="Buy direct, or from a stockist near you."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="flex flex-col rounded-panel bg-white p-8 text-abyss lg:p-10">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-leaf text-green">
                <TruckIcon />
              </span>
              <h3 className="mt-6 text-2xl font-bold text-abyss">
                Buy direct from the farm
              </h3>
              <p className="mt-3 text-muted">
                Order by the bag or in bulk. Pick up from the farm or have it
                delivered across [region].
              </p>
              <ButtonLink
                href="/contact"
                variant="green"
                arrow
                className="mt-8 self-start"
              >
                Order feed
              </ButtonLink>
            </div>
            <div className="flex flex-col rounded-panel bg-green-deep p-8 lg:p-10">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-green text-mint">
                <StoreIcon />
              </span>
              <h3 className="mt-6 text-2xl font-bold">From a stockist</h3>
              <p className="mt-3">[stockist list]</p>
              <Link
                href="/partner#stockists"
                className="mt-8 inline-flex items-center gap-2 self-start rounded-sm font-semibold text-mint hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint"
              >
                Become a stockist
                <ArrowRightIcon width={20} height={20} />
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      <CtaBand
        title="Need feed for your ponds?"
        text="Tell us the product and how many bags you need."
        primary={{ label: "Order feed", href: "/contact" }}
        secondary={{ label: "WhatsApp us", href: waHref(siteConfig.whatsapp) }}
        className="pt-18 lg:pt-28"
      />
    </main>
  );
}
