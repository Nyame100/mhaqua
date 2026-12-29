export interface NavItem {
  label: string;
  href: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export const mainNav: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Our Fish", href: "/our-fish" },
  { label: "MHAqua Feed", href: "/feed" },
  { label: "Farming", href: "/farming" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Partner with us", href: "/partner" },
  { label: "News", href: "/news" },
  { label: "Careers", href: "/careers" },
];

export const footerNav: NavGroup[] = [
  {
    title: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Farming", href: "/farming" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "News", href: "/news" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Products",
    items: [
      { label: "Catfish", href: "/our-fish/catfish" },
      { label: "Tilapia", href: "/our-fish/tilapia" },
      { label: "MHAqua Feed", href: "/feed" },
      { label: "Become a distributor", href: "/partner" },
    ],
  },
];
