import Link from "next/link";

interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
  onClick?: () => void;
}

export function Logo({
  variant = "light",
  className = "",
  onClick,
}: LogoProps) {
  const isDark = variant === "dark";

  return (
    <Link
      href="/"
      aria-label="MHAqua home"
      onClick={onClick}
      className={`inline-flex items-center gap-2.5 rounded-pill focus-visible:outline-2 focus-visible:outline-offset-4 ${
        isDark ? "focus-visible:outline-mint" : "focus-visible:outline-sea-deep"
      } ${className}`}
    >
      <svg
        width={40}
        height={40}
        viewBox="0 0 40 40"
        aria-hidden="true"
        focusable="false"
        className="shrink-0"
      >
        <circle cx="20" cy="20" r="20" className="fill-sea" />
        {/* Fish body and tail */}
        <path
          d="M9 18c3-4.5 8-6.5 13-5.5 3 .6 5.5 2.4 7 4.5l4-3v9l-4-3c-1.5 2.1-4 3.9-7 4.5-5 1-10-1-13-5.5z"
          className="fill-white"
        />
        <circle cx="14" cy="17.5" r="1.2" className="fill-sea" />
        {/* Wave line */}
        <path
          d="M9 29c2-1.5 4-1.5 5.5 0s3.5 1.5 5.5 0 3.5-1.5 5.5 0 3.5 1.5 5.5 0"
          fill="none"
          strokeWidth={1.8}
          strokeLinecap="round"
          className="stroke-white"
        />
      </svg>
      <span
        className={`font-display text-2xl font-extrabold tracking-tight ${
          isDark ? "text-white" : "text-abyss"
        }`}
      >
        MH<span className={isDark ? "text-mint" : "text-sea"}>Aqua</span>
      </span>
    </Link>
  );
}
