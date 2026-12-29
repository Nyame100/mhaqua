import { Rings } from "@/components/illustrations/Rings";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

interface PageHeroProps {
  crumbs: Crumb[];
  title: string;
  lead?: string;
  eyebrow?: string;
  /** Sets the background, rings and eyebrow colour. */
  tone?: PageHeroTone;
}

type PageHeroTone = "default" | "green";

const toneClasses: Record<PageHeroTone, { bg: string; rings: string }> = {
  default: { bg: "bg-foam", rings: "text-sea" },
  green: { bg: "bg-leaf", rings: "text-green" },
};

export function PageHero({
  crumbs,
  title,
  lead,
  eyebrow,
  tone = "default",
}: PageHeroProps) {
  const { bg, rings } = toneClasses[tone];

  return (
    <section
      aria-labelledby="page-title"
      className={`relative overflow-hidden py-16 lg:py-24 ${bg}`}
    >
      <Rings
        className={`pointer-events-none absolute -top-64 -right-64 w-[44rem] ${rings}`}
      />
      <Container className="relative">
        <Breadcrumbs crumbs={crumbs} />
        {eyebrow && (
          <Eyebrow tone={tone} className="mt-8">
            {eyebrow}
          </Eyebrow>
        )}
        <h1
          id="page-title"
          className={`${eyebrow ? "mt-4" : "mt-8"} max-w-4xl font-display text-[42px] leading-[1.04] font-extrabold lg:text-[76px] lg:leading-[1]`}
        >
          {title}
        </h1>
        {lead && <p className="mt-6 max-w-2xl text-xl text-muted">{lead}</p>}
      </Container>
    </section>
  );
}
