import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRightIcon } from "@/components/icons";

type ButtonVariant = "primary" | "green" | "light" | "outline" | "outlineLight";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  arrow?: boolean;
  className?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-sea-deep text-white hover:bg-abyss focus-visible:outline-sea-deep",
  green: "bg-green text-white hover:bg-green-deep focus-visible:outline-green",
  light: "bg-white text-abyss hover:bg-foam focus-visible:outline-white",
  outline:
    "border-2 border-abyss text-abyss hover:bg-abyss hover:text-white focus-visible:outline-sea-deep",
  outlineLight:
    "border-2 border-white/70 text-white hover:border-white hover:bg-white/10 focus-visible:outline-white",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = false,
  className = "",
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-pill px-6 py-4 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${variantClasses[variant]} ${className}`}
    >
      {children}
      {arrow && <ArrowRightIcon width={20} height={20} />}
    </Link>
  );
}
