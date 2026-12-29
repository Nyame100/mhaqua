import { DropIcon } from "@/components/icons";
import { AerialPonds } from "@/components/illustrations/AerialPonds";
import { Rings } from "@/components/illustrations/Rings";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-sea text-white">
      <Rings className="pointer-events-none absolute top-1/2 -left-64 w-[56rem] -translate-y-1/2 text-white opacity-60" />

      <Container className="relative grid items-end gap-12 pt-16 lg:grid-cols-2 lg:gap-10 lg:pt-24">
        <div className="pb-4 lg:pb-24">
          <Eyebrow tone="onDark">Catfish · Tilapia · Fish feed</Eyebrow>
          <h1 className="mt-6 font-display text-[44px] leading-[1.02] font-extrabold lg:text-[84px] lg:leading-[0.98]">
            From our ponds to your table.
          </h1>
          <p className="mt-6 max-w-xl text-xl font-semibold">
            MHAqua farms fresh catfish and tilapia, and makes the feed they grow
            on. One farm, one standard, from egg to plate.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/our-fish" variant="light" arrow>
              Explore our fish
            </ButtonLink>
            <ButtonLink href="/feed" variant="outlineLight">
              See MHAqua Feed
            </ButtonLink>
          </div>
        </div>

        <div className="relative ml-6 lg:ml-10">
          {/* The artwork has rounded corners all round; the -5% margin
              (32/640 of its width) hides the bottom ones below the edge. */}
          <div className="overflow-hidden rounded-t-panel">
            <AerialPonds className="-mb-[5%] block w-full" />
          </div>
          <div className="absolute bottom-10 -left-6 flex items-center gap-3 rounded-card bg-white p-4 pr-6 text-abyss shadow-xl lg:-left-10">
            <span className="flex size-11 items-center justify-center rounded-xl bg-foam text-sea-deep">
              <DropIcon />
            </span>
            <span>
              <span className="block text-sm font-semibold">Water checked</span>
              <span className="block font-display text-xl font-extrabold">
                [X]× a day
              </span>
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
