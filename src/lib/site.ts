export interface SiteConfig {
  name: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  hours: string;
  location: string;
}

export const siteConfig: SiteConfig = {
  name: "MHAqua",
  phone: "[Phone]",
  whatsapp: "[WhatsApp number]",
  email: "[Email]",
  address: "[Farm address]",
  hours: "Mon–Sat, [hours]",
  location: "[Location]",
};

/** Builds a tel: href, keeping only digits and a leading "+". */
export function telHref(phone: string): string {
  const trimmed = phone.trim();
  const prefix = trimmed.startsWith("+") ? "+" : "";
  return `tel:${prefix}${trimmed.replace(/\D/g, "")}`;
}

/** Builds a wa.me link; wa.me needs the international number, digits only. */
export function waHref(number: string): string {
  return `https://wa.me/${number.replace(/\D/g, "")}`;
}
