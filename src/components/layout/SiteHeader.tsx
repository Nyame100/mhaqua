import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { ChatIcon, ClockIcon, PhoneIcon, PinIcon } from "@/components/icons";
import { siteConfig } from "@/lib/site";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

const topBarLink =
  "inline-flex items-center gap-1.5 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint";

export function SiteHeader() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-pill focus:bg-sea-deep focus:px-5 focus:py-3 focus:font-semibold focus:text-white focus:outline-2 focus:outline-offset-2 focus:outline-abyss"
      >
        Skip to content
      </a>

      <header>
        <div className="hidden bg-abyss text-xs text-mist md:block">
          <div className="mx-auto flex max-w-site items-center justify-between gap-6 px-6 py-2">
            <div className="flex items-center gap-5">
              <span className="inline-flex items-center gap-1.5">
                <PinIcon width={14} height={14} />
                {siteConfig.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ClockIcon width={14} height={14} />
                {siteConfig.hours}
              </span>
            </div>
            <div className="flex items-center gap-5">
              <a
                href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}
                className={topBarLink}
              >
                <PhoneIcon width={14} height={14} />
                {siteConfig.phone}
              </a>
              <a
                href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`}
                className={topBarLink}
              >
                <ChatIcon width={14} height={14} />
                WhatsApp orders
              </a>
            </div>
          </div>
        </div>

        <div className="border-b border-line bg-white">
          <div className="mx-auto flex h-21 max-w-site items-center justify-between gap-6 px-6">
            <Logo />
            <NavLinks />
            <div className="flex items-center gap-3">
              <Link
                href="/contact"
                className="hidden rounded-pill bg-sea-deep px-5 py-3 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-abyss focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sea-deep lg:inline-flex"
              >
                Order fish or feed
              </Link>
              <MobileMenu />
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
