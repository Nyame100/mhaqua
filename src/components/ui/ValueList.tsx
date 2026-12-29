import type { ComponentType, SVGProps } from "react";

export interface ValueItem {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  text: string;
}

interface ValueListProps {
  items: ValueItem[];
  /** Icon tile colours; use a white tile on foam backgrounds. */
  tileClassName?: string;
  className?: string;
}

export function ValueList({
  items,
  tileClassName = "bg-foam text-sea-deep",
  className = "",
}: ValueListProps) {
  return (
    <ul className={`${className} grid gap-6 sm:grid-cols-3`.trim()}>
      {items.map(({ icon: Icon, title, text }) => (
        <li key={title} className="flex gap-4 sm:block">
          <span
            className={`flex size-12 shrink-0 items-center justify-center rounded-2xl ${tileClassName}`}
          >
            <Icon />
          </span>
          <div>
            <h3 className="text-lg font-bold sm:mt-4">{title}</h3>
            <p className="mt-1 text-sm text-muted">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
