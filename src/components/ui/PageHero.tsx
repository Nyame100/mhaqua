import { Rings } from "@/components/illustrations/Rings";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";

interface PageHeroProps {
  crumbs: Crumb[];
  title: string;
  lead?: string;
}

export function PageHero({ crumbs, title, lead }: PageHeroProps) {
  return (
    <section
      aria-labelledby="page-title"
      className="relative overflow-hidden bg-foam py-16 lg:py-24"
    >
      <Rings className="pointer-events-none absolute -top-64 -right-64 w-[44rem] text-sea" />
      <Container className="relative">
        <Breadcrumbs crumbs={crumbs} />
        <h1
          id="page-title"
          className="mt-8 max-w-4xl font-display text-[42px] leading-[1.04] font-extrabold lg:text-[76px] lg:leading-[1]"
        >
          {title}
        </h1>
        {lead && <p className="mt-6 max-w-2xl text-xl text-muted">{lead}</p>}
      </Container>
    </section>
  );
}
