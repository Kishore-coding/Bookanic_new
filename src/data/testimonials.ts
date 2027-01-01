export type Testimonial = {
  quote: string;
  name: string;
  /** Role, company and country. */
  role: string;
  service: string;
};

/**
 * Replace each [bracket] with real, client-approved details.
 *
 * An entry that still contains a "[" shows only in `next dev`. The published
 * site leaves it out, and links to the page once at least one entry is real.
 */
const entries: Testimonial[] = [
  {
    quote: "[Client’s words: how monthly closing and reports changed]",
    name: "[Client name]",
    role: "[Role, IT company, Country]",
    service: "Cloud Accounting & Compliance",
  },
  {
    quote: "[Client’s words: what the check-up found and what was fixed]",
    name: "[Client name]",
    role: "[Role, Hospital or clinic, Country]",
    service: "Books Review & Finance Oversight",
  },
  {
    quote: "[Client’s words: what it is like having a full-time accountant from Bookanic]",
    name: "[Client name]",
    role: "[Role, Company, Country]",
    service: "Dedicated Accountant",
  },
  {
    quote: "[Client’s words: how the tested candidate is performing]",
    name: "[Client name]",
    role: "[Role, CA firm, India]",
    service: "Hire an Accountant",
  },
  {
    quote: "[Student’s words: what they practised and how it helped]",
    name: "[Student name]",
    role: "[Course, College]",
    service: "Bookanic Academy",
  },
  {
    quote: "[Client’s words: sales and payment reconciliation]",
    name: "[Client name]",
    role: "[Role, E-commerce brand, Country]",
    service: "Cloud Accounting & Compliance",
  },
  {
    quote: "[Client’s words: moving to new accounting software]",
    name: "[Client name]",
    role: "[Role, Manufacturer, Country]",
    service: "Software Migration",
  },
  {
    quote: "[Client’s words: customer follow-ups and collections]",
    name: "[Client name]",
    role: "[Role, Company, Country]",
    service: "Accounts Receivable Management",
  },
  {
    quote: "[Client’s words: supplier bills and due dates]",
    name: "[Client name]",
    role: "[Role, Restaurant, Country]",
    service: "Accounts Payable Management",
  },
  {
    quote: "[Client’s words: GST or VAT return preparation]",
    name: "[Client name]",
    role: "[Role, Retail store, Country]",
    service: "Compliance Support",
  },
  {
    quote: "[Client’s words: extra help in the busy season]",
    name: "[Client name]",
    role: "[Role, Accounting firm, Country]",
    service: "Dedicated Accountant",
  },
  {
    quote: "[Client’s words: what automation saved them from doing by hand]",
    name: "[Client name]",
    role: "[Role, Company, Country]",
    service: "AI Automation in Accounts",
  },
];

const isPlaceholder = (t: Testimonial) => Object.values(t).some((text) => text.includes("["));

export const testimonials =
  process.env.NODE_ENV === "production" ? entries.filter((t) => !isPlaceholder(t)) : entries;

export const hasTestimonials = testimonials.length > 0;
