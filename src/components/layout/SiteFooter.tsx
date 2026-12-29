import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/icons";
import { footerNav } from "@/lib/navigation";
import { siteConfig } from "@/lib/site";

const footerLink =
  "hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint";

export function SiteFooter() {
  return (
    <footer className="bg-abyss text-mist">
      <div className="mx-auto max-w-site px-6 pt-16 pb-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo variant="dark" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              Catfish and tilapia, raised with care, and MHAqua Feed, the feed
              we trust on our own farm.
            </p>
          </div>

          {footerNav.map((group) => (
            <nav key={group.title} aria-labelledby={`footer-${group.title}`}>
              <h2
                id={`footer-${group.title}`}
                className="text-base font-bold text-white"
              >
                {group.title}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {group.items.map((item) => (
                  <li key={item.href + item.label}>
                    <Link href={item.href} className={footerLink}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="text-base font-bold text-white">Get in touch</h2>
            <address className="mt-4 space-y-3 text-sm not-italic">
              <p className="flex items-start gap-2">
                <PinIcon width={18} height={18} className="mt-0.5 shrink-0" />
                {siteConfig.address}
              </p>
              <p>
                <a
                  href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}
                  className={`flex items-start gap-2 ${footerLink}`}
                >
                  <PhoneIcon
                    width={18}
                    height={18}
                    className="mt-0.5 shrink-0"
                  />
                  {siteConfig.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className={`flex items-start gap-2 ${footerLink}`}
                >
                  <MailIcon
                    width={18}
                    height={18}
                    className="mt-0.5 shrink-0"
                  />
                  {siteConfig.email}
                </a>
              </p>
              <p className="flex items-start gap-2">
                <ClockIcon width={18} height={18} className="mt-0.5 shrink-0" />
                {siteConfig.hours}
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-abyss-2 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© MHAqua. All rights reserved.</p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className={footerLink}>
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className={footerLink}>
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
