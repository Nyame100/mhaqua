import { Rings } from "@/components/illustrations/Rings";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

interface CtaLink {
  label: string;
  href: string;
}

interface CtaBandProps {
  title: string;
  text: string;
  primary: CtaLink;
  secondary?: CtaLink;
  /** id for the h2; change it if a page renders more than one band. */
  id?: string;
  /** Extra classes for the section, e.g. top padding after a coloured section. */
  className?: string;
}

export function CtaBand({
  title,
  text,
  primary,
  secondary,
  id = "cta-heading",
  className = "",
}: CtaBandProps) {
  return (
    <section aria-labelledby={id} className={`pb-18 lg:pb-28 ${className}`}>
      <Container>
        <div className="relative overflow-hidden rounded-[36px] bg-sea p-7 text-white lg:p-18">
          <Rings className="pointer-events-none absolute -bottom-56 -left-56 w-[36rem] text-white" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div className="max-w-2xl">
              <h2
                id={id}
                className="font-display text-[32px] leading-[1.08] font-extrabold lg:text-[48px] lg:leading-[1.04]"
              >
                {title}
              </h2>
              <p className="mt-4 text-[19px] font-bold">{text}</p>
            </div>
            <div className="flex flex-wrap gap-4 lg:shrink-0">
              <ButtonLink href={primary.href} variant="light" arrow>
                {primary.label}
              </ButtonLink>
              {secondary && (
                <ButtonLink href={secondary.href} variant="outlineLight">
                  {secondary.label}
                </ButtonLink>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
