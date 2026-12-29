import type { ComponentType, ReactNode, SVGProps } from "react";

type IconCardTone = "sea" | "green";

interface IconCardProps {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  tone?: IconCardTone;
  /** Render as a list item when the cards sit in a <ul>. */
  as?: "li" | "div";
  children: ReactNode;
  className?: string;
}

const tileClasses: Record<IconCardTone, string> = {
  sea: "bg-foam text-sea-deep",
  green: "bg-leaf text-green",
};

export function IconCard({
  icon: Icon,
  title,
  tone = "sea",
  as: Tag = "div",
  children,
  className = "",
}: IconCardProps) {
  return (
    <Tag
      className={`rounded-card border border-line bg-white p-7 ${className}`}
    >
      <span
        className={`flex size-12 items-center justify-center rounded-2xl ${tileClasses[tone]}`}
      >
        <Icon />
      </span>
      <h3 className="mt-6 text-xl font-bold">{title}</h3>
      <div className="mt-2 text-sm text-muted">{children}</div>
    </Tag>
  );
}
