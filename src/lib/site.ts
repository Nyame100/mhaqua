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
