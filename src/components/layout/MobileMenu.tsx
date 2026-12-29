"use client";

// Client Component: needs useState for open/closed and a keydown listener for Escape.

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { CloseIcon, MenuIcon } from "@/components/icons";
import { mainNav } from "@/lib/navigation";

const PANEL_ID = "mobile-menu";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  const close = () => setOpen(false);

  useEffect(() => {
    if (open) {
      closeButtonRef.current?.focus();
    } else if (wasOpen.current) {
      openButtonRef.current?.focus();
    }
    wasOpen.current = open;

    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={openButtonRef}
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls={PANEL_ID}
        onClick={() => setOpen(true)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-pill text-abyss hover:bg-foam focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sea-deep"
      >
        <MenuIcon />
      </button>

      <div
        id={PANEL_ID}
        hidden={!open}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-abyss px-6 pb-8"
      >
        <div className="flex h-21 shrink-0 items-center justify-between">
          <Logo variant="dark" onClick={close} />
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close menu"
            onClick={close}
            className="inline-flex h-11 w-11 items-center justify-center rounded-pill text-white hover:bg-abyss-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
          >
            <CloseIcon />
          </button>
        </div>

        <nav aria-label="Mobile" className="mt-4">
          <ul className="divide-y divide-abyss-2 border-y border-abyss-2">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  className="block py-4 font-display text-3xl font-bold tracking-tight text-white hover:text-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto pt-10">
          <Link
            href="/contact"
            onClick={close}
            className="flex w-full items-center justify-center rounded-pill bg-sea-deep px-6 py-4 font-semibold text-white hover:bg-sea focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
          >
            Order fish or feed
          </Link>
        </div>
      </div>
    </div>
  );
}
