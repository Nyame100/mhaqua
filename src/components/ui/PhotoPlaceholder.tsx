import { Rings } from "@/components/illustrations/Rings";

type PhotoTone = "sea" | "green" | "dark";

interface PhotoPlaceholderProps {
  caption: string;
  tone?: PhotoTone;
  /** Show only the "PHOTO" tag in the chip, for small tiles. */
  compact?: boolean;
  /** Set the height here, e.g. "h-80 lg:h-[560px]". */
  className?: string;
}

const toneClasses: Record<PhotoTone, string> = {
  sea: "bg-mist text-sea",
  green: "bg-leaf text-green",
  dark: "bg-abyss-2 text-mint",
};

export function PhotoPlaceholder({
  caption,
  tone = "sea",
  compact = false,
  className = "",
}: PhotoPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={`Photo placeholder: ${caption}`}
      className={`relative overflow-hidden rounded-panel ${toneClasses[tone]} ${className}`}
    >
      <Rings className="absolute -top-24 -right-24 w-72" />
      <div
        className={`absolute flex items-center gap-2 rounded-pill bg-white text-sm font-medium text-abyss ${
          compact
            ? "bottom-3 left-3 p-1.5"
            : "bottom-4 left-4 max-w-[calc(100%-2rem)] py-2 pr-4 pl-2"
        }`}
      >
        <span className="rounded-pill bg-foam px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] text-sea-deep">
          PHOTO
        </span>
        {!compact && <span className="truncate">{caption}</span>}
      </div>
    </div>
  );
}
