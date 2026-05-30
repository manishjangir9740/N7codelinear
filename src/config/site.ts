export const siteConfig = {
  name: "Codeliner Enterprise",
  shortName: "Codeliner",
  description:
    "A production-ready, highly scalable enterprise template built with Next.js 16, React 19, Tailwind CSS v4, and Shadcn UI.",
  url: "https://codeliner.enterprise.com",
  ogImage: "https://codeliner.enterprise.com/og.jpg",
  author: {
    name: "Manish Jangid",
    twitter: "@ManishJangid",
    github: "https://github.com/manishjangir9740",
  },
  mainNav: [
    {
      title: "Home",
      href: "/",
    },
    {
      title: "Features",
      href: "/#features",
    },
    {
      title: "Architecture",
      href: "/#architecture",
    },
    {
      title: "Pricing",
      href: "/#pricing",
    },
    {
      title: "Contact",
      href: "/#contact",
    },
  ],
  footerNav: {
    product: [
      { title: "Features", href: "/#features" },
      { title: "Enterprise", href: "/enterprise" },
      { title: "Security", href: "/security" },
      { title: "Pricing", href: "/#pricing" },
    ],
    company: [
      { title: "About Us", href: "/about" },
      { title: "Careers", href: "/careers" },
      { title: "Blog", href: "/blog" },
      { title: "Press", href: "/press" },
    ],
    resources: [
      { title: "Documentation", href: "/docs" },
      { title: "Help Center", href: "/help" },
      { title: "Guides", href: "/guides" },
      { title: "API Reference", href: "/api-docs" },
    ],
    legal: [
      { title: "Privacy Policy", href: "/privacy" },
      { title: "Terms of Service", href: "/terms" },
      { title: "Cookie Policy", href: "/cookies" },
    ],
  },
  keywords: [
    "Next.js 16",
    "React 19",
    "Tailwind CSS v4",
    "Shadcn UI",
    "TypeScript",
    "Enterprise Template",
    "SEO Optimized",
    "Vercel Deployment",
    "Clean Architecture",
    "Web Accessibility",
  ],
};

export type SiteConfig = typeof siteConfig;
