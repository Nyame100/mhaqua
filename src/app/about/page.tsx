import type { Metadata } from "next";
import { companyValues } from "@/components/brand/values";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MediaSplit } from "@/components/ui/MediaSplit";
import { PageHero } from "@/components/ui/PageHero";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatsBar, type Stat } from "@/components/ui/StatsBar";
import { ValueList } from "@/components/ui/ValueList";

export const metadata: Metadata = {
  title: "About | MHAqua",
  description:
    "How MHAqua started, what we stand for and the people behind the farm.",
};

interface Milestone {
  year: string;
  text: string;
}

const milestones: Milestone[] = [
  { year: "[Year]", text: "MHAqua founded with [X] ponds" },
  { year: "[Year]", text: "Our own hatchery opens" },
  { year: "[Year]", text: "MHAqua Feed launched" },
  { year: "[Year]", text: "[First stockist]" },
  { year: "[Year]", text: "[Milestone]" },
];

const stats: Stat[] = [
  { value: "[Year]", label: "founded" },
  { value: "[X]", label: "ponds and tanks" },
  { value: "[X] t", label: "fish a year" },
  { value: "[X]", label: "staff" },
];

interface Person {
  name: string;
  role: string;
}

const people: Person[] = [
  { name: "[Name]", role: "[Role]" },
  { name: "[Name]", role: "[Role]" },
  { name: "[Name]", role: "[Role]" },
];

export default function AboutPage() {
  return (
    <main id="main">
      <PageHero
        crumbs={[{ label: "About" }]}
        eyebrow="About us"
        title="A family farm, built to feed [region]."
        lead="We breed, grow and feed our own catfish and tilapia, all on one farm in [location]."
      />

      {/* Our story */}
      <Section tone="white" aria-labelledby="story-heading">
        <Container>
          <MediaSplit photoCaption="[Founders] at the first ponds">
            <Eyebrow>Our story</Eyebrow>
            <h2
              id="story-heading"
              className="mt-4 font-display text-[34px] leading-[1.08] font-extrabold lg:text-[52px] lg:leading-[1.04]"
            >
              How it started.
            </h2>
            <p className="mt-6 text-xl text-muted">
              MHAqua was started in [founding year] by [founder name(s)], with
              [X] ponds and [how it started].
            </p>
            <p className="mt-4 text-lg text-muted">
              Today we run our own hatchery, raise catfish and tilapia, and make
              MHAqua Feed, the feed our own fish are raised on.
            </p>
          </MediaSplit>
        </Container>
      </Section>

      {/* Values */}
      <Section tone="foam" aria-labelledby="values-heading">
        <Container>
          <SectionHeading
            id="values-heading"
            eyebrow="Our values"
            title="What we stand for."
          />
          <ValueList
            items={companyValues}
            tileClassName="bg-white text-sea-deep"
            className="mt-12"
          />
        </Container>
      </Section>

      {/* Milestones */}
      <Section tone="white" aria-labelledby="milestones-heading">
        <Container>
          <SectionHeading
            id="milestones-heading"
            eyebrow="Milestones"
            title="How we got here."
          />
          <ol className="mt-12 border-l-2 border-line">
            {milestones.map((milestone, index) => (
              <li key={index} className="relative pb-10 pl-8 last:pb-0">
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-[9px] size-4 rounded-pill border-4 border-white bg-sea-deep"
                />
                <p className="font-display text-2xl font-extrabold text-sea-deep">
                  {milestone.year}
                </p>
                <p className="mt-1 text-lg">{milestone.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <StatsBar
        stats={stats}
        heading={{
          id: "glance-heading",
          eyebrow: "At a glance",
          title: "MHAqua in numbers.",
        }}
      />

      {/* People */}
      <Section tone="white" aria-labelledby="people-heading">
        <Container>
          <SectionHeading
            id="people-heading"
            eyebrow="The people"
            title="The team behind the farm."
          />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {people.map((person, index) => (
              <li key={index}>
                <PhotoPlaceholder
                  caption={person.name}
                  className="h-80"
                  compact
                />
                <h3 className="mt-5 text-xl font-bold">{person.name}</h3>
                <p className="mt-1 text-muted">{person.role}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaBand
        title="Work with us"
        text="Buy our fish, stock our feed or grow with us as a partner."
        primary={{ label: "Partner with us", href: "/partner" }}
        secondary={{ label: "Careers", href: "/careers" }}
      />
    </main>
  );
}
