import { FeedTeaser } from "@/components/home/FeedTeaser";
import { FishTeaser } from "@/components/home/FishTeaser";
import { Hero } from "@/components/home/Hero";
import { NewsTeaser } from "@/components/home/NewsTeaser";
import { PartnerTeaser } from "@/components/home/PartnerTeaser";
import { StatsBar } from "@/components/home/StatsBar";
import { SustainabilityTeaser } from "@/components/home/SustainabilityTeaser";
import { ValueChain } from "@/components/home/ValueChain";
import { WhoWeAre } from "@/components/home/WhoWeAre";
import { CtaBand } from "@/components/ui/CtaBand";
import { siteConfig, telHref } from "@/lib/site";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <StatsBar />
      <WhoWeAre />
      <ValueChain />
      <FishTeaser />
      <FeedTeaser />
      <SustainabilityTeaser />
      <PartnerTeaser />
      <NewsTeaser />
      <CtaBand
        title="Ready to order fresh fish or feed?"
        text="Tell us what you need. We reply within [X] hours."
        primary={{ label: "Send an enquiry", href: "/contact" }}
        secondary={{
          label: `Call ${siteConfig.phone}`,
          href: telHref(siteConfig.phone),
        }}
      />
    </main>
  );
}
