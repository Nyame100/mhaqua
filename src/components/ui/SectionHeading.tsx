import type { ComponentProps, ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  id: string;
  tone?: ComponentProps<typeof Eyebrow>["tone"];
  aside?: ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  id,
  tone,
  aside,
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16 ${className}`}
    >
      <div className="max-w-2xl">
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        <h2
          id={id}
          className="mt-4 font-display text-[34px] leading-[1.08] font-extrabold lg:text-[52px] lg:leading-[1.04]"
        >
          {title}
        </h2>
      </div>
      {aside && <div className="lg:max-w-sm lg:shrink-0">{aside}</div>}
    </div>
  );
}
