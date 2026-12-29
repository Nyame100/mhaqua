import { Rings } from "@/components/illustrations/Rings";

type PhotoTone = "sea" | "green" | "dark";

interface PhotoPlaceholderProps {
  caption: string;
  /** Any CSS height, e.g. "320px" or "24rem". */
  height: string;
  tone?: PhotoTone;
  className?: string;
}

const toneClasses: Record<PhotoTone, string> = {
  sea: "bg-mist text-sea",
  green: "bg-leaf text-green",
  dark: "bg-abyss-2 text-mint",
};

export function PhotoPlaceholder({
  caption,
  height,
  tone = "sea",
  className = "",
}: PhotoPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={`Photo placeholder: ${caption}`}
      style={{ height }}
      className={`relative overflow-hidden rounded-panel ${toneClasses[tone]} ${className}`}
    >
      <Rings className="absolute -top-24 -right-24 w-72" />
      <div className="absolute bottom-4 left-4 flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-pill bg-white py-2 pr-4 pl-2 text-sm font-medium text-abyss">
        <span className="rounded-pill bg-foam px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] text-sea-deep">
          PHOTO
        </span>
        <span className="truncate">{caption}</span>
      </div>
    </div>
  );
}
