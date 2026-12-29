import { Container } from "@/components/ui/Container";

interface Stat {
  value: string;
  label: string;
}

const stats: Stat[] = [
  { value: "[X] t", label: "fish harvested a year" },
  { value: "[X]", label: "ponds and tanks" },
  { value: "[X] t", label: "MHAqua Feed a year" },
  { value: "[Year]", label: "farming since" },
];

export function StatsBar() {
  return (
    <section aria-label="MHAqua in numbers" className="bg-abyss">
      <Container>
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
