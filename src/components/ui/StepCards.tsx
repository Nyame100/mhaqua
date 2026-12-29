import type { ComponentType, SVGProps } from "react";

export interface StepItem {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  text: string;
  /** Green icon circle instead of sea (the "circle" variant only). */
  accent?: boolean;
}

interface StepCardsProps {
  items: StepItem[];
  /** "circle": large round icon (home value chain); "tile": small square tile. */
  variant?: "circle" | "tile";
  /** Columns from lg up. */
  columns?: 4 | 5;
  className?: string;
}

const columnClasses = { 4: "lg:grid-cols-4", 5: "lg:grid-cols-5" };

// Numbered step cards as an ordered list; the big 01, 02… is decorative.
export function StepCards({
  items,
  variant = "tile",
  columns = 4,
  className = "",
}: StepCardsProps) {
  const isCircle = variant === "circle";

  return (
    <ol
      className={`${className} grid gap-5 sm:grid-cols-2 ${columnClasses[columns]}`.trim()}
    >
      {items.map(({ icon: Icon, title, text, accent }, index) => (
        <li
          key={title}
          className={`relative rounded-card border border-line bg-white ${
            isCircle ? "p-6" : "p-7"
          }`}
        >
          <span
            aria-hidden="true"
            className={`absolute ${
              isCircle ? "top-5 right-6" : "top-6 right-7"
            } font-display text-5xl leading-none font-extrabold text-mist`}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          {isCircle ? (
            <span
              className={`flex size-18 items-center justify-center rounded-pill text-white ${
                accent ? "bg-green" : "bg-sea-deep"
              }`}
            >
              <Icon width={32} height={32} />
            </span>
          ) : (
            <span className="flex size-12 items-center justify-center rounded-2xl bg-foam text-sea-deep">
              <Icon />
            </span>
          )}
          <h3 className="mt-6 text-xl font-bold">{title}</h3>
          <p className="mt-2 text-sm text-muted">{text}</p>
        </li>
      ))}
    </ol>
  );
}
