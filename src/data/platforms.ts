export type Platform = {
  name: string;
  type: string;
  description: string;
} & (
  | { logo: string; initials?: never }
  /** Shown in a navy tile when there is no logo file. */
  | { initials: string; logo?: never }
);

export const platforms: Platform[] = [
  {
    name: "Zoho Books",
    type: "Cloud accounting",
    description: "Cloud accounting popular with growing businesses in India and the Middle East.",
    logo: "/logos/zoho-books.svg"
  },
  {
    name: "QuickBooks",
    type: "Cloud accounting",
    description: "Small-business accounting used widely in the US, UK, Canada and Australia.",
    logo: "/logos/quickbooks.svg"
  },
  {
    name: "Xero",
    type: "Cloud accounting",
    description: "Cloud accounting popular in the UK, Australia and across Europe.",
    logo: "/logos/xero.svg"
  },
  {
    name: "NetSuite",
    type: "ERP",
    description: "Cloud ERP for growing and multi-entity businesses.",
    initials: "NS"
  },
  {
    name: "Sage",
    type: "Accounting",
    description: "Long-established accounting software, common in the UK and Ireland.",
    logo: "/logos/sage.svg"
  },
  {
    name: "FreshBooks",
    type: "Cloud accounting",
    description: "Invoicing-first accounting for service businesses and freelancers.",
    initials: "FB"
  },
  {
    name: "ERPNext (Frappe)",
    type: "ERP",
    description: "Open-source ERP covering accounts, inventory and payroll.",
    logo: "/logos/erpnext.svg"
  },
  {
    name: "Dynamics 365 Business Central",
    type: "ERP",
    description: "Microsoft’s business management ERP for small and mid-size companies.",
    initials: "BC"
  },
  {
    name: "Snelstart",
    type: "Accounting",
    description: "Dutch accounting software for businesses in the Netherlands.",
    initials: "SS"
  }
];

/** What we do on every platform. */
export const platformServices = ["Bookkeeping", "Setup & migration", "Training"];
