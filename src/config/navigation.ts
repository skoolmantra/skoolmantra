export interface MainNavItem {
  label: string;
  href: string;
  badge?: string;
}

export interface DropdownNavItem {
  label: string;
  href: string;
  description: string;
}

export const PRIMARY_LEFT_NAV: MainNavItem[] = [
  { label: "Modules", href: "/modules" },
  { label: "AI", href: "/ai" },
  { label: "Pricing", href: "/pricing" },
];

export const PRIMARY_RIGHT_NAV: MainNavItem[] = [
  { label: "Careers", href: "/careers", badge: "Hiring" },
  { label: "Demo", href: "/demo" },
];

export const RESOURCES_DROPDOWN_ITEMS: DropdownNavItem[] = [
  {
    label: "Learn",
    href: "/learn",
    description: "Step-by-step workflow guides",
  },
  {
    label: "Articles",
    href: "/articles",
    description: "School operations & AI insights",
  },
  {
    label: "FAQs",
    href: "/faqs",
    description: "Answers on setup, AI & pricing",
  },
  {
    label: "News",
    href: "/news",
    description: "Announcements & school updates",
  },
  {
    label: "What's new",
    href: "/whats-new",
    description: "Latest product highlights",
  },
  {
    label: "Changelog",
    href: "/changelog",
    description: "Release timeline & version log",
  },
  {
    label: "MCP",
    href: "/mcp",
    description: "Run your school from Claude or ChatGPT",
  },
  {
    label: "Compare",
    href: "/compare",
    description: "Compare School ERP, boards & migration",
  },
];
