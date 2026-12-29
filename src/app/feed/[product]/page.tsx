import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ComponentType, SVGProps } from "react";
import {
  ArrowRightIcon,
  ChatIcon,
  CheckIcon,
  DropIcon,
  LeafIcon,
  ScaleIcon,
  StoreIcon,
} from "@/components/icons";
import { FeedBag } from "@/components/illustrations/FeedBag";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { PillSwitch } from "@/components/ui/PillSwitch";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProduct, products } from "@/data/feed";
import { siteConfig, waHref } from "@/lib/site";

interface Fact {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  value: string;
}

// Simple blocking route: params are read at the top and all three products are prerendered.
export const instant = false;

export function generateStaticParams() {
  return products.map((product) => ({ product: product.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/feed/[product]">): Promise<Metadata> {
  const product = getProduct((await params).product);
  if (!product) notFound();

  return {
    title: `${product.name} | MHAqua`,
    description: `${product.tagline} ${product.description}`,
  };
}

export default async function FeedProductPage({
  params,
}: PageProps<"/feed/[product]">) {
  const product = getProduct((await params).product);
  if (!product) notFound();

  const others = products.filter((item) => item.slug !== product.slug);
  const facts: Fact[] = [
    { icon: LeafIcon, label: "Protein", value: product.protein },
    { icon: DropIcon, label: "Fat", value: product.fat },
    { icon: ScaleIcon, label: "Pellet size", value: product.pelletSize },
    { icon: StoreIcon, label: "Bag size", value: product.bagSize },
  ];

  return (
    <main id="main">
      {/* Hero */}
      <section
        aria-labelledby="page-title"
        className="bg-leaf pt-10 pb-18 lg:pt-14 lg:pb-28"
      >
        <Container>
          <Breadcrumbs
            crumbs={[
              { label: "MHAqua Feed", href: "/feed" },
              { label: product.name },
            ]}
          />

          <div className="mt-10 grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="rounded-panel bg-white p-8 lg:p-12">
              <FeedBag
                stage={product.slug}
                className="mx-auto w-full max-w-[340px]"
              />
            </div>

            <div>
              <PillSwitch
                label="Products"
                items={products.map((item) => ({
                  label: item.name,
                  href: `/feed/${item.slug}`,
                }))}
                currentHref={`/feed/${product.slug}`}
              />

              <h1
                id="page-title"
                className="mt-8 font-display text-[42px] leading-[1.04] font-extrabold lg:text-[76px] lg:leading-[1]"
              >
                {product.name}
              </h1>
              <p className="mt-2 text-lg font-semibold text-green">
                {product.stage}
              </p>
              <p className="mt-6 text-xl">{product.description}</p>

              <dl className="mt-8 grid gap-3 sm:grid-cols-2">
                {facts.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="flex items-start gap-3 rounded-card bg-white p-4"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-leaf text-green">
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
                variant="green"
                arrow
                className="mt-8"
              >
                Order {product.name}
              </ButtonLink>
              <p className="mt-5 flex items-center gap-2 text-sm text-muted">
                <ChatIcon width={18} height={18} />
                <span>
                  Quick question? WhatsApp us on{" "}
                  <a
                    href={waHref(siteConfig.whatsapp)}
                    className="rounded-sm font-semibold text-green underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green"
                  >
                    {siteConfig.whatsapp}
                  </a>
                </span>
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Feeding guide */}
      <Section tone="white" aria-labelledby="guide-heading">
        <Container>
          <SectionHeading
            id="guide-heading"
            eyebrow="Feeding guide"
            tone="green"
            title={`How to feed ${product.name}.`}
          />
          <div className="mt-12 overflow-x-auto rounded-card border border-line bg-white">
            <table
              aria-labelledby="guide-heading"
              className="w-full min-w-[640px] text-left"
            >
              <thead className="bg-leaf text-sm">
                <tr>
                  <th scope="col" className="px-6 py-4 font-bold">
                    Fish weight
                  </th>
                  <th scope="col" className="px-6 py-4 font-bold">
                    Pellet size
                  </th>
                  <th scope="col" className="px-6 py-4 font-bold">
                    Feeding rate
                  </th>
                  <th scope="col" className="px-6 py-4 font-bold">
                    Feeds per day
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {product.feedingGuide.map((row, index) => (
                  <tr key={index}>
                    <th scope="row" className="px-6 py-5 font-bold">
                      {row.fishWeight}
                    </th>
                    <td className="px-6 py-5">{row.pelletSize}</td>
                    <td className="px-6 py-5">{row.feedingRate}</td>
                    <td className="px-6 py-5">{row.feedsPerDay}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      {/* Analysis and storage */}
      <div className="bg-leaf py-18 lg:py-28">
        <Container className="grid gap-6 lg:grid-cols-2">
          <section
            aria-labelledby="analysis-heading"
            className="rounded-panel bg-white p-8 lg:p-10"
          >
            <h2 id="analysis-heading" className="text-3xl font-extrabold">
              Nutritional analysis
            </h2>
            <table
              aria-labelledby="analysis-heading"
              className="mt-6 w-full text-left"
            >
              <thead className="sr-only">
                <tr>
                  <th scope="col">Nutrient</th>
                  <th scope="col">Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {product.analysis.map((row) => (
                  <tr key={row.label}>
                    <th scope="row" className="py-4 font-semibold">
                      {row.label}
                    </th>
                    <td className="py-4 text-right font-display text-lg font-extrabold">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section
            aria-labelledby="storage-heading"
            className="rounded-panel bg-white p-8 lg:p-10"
          >
            <h2 id="storage-heading" className="text-3xl font-extrabold">
              Storage &amp; handling
            </h2>
            <ul className="mt-6 space-y-4">
              {product.storage.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-pill bg-mint text-green-deep">
                    <CheckIcon width={14} height={14} strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </Container>
      </div>

      {/* Other products */}
      <Section tone="white" aria-labelledby="others-heading">
        <Container>
          <SectionHeading
            id="others-heading"
            eyebrow="The range"
            tone="green"
            title="Other products."
          />
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {others.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/feed/${item.slug}`}
                  className="group flex items-center gap-6 rounded-panel bg-leaf p-6 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-green sm:p-8"
                >
                  <FeedBag
                    stage={item.slug}
                    className="w-24 shrink-0 sm:w-32"
                  />
                  <div className="flex-1">
                    <h3 className="text-2xl font-extrabold">{item.name}</h3>
                    <p className="mt-1 text-muted">{item.stage}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="flex size-14 shrink-0 items-center justify-center rounded-pill bg-abyss text-white transition-colors group-hover:bg-green"
                  >
                    <ArrowRightIcon />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaBand
        title={`Order ${product.name} for your ponds.`}
        text="By the bag or in bulk. Pickup or delivery."
        primary={{ label: "Send an enquiry", href: "/contact" }}
      />
    </main>
  );
}
