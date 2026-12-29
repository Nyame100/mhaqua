import { CheckIcon } from "@/components/icons";
import { FeedBag } from "@/components/illustrations/FeedBag";
import { Rings } from "@/components/illustrations/Rings";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";

const points = [
  "Formulated for catfish and tilapia",
  "Floating pellets, so you can see the fish feed",
  "Available from distributors across [region]",
];

export function FeedTeaser() {
  return (
    <Section
      tone="green"
      aria-labelledby="feed-heading"
      className="relative overflow-hidden"
    >
      <Rings className="pointer-events-none absolute -right-60 -bottom-60 w-[48rem] text-mint" />

      <Container className="relative grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <Eyebrow tone="onDark">MHAqua Feed</Eyebrow>
          <h2
            id="feed-heading"
            className="mt-4 font-display text-[34px] leading-[1.08] font-extrabold lg:text-[52px] lg:leading-[1.04]"
          >
            The feed we trust on our own farm. Now for yours.
          </h2>
          <p className="mt-6 text-lg">
            Every bag is tested daily on our own catfish and tilapia. Farmers
            get the same nutrition that grows MHAqua fish, from first feeding to
            harvest.
          </p>

          <ul className="mt-8 space-y-4">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3 font-medium">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-pill bg-mint text-green-deep">
                  <CheckIcon width={16} height={16} strokeWidth={3} />
                </span>
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/feed" variant="light" arrow>
              Explore the range
            </ButtonLink>
            <ButtonLink href="/partner" variant="outlineLight">
              Become a distributor
            </ButtonLink>
          </div>
        </div>

        {/* Percentage widths and margins let the overlapping bags scale
            down together on narrow screens. */}
        <div className="flex items-end justify-center">
          <FeedBag stage="starter" className="w-[34%] max-w-[200px]" />
          <FeedBag
            stage="grower"
            className="relative z-10 -mx-[6%] w-[40%] max-w-[240px]"
          />
          <FeedBag stage="finisher" className="w-[34%] max-w-[200px]" />
        </div>
      </Container>
    </Section>
  );
}
