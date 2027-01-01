import { hasTestimonials } from "@/data/testimonials";

export const site = {
  name: "Bookanic",
  tagline: "Where Numbers Meet Strategy",
  url: "https://www.bookanic.com",
  summary: "End-to-end accounting solutions for businesses around the world.",
  copyright: "© 2026 Bookanic. All rights reserved.",
};

export const contact = {
  phone: { label: "+91 70108 03292", href: "tel:+917010803292" },
  email: { label: "hihello@bookanic.com", href: "mailto:hihello@bookanic.com" },
  website: { label: "www.bookanic.com", href: "https://www.bookanic.com/" },
  instagram: { label: "@bookanic_services", href: "https://www.instagram.com/bookanic_services/" },
};

/** Browser-tab titles and the descriptions search engines may show. */
export const pages = {
  home: {
    path: "/",
    label: "Home",
    title: "Bookanic – End-to-end accounting solutions | Where Numbers Meet Strategy",
    description:
      "Bookanic is an end-to-end accounting solutions company: cloud accounting and compliance, books review and finance oversight, dedicated accountants, accountant hiring and Bookanic Academy.",
  },
  about: {
    path: "/about/",
    label: "About",
    title: "About Bookanic – End-to-end accounting solutions",
    description:
      "Meet Bookanic: accounting, people and technology under one roof. We keep accurate records, streamline your operations and give you the insights to grow.",
  },
  services: {
    path: "/services/",
    label: "Services",
    title: "Services – Bookanic",
    description:
      "19 cloud accounting services, monthly books review, dedicated accountants, accountant hiring and software training. Pick one, or combine them.",
  },
  industries: {
    path: "/industries/",
    label: "Industries",
    title: "Industries we serve – Bookanic",
    description:
      "Accounting shaped around 12 industries, including IT, e-commerce, healthcare, manufacturing, hospitality, retail and real estate. See where we start with yours.",
  },
  software: {
    path: "/software/",
    label: "Software",
    title: "Software we handle – Bookanic",
    description:
      "We work in Zoho Books, QuickBooks, Xero, NetSuite, Sage, ERPNext and more, and help you choose, fix, migrate or automate your accounting software.",
  },
  hiring: {
    path: "/hiring-partner/",
    label: "Hiring Partner",
    title: "Hiring Partner – Hire tested accountants | Bookanic",
    description:
      "Hire accountants tested on real accounting work, with a 60-day replacement guarantee. You pay only when your candidate joins.",
  },
  testimonials: {
    path: "/testimonials/",
    label: "Testimonials",
    title: "Client testimonials – Bookanic",
    description: "What clients say about working with Bookanic, an end-to-end accounting solutions company.",
  },
  contact: {
    path: "/contact/",
    label: "Contact",
    title: "Contact Bookanic – Book a books health check-up",
    description:
      "Tell us about your business, your software and where you need support. Book a books health check-up, call +91 70108 03292 or email hihello@bookanic.com.",
  },
} as const;

export type PageKey = keyof typeof pages;

export const mainNav: PageKey[] = [
  "home",
  "about",
  "services",
  "industries",
  "software",
  "hiring",
  ...(hasTestimonials ? (["testimonials"] as const) : []),
];

/** Link to the contact page with an option already chosen in the form. */
export const contactHref = (need?: string) =>
  need ? `/contact/?need=${encodeURIComponent(need)}` : "/contact/";
