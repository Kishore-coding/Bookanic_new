export type Platform = {
  name: string;
  type: string;
  description: string;
  /** Full logo for the scrolling strip, at its display size. Without one, the strip shows the mark and name. */
  wordmark?: { src: string; width: number; height: number };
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
    logo: "/logos/zoho-books.svg",
    wordmark: { src: "/logos/wordmarks/zoho-books.png", width: 106, height: 38 }
  },
  {
    name: "QuickBooks",
    type: "Cloud accounting",
    description: "Small-business accounting used widely in the US, UK, Canada and Australia.",
    logo: "/logos/quickbooks.svg",
    wordmark: { src: "/logos/wordmarks/quickbooks.png", width: 156, height: 30 }
  },
  {
    name: "Xero",
    type: "Cloud accounting",
    description: "Cloud accounting popular in the UK, Australia and across Europe.",
    logo: "/logos/xero.svg",
    wordmark: { src: "/logos/wordmarks/xero.png", width: 41, height: 40 }
  },
  {
    name: "NetSuite",
    type: "ERP",
    description: "Cloud ERP for growing and multi-entity businesses.",
    initials: "NS",
    wordmark: { src: "/logos/wordmarks/netsuite.png", width: 118, height: 36 }
  },
  {
    name: "Sage",
    type: "Accounting",
    description: "Long-established accounting software, common in the UK and Ireland.",
    logo: "/logos/sage.svg",
    wordmark: { src: "/logos/wordmarks/sage.png", width: 76, height: 32 }
  },
  {
    name: "FreshBooks",
    type: "Cloud accounting",
    description: "Invoicing-first accounting for service businesses and freelancers.",
    initials: "FB",
    wordmark: { src: "/logos/wordmarks/freshbooks.png", width: 129, height: 28 }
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
    initials: "BC",
    wordmark: { src: "/logos/wordmarks/dynamics-365.png", width: 116, height: 38 }
  },
  {
    name: "Snelstart",
    type: "Accounting",
    description: "Dutch accounting software for businesses in the Netherlands.",
    initials: "SS",
    wordmark: { src: "/logos/wordmarks/snelstart.png", width: 158, height: 26 }
  },
  {
    name: "Odoo",
    type: "ERP",
    description: "Modular business suite covering accounting, sales and inventory.",
    initials: "OD",
    wordmark: { src: "/logos/wordmarks/odoo.png", width: 83, height: 26 }
  }
];
