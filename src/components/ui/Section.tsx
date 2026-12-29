import type { ReactNode } from "react";

type SectionTone = "white" | "foam" | "leaf" | "green" | "abyss";

interface SectionProps {
  children: ReactNode;
  tone?: SectionTone;
  id?: string;
  className?: string;
  "aria-labelledby"?: string;
}

const toneClasses: Record<SectionTone, string> = {
  white: "bg-white text-abyss",
  foam: "bg-foam text-abyss",
  leaf: "bg-leaf text-abyss",
  green: "bg-green text-leaf [--heading-color:var(--color-white)]",
  abyss: "bg-abyss text-mist [--heading-color:var(--color-white)]",
};

export function Section({
  children,
  tone = "white",
  id,
  className = "",
  "aria-labelledby": labelledBy,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`py-18 lg:py-28 ${toneClasses[tone]} ${className}`}
    >
      {children}
    </section>
  );
}
