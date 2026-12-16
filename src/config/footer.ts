export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  icon: "company" | "software" | "resources" | "support" | "legal";
  links: FooterLink[];
}

export const FOOTER_CONFIG = {
  brand: {
    name: "SkoolMantra",
    tagline:
      "School management software, made in India. All-in-one and AI-powered — built for the way Indian schools actually work.",
  },
  socials: [
    {
      name: "Instagram",
      href: "https://instagram.com/skoolmantra",
      ariaLabel: "Follow SkoolMantra on Instagram",
    },
    {
      name: "Facebook",
      href: "https://facebook.com/skoolmantra",
      ariaLabel: "Follow SkoolMantra on Facebook",
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com/company/skoolmantra",
      ariaLabel: "Connect with SkoolMantra on LinkedIn",
    },
    {
      name: "X",
      href: "https://x.com/skoolmantra",
      ariaLabel: "Follow SkoolMantra on X",
    },
    {
      name: "YouTube",
      href: "https://youtube.com/@skoolmantra",
      ariaLabel: "Subscribe to SkoolMantra on YouTube",
    },
    {
      name: "WhatsApp",
      href: "https://wa.me/919335619629",
      ariaLabel: "Chat with us on WhatsApp",
    },
  ],
  experience: {
    heading: "Experience SkoolMantra",
    description:
      "Available soon on iOS and Android for school administrators, educators, and parents.",
  },
  columns: [
    {
      title: "Company",
      icon: "company",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Our Story", href: "/our-story" },
        { label: "Careers", href: "/careers" },
        { label: "Contact Us", href: "/contact" },
      ],
    },
    {
      title: "Software & Products",
      icon: "software",
      links: [
        { label: "Modules", href: "/modules" },
        { label: "SkoolMantra AI", href: "/ai" },
        { label: "Mobile Apps", href: "/mobile-apps" },
        { label: "Coming Soon", href: "/coming-soon" },
      ],
    },
    {
      title: "Legal",
      icon: "legal",
      links: [
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Data Security", href: "/data-security" },
        { label: "Terms & Conditions", href: "/terms-and-conditions" },
        { label: "Refund & Cancellation Policy", href: "/refund-policy" },
      ],
    },
  ] as FooterColumn[],
  benefits: [
    {
      icon: "layers" as const,
      title: "All-in-One Platform",
      description: "Run your entire school on one OS.",
    },
    {
      icon: "shield" as const,
      title: "Secure & Compliant",
      description: "Built for Indian school needs.",
    },
    {
      icon: "cloud" as const,
      title: "Cloud-Based & Scalable",
      description: "Access anytime, anywhere.",
    },
    {
      icon: "headset" as const,
      title: "Dedicated Support",
      description: "Real help, when you need it.",
    },
  ],
  corporate: {
    copyright: "© 2026 SkoolMantra. All rights reserved.",
    officialEmail: "hello@skoolmantra.com",
    brandStatement: "Made in India. For the world. 🇮🇳",
  },
};
