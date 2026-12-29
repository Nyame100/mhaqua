import { StatsBar as StatsStrip, type Stat } from "@/components/ui/StatsBar";

const stats: Stat[] = [
  { value: "[X] t", label: "fish harvested a year" },
  { value: "[X]", label: "ponds and tanks" },
  { value: "[X] t", label: "MHAqua Feed a year" },
  { value: "[Year]", label: "farming since" },
];

export function StatsBar() {
  return <StatsStrip stats={stats} label="MHAqua in numbers" />;
}
