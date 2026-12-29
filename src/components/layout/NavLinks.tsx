"use client";

// Client Component: usePathname needs the router, which only exists on the client.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { mainNav } from "@/lib/navigation";

interface NavListProps {
  pathname: string | null;
}

function isCurrent(pathname: string | null, href: string) {
  if (!pathname) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavList({ pathname }: NavListProps) {
  return (
    <ul className="flex items-center gap-6 xl:gap-8">
      {mainNav.map((item) => {
        const current = isCurrent(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={current ? "page" : undefined}
              className={`inline-block border-b-3 py-2 text-sm font-medium whitespace-nowrap transition-colors hover:text-sea-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sea-deep ${
                current
                  ? "border-sea text-abyss"
                  : "border-transparent text-abyss"
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function CurrentNavList() {
  const pathname = usePathname();
  return <NavList pathname={pathname} />;
}

export function NavLinks() {
  return (
    <nav aria-label="Main" className="hidden lg:block">
      {/* With Cache Components, usePathname can suspend on routes with
          dynamic params; the fallback renders the same links unmarked. */}
      <Suspense fallback={<NavList pathname={null} />}>
        <CurrentNavList />
      </Suspense>
    </nav>
  );
}
