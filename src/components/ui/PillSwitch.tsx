import Link from "next/link";

export interface PillSwitchItem {
  label: string;
  href: string;
}

interface PillSwitchProps {
  /** Accessible name for the nav, e.g. "Species". */
  label: string;
  items: PillSwitchItem[];
  currentHref: string;
  className?: string;
}

export function PillSwitch({
  label,
  items,
  currentHref,
  className = "",
}: PillSwitchProps) {
  return (
    <nav aria-label={label} className={className}>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => {
          const current = item.href === currentHref;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={`inline-flex rounded-pill border-2 px-5 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sea-deep ${
                  current
                    ? "border-abyss bg-abyss text-white"
                    : "border-line bg-white text-abyss hover:border-abyss"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
