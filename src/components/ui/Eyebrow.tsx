import type { ReactNode } from "react";

type EyebrowTone = "default" | "onDark" | "green";

interface EyebrowProps {
  children: ReactNode;
  tone?: EyebrowTone;
  className?: string;
}

const toneClasses: Record<EyebrowTone, string> = {
  default: "text-sea-deep",
  onDark: "text-mint",
  green: "text-green",
};

export function Eyebrow({
  children,
  tone = "default",
  className = "",
}: EyebrowProps) {
  return (
    <p
      className={`inline-flex items-center gap-2 text-[13px] font-bold tracking-[0.14em] uppercase ${toneClasses[tone]} ${className}`}
    >
      <span aria-hidden="true" className="size-2 rounded-pill bg-current" />
      {children}
    </p>
  );
}
