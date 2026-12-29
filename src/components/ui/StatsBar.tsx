import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export interface Stat {
  value: string;
  label: string;
}

interface StatsBarHeading {
  id: string;
  eyebrow: string;
  title: string;
}

interface StatsBarProps {
  stats: Stat[];
  /** Visible heading; the section is then labelled by its h2. */
  heading?: StatsBarHeading;
  /** Accessible name when there is no visible heading. */
  label?: string;
}

export function StatsBar({ stats, heading, label }: StatsBarProps) {
  return (
    <section
      aria-labelledby={heading?.id}
      aria-label={heading ? undefined : label}
      className={heading ? "bg-abyss pt-16 lg:pt-20" : "bg-abyss"}
    >
      <Container>
        {heading && (
          <>
            <Eyebrow tone="onDark">{heading.eyebrow}</Eyebrow>
            <h2
              id={heading.id}
              className="mt-4 font-display text-[34px] leading-[1.08] font-extrabold text-white lg:text-[52px] lg:leading-[1.04]"
            >
              {heading.title}
            </h2>
          </>
        )}
        <dl className="grid grid-cols-2 gap-y-10 py-12 lg:grid-cols-4 lg:gap-y-0 lg:divide-x lg:divide-abyss-2">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse gap-1 px-2 lg:px-8 lg:first:pl-0"
            >
              <dt className="text-sm text-mist">{stat.label}</dt>
              <dd className="font-display text-[44px] leading-none font-extrabold text-white">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
