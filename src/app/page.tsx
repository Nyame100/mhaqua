import { FeedTeaser } from "@/components/home/FeedTeaser";
import { FishTeaser } from "@/components/home/FishTeaser";
import { Hero } from "@/components/home/Hero";
import { StatsBar } from "@/components/home/StatsBar";
import { ValueChain } from "@/components/home/ValueChain";
import { WhoWeAre } from "@/components/home/WhoWeAre";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <StatsBar />
      <WhoWeAre />
      <ValueChain />
      <FishTeaser />
      <FeedTeaser />
    </main>
  );
}
