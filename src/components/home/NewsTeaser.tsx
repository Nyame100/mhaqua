import Link from "next/link";
import type { ComponentProps } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface NewsTeaserItem {
  category: string;
  title: string;
  photoCaption: string;
  photoTone: ComponentProps<typeof PhotoPlaceholder>["tone"];
}

// Placeholder articles until the News section is built; every card links
// to /news for now.
const news: NewsTeaserItem[] = [
  {
    category: "Feed",
    title: "MHAqua Feed now available in [new region]",
    photoCaption: "Feed bags being loaded",
    photoTone: "green",
  },
  {
    category: "Farming tips",
    title: "Five ways to keep pond water healthy",
    photoCaption: "Testing pond water",
    photoTone: "sea",
  },
  {
    category: "Company",
    title: "Inside our new hatchery",
    photoCaption: "Hatchery tanks",
    photoTone: "sea",
  },
];

export function NewsTeaser() {
  return (
    <Section tone="white" aria-labelledby="news-heading">
      <Container>
        <SectionHeading
          id="news-heading"
          eyebrow="News & insights"
          title="Latest from the farm."
          aside={
            <ButtonLink href="/news" variant="outline" arrow>
              All news
            </ButtonLink>
          }
        />

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {news.map((item) => (
            <Link
              key={item.title}
              href="/news"
              className="group block rounded-panel focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-sea-deep"
            >
              <PhotoPlaceholder
                caption={item.photoCaption}
                tone={item.photoTone}
                className="h-64"
              />
              <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
                <span className="rounded-pill bg-foam px-3 py-1 font-semibold text-sea-deep">
                  {item.category}
                </span>
                <span className="text-muted">[Date] · 4 min read</span>
              </div>
              <h3 className="mt-3 text-2xl leading-snug font-bold group-hover:text-sea-deep">
                {item.title}
              </h3>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
