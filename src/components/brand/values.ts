import { DropIcon, HandshakeIcon, ShieldIcon } from "@/components/icons";
import type { ValueItem } from "@/components/ui/ValueList";

// Company values, shown on the home page and /about.
export const companyValues: ValueItem[] = [
  { icon: ShieldIcon, title: "Quality", text: "Consistent size and taste" },
  {
    icon: DropIcon,
    title: "Responsibility",
    text: "Clean water, healthy fish",
  },
  {
    icon: HandshakeIcon,
    title: "Partnership",
    text: "Growing with local farmers",
  },
];
