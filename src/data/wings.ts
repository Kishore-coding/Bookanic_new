export type Wing = {
  name: string;
  href: string;
  /** Text on the wing card. */
  card: string;
  tone?: "dark" | "gold";
  /** Label in the services orbit. */
  orbit: string;
  /** Label in the footer. */
  footer: string;
  /** "Find your fit" on the home page. */
  fit: { need: string; tagline: string; text: string; ideal: string };
};

/** Numbered 01 to 05 in this order. Names are also the options in the enquiry form. */
export const wings: Wing[] = [
  {
    name: "Cloud Accounting & Compliance",
    href: "/services/#cloud",
    card: "Your books closed and your returns filed on time, in India and abroad.",
    tone: "dark",
    orbit: "Cloud Accounting",
    footer: "Cloud Accounting & Compliance",
    fit: {
      need: "I need my accounting handled",
      tagline: "Your books closed and your returns filed on time, in India and abroad.",
      text: "Bookkeeping, reconciliations, receivables, payables, payroll, compliance and monthly reports, handled in the cloud in the software you already use.",
      ideal: "Indian SMEs and startups, businesses abroad, and overseas accounting firms that outsource.",
    },
  },
  {
    name: "Books Review & Finance Oversight",
    href: "/services/#oversight",
    card: "You keep your accountant. We check the work every month.",
    orbit: "Finance Oversight",
    footer: "Books Review & Oversight",
    fit: {
      need: "I have an accountant, but no one checks the work",
      tagline: "You keep your accountant. We check the work every month.",
      text: "Start with a one-time Check-up, or get monthly oversight of entries, reconciliations, tax filings and month-end close, with a clear report of errors and fixes.",
      ideal: "Businesses with an in-house accountant but no finance manager, or a newly hired accountant.",
    },
  },
  {
    name: "Dedicated Accountant",
    href: "/services/#dedicated",
    card: "A full-time accountant, on our payroll, working your hours.",
    orbit: "Dedicated Accountant",
    footer: "Dedicated Accountant",
    fit: {
      need: "I want an accountant in-house, without the hiring work",
      tagline: "A full-time accountant, on our payroll, working your hours.",
      text: "We select, employ and manage your accountant. If they leave, our account manager covers your books the same day, so there is never a backlog.",
      ideal: "Indian businesses wanting an in-house accountant, and overseas firms needing remote staff.",
    },
  },
  {
    name: "Hire an Accountant",
    href: "/hiring-partner/",
    card: "Accountants, screened by accountants. The right accountant, tested and ready.",
    orbit: "Hire an Accountant",
    footer: "Hire an Accountant",
    fit: {
      need: "I want to hire my own accountant",
      tagline: "Accountants, screened by accountants.",
      text: "Candidates tested on real accounting work, a tested shortlist, interview and joining support, and a 60-day replacement guarantee. You pay when your candidate joins.",
      ideal: "GCCs, CA firms, outsourcing firms and SMEs in India.",
    },
  },
  {
    name: "Bookanic Academy",
    href: "/services/#academy",
    card: "Learn the software employers ask for, with AI automation and placement support.",
    tone: "gold",
    orbit: "Bookanic Academy",
    footer: "Bookanic Academy",
    fit: {
      need: "I want to learn accounting software",
      tagline: "Learn on real books. Get hired by real employers.",
      text: "Practical training on leading accounting software, with AI automation, real-time practice and placement support. Available in India.",
      ideal: "Commerce graduates, working accountants, career switchers, finance teams and colleges.",
    },
  },
];

export const OVERSIGHT = wings[1].name;
export const HIRE = wings[3].name;
