export type Industry = {
  /** Also the anchor on /industries and the file name in public/images. */
  id: string;
  name: string;
  who: string;
  /** "We start with" */
  start: string;
  /** "As you grow" */
  grow: string;
  /** Position on the home page. Leave out to show it on /industries only. */
  featured?: number;
};

export const industries: Industry[] = [
  {
    id: "it-ites",
    name: "IT & ITES",
    who: "New and growing IT and IT-enabled services companies.",
    start: "Business setup and compliance consultancy, then Cloud Accounting",
    grow: "Dedicated Accountants and Hire an Accountant",
    featured: 1
  },
  {
    id: "ecommerce",
    name: "E-commerce",
    who: "Online sellers and e-commerce startups.",
    start: "Setup and compliance with Cloud Accounting",
    grow: "Dedicated Accountants as you scale",
    featured: 2
  },
  {
    id: "healthcare",
    name: "Healthcare",
    who: "Small clinics and labs, and hospitals.",
    start: "Cloud Accounting for clinics and labs; Finance Oversight for hospitals",
    grow: "Software training for staff, Dedicated Accountants and hiring support",
    featured: 3
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    who: "Small and mid-size manufacturers.",
    start: "Finance Oversight of your books, inventory and costing",
    grow: "Cloud Accounting and software training",
    featured: 4
  },
  {
    id: "group-companies",
    name: "Group & multi-entity companies",
    who: "Businesses running several entities or a group structure.",
    start: "Multi-entity and group oversight with consolidated reports",
    grow: "Dedicated Accountants for the group"
  },
  {
    id: "professional-services",
    name: "Professional services",
    who: "Consultants, CA and CPA firms, law firms and agencies.",
    start: "Tie-up and referral partnerships",
    grow: "Dedicated Accountants for extra capacity, and hiring support",
    featured: 6
  },
  {
    id: "hospitality",
    name: "Resorts, hospitality & tourism",
    who: "Resorts, hotels and travel operators.",
    start: "Finance Oversight",
    grow: "Cloud Accounting",
    featured: 5
  },
  {
    id: "restaurants",
    name: "Restaurants",
    who: "Single-outlet and multi-outlet restaurants.",
    start: "Cloud Accounting",
    grow: "Finance Oversight for growing chains"
  },
  {
    id: "retail",
    name: "Retail",
    who: "Individual retail stores, including beauty and cosmetics stores.",
    start: "Cloud Accounting",
    grow: "Software training for store staff"
  },
  {
    id: "education",
    name: "Education",
    who: "Education centres and schools.",
    start: "Cloud Accounting",
    grow: "Software training and hiring support"
  },
  {
    id: "real-estate",
    name: "Real estate",
    who: "Property and real estate agencies, including in the UK.",
    start: "Cloud Accounting or Finance Oversight",
    grow: "Dedicated Accountants"
  },
  {
    id: "agriculture",
    name: "Agriculture",
    who: "Plantation businesses.",
    start: "Cloud Accounting",
    grow: "Finance Oversight"
  }
];
