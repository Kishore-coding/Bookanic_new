/** Words that rotate after "Five ways we support your". */
export const rotatingWords = ["bookkeeping.", "compliance.", "payroll.", "reporting.", "hiring.", "growth."];

export const recordManageGrow = [
  { name: "Record", text: "We maintain accurate financial records." },
  { name: "Manage", text: "We streamline accounting and financial operations." },
  { name: "Grow", text: "We provide insights that support business growth." },
];

export const oversightPlans = [
  {
    label: "One-time",
    name: "Check-up",
    text: "A clear picture of how healthy your books really are, with a scorecard and an issue list.",
    points: [
      "Books health check-up: ledgers, opening balances and chart of accounts",
      "Duplicate, missing or wrongly categorised entries found",
      "Reconciliation review: bank, cards, payment gateways, receivables and payables",
      "Issue report with clear next steps",
    ],
    bestFor: "new clients who want an honest starting point",
    style: "start",
  },
  {
    label: "Monthly",
    name: "Monthly Oversight",
    text: "A senior eye on your accountant’s work, every month, without replacing anyone.",
    points: [
      "Monthly and quarterly close review",
      "GST, VAT, sales tax, TDS and payroll checks before filing",
      "Monthly review of your accountant’s work, with a dedicated reviewer on call",
      "Monthly report of errors and fixes, plus a quarterly health report",
    ],
    bestFor: "SMEs with an in-house accountant but no finance manager",
    style: "dark",
  },
  {
    label: "Monthly, plus",
    name: "Complete Oversight",
    text: "Everything in Monthly Oversight, extended to your controls, reports and systems.",
    points: [
      "Internal controls and process review",
      "Financial reporting review: P&L, balance sheet, cash flow, KPIs, budget vs actual",
      "Accounting software review and audit readiness support",
      "Multi-entity and group oversight with consolidated reports",
    ],
    bestFor: "hospitals, manufacturers and group companies",
    style: "plain",
  },
] as const;

export const dedicatedOptions = [
  {
    title: "Full-Time Dedicated Accountant",
    text: "Works only on your business. At your office in India, or remotely in your time zone and software overseas.",
  },
  {
    title: "Part-Time / Shared Accountant",
    text: "Fixed hours each week or month: onsite visits on fixed days in India, fixed remote hours overseas.",
  },
  {
    title: "Busy-Season & Extra Capacity",
    text: "Extra hands for tax season, year-end or audits. Built for CA/CPA firms and growing businesses.",
  },
  {
    title: "Dedicated Team Setup",
    text: "An accountant plus a senior reviewer for larger, group and multi-entity clients.",
  },
  {
    title: "Quality Review & Supervision",
    text: "Regular review by a Bookanic senior, with monthly performance and accuracy checks.",
  },
  {
    title: "Account Manager Continuity Cover",
    text: "If your accountant leaves, our account manager handles your books until a replacement starts. No backlog, no retraining from scratch, no re-explaining history.",
    highlight: true,
  },
];

export const continuity = [
  "Your dedicated accountant",
  "Our account manager, covering",
  "Your new accountant",
];

export const academyTracks = [
  { name: "India SME", software: ["Zoho Books", "ERPNext (Frappe)"] },
  { name: "Global accounting", software: ["QuickBooks", "Xero", "FreshBooks", "Sage", "Snelstart"] },
  { name: "ERP", software: ["NetSuite", "Dynamics 365 Business Central"] },
];

export const academyFeatures = [
  {
    title: "Real-time practice",
    text: "Bookkeeping, reconciliations, GST, reporting and month-end closing, plus case studies.",
  },
  {
    title: "AI & automation module",
    text: "How automation and AI features in modern accounting software change the work.",
  },
  {
    title: "Placement support",
    text: "The best students join Bookanic’s own team; others are placed with employers, with resume and interview help.",
  },
  {
    title: "Colleges & companies",
    text: "College tie-ups at special pricing, and corporate batches for finance teams. Bookanic completion certificate.",
  },
];

export const academyPath = [
  { name: "Learn", text: "Accounting and leading software, with AI automation." },
  { name: "Practise", text: "Real-time practice on realistic sample books." },
  { name: "Get placed", text: "Join Bookanic’s team or our hiring partners." },
];
