export type CloudService = {
  title: string;
  /** Small label above the title. */
  tag?: string;
  points: string[];
  /** Closing line in italics. */
  outcome?: string;
};

export type ServiceCategory = {
  /** Short name on the tab. */
  tab: string;
  title: string;
  services: CloudService[];
};

/** Services are numbered 01, 02, ... in the order they appear here. */
export const serviceCategories: ServiceCategory[] = [
  {
    tab: "Core Accounting",
    title: "Core Accounting & Transaction Management",
    services: [
      {
        title: "Bookkeeping & Accounting",
        points: [
          "Daily transaction recording and categorisation",
          "General ledger and journal maintenance",
          "Accruals and prepayments",
          "Month-end and year-end closing support"
        ]
      },
      {
        title: "Accounts Receivable Management",
        points: [
          "Customer invoice creation and sales ledger",
          "Payment allocation and customer reconciliation",
          "Outstanding invoice monitoring",
          "Credit notes, adjustments and billing discrepancies",
          "E-invoice generation and compliance checks"
        ]
      },
      {
        title: "Accounts Payable Management",
        points: [
          "Supplier invoice receipt and verification",
          "Purchase ledger maintenance",
          "Vendor statement reconciliation",
          "Payment due-date tracking",
          "Credit and debit notes, discrepancy resolution"
        ]
      },
      {
        title: "Bank, Cash & Credit Card Reconciliation",
        points: [
          "Daily, weekly or monthly bank reconciliation",
          "Credit card reconciliation",
          "Cash receipt and payment allocation",
          "Unmatched transactions found and resolved",
          "Bank balance verification and reporting"
        ]
      }
    ]
  },
  {
    tab: "Financial Operations",
    title: "Financial Operations & Business Support",
    services: [
      {
        title: "Payment Processing Support",
        points: [
          "Bulk and batch supplier payments",
          "Scheduling against due dates",
          "Approvals coordinated with your authorised team",
          "Remittance advice and vendor payment queries",
          "SaaS spend and subscription renewals"
        ]
      },
      {
        title: "Credit Control & Collections Support",
        points: [
          "Overdue follow-ups and customer reminders",
          "Aged receivables reports",
          "Payment disputes and collection tracking",
          "Unapplied receipts and customer remittances",
          "Escalation of long-pending balances"
        ]
      },
      {
        title: "Inventory Management Support",
        points: [
          "Inventory transaction recording",
          "Stock movement tracking and reconciliation",
          "Valuation support",
          "Cost of goods sold tracking",
          "Stock and financial records kept in step"
        ]
      },
      {
        title: "Payroll Processing Support",
        points: [
          "Monthly payroll and payslips",
          "Attendance, leave and employee data",
          "Salaries, deductions, overtime, incentives and bonuses",
          "Payroll journals, reconciliation and variance analysis",
          "Payroll statutory compliance support"
        ]
      }
    ]
  },
  {
    tab: "Compliance & Reporting",
    title: "Compliance & Financial Reporting",
    services: [
      {
        title: "Global Accounting & Compliance Support",
        tag: "UK · USA · EU · INDIA · SINGAPORE · MALAYSIA",
        points: [
          "Corporate tax and income tax support",
          "VAT, GST and sales tax returns, reconciliation and filing coordination",
          "Withholding tax and payroll statutory deductions",
          "Country-specific compliance calendars and deadline monitoring",
          "Coordination with auditors and local tax advisors"
        ]
      },
      {
        title: "Financial Reporting",
        points: [
          "P&L, balance sheet and cash flow statement",
          "Trial balance and general ledger reports",
          "Accounts receivable and payable reports",
          "Monthly, quarterly and annual reporting",
          "Management reporting packs"
        ]
      },
      {
        title: "Month-End & Year-End Closing Support",
        points: [
          "Bank and account reconciliations",
          "Accruals, prepayments and depreciation",
          "Fixed asset register",
          "Inventory and cost adjustments",
          "Statements ready for audit"
        ]
      }
    ]
  },
  {
    tab: "Planning & BI",
    title: "Financial Planning & Business Intelligence",
    services: [
      {
        title: "Budgeting & Forecasting",
        points: [
          "Annual and monthly budgets",
          "Revenue, expense and cash flow forecasts",
          "Budget vs actual and variance reporting",
          "Headcount and payroll cost forecasting",
          "Financial model development"
        ]
      },
      {
        title: "Cost Analysis",
        points: [
          "Direct, indirect and overhead costs",
          "Cost of sales and cost centres",
          "Gross profit and contribution margin",
          "Cost variance and break-even analysis",
          "Historical cost trends"
        ]
      },
      {
        title: "Business Decision Support & Management Reports",
        points: [
          "Business and financial performance analysis",
          "Revenue and profitability trends",
          "KPI reporting",
          "Management dashboards",
          "Customised decision-support reports"
        ]
      },
      {
        title: "Customised Financial Sheets & Reporting Solutions",
        points: [
          "Customised Excel templates and trackers",
          "Automated reporting spreadsheets",
          "Payroll, budget and inventory sheets",
          "Business-specific MIS reports",
          "Process improvement and reporting automation"
        ]
      }
    ]
  },
  {
    tab: "Software & Technology",
    title: "Accounting Software & Technology Solutions",
    services: [
      {
        title: "Accounting Software Selection & Advisory",
        tag: "FIND MY FIT",
        points: [
          "Your requirements understood",
          "Features, pricing and integrations compared",
          "Chart of accounts, tax settings and opening balances",
          "User access and approval controls"
        ],
        outcome: "The right software, correctly configured from day one."
      },
      {
        title: "Accounting Software Implementation & Configuration",
        tag: "FIX MY SETUP",
        points: [
          "Setup and chart of accounts mapping",
          "Customer and vendor master data",
          "Tax and financial settings",
          "User roles, workflows and approvals",
          "Report customisation"
        ],
        outcome: "Cleaner books, accurate reports and a system that works as intended."
      },
      {
        title: "Accounting Software Migration",
        tag: "SOFTWARE MIGRATION",
        points: [
          "Existing data assessed",
          "Master data, chart of accounts and opening balances moved",
          "Historical transactions where required",
          "Validation, reconciliation and testing",
          "Post-migration verification"
        ],
        outcome: "A controlled migration with accurate data and minimal interruption to your business."
      },
      {
        title: "AI Automation in Accounts",
        tag: "AI AUTOMATION",
        points: [
          "AI-powered invoice and bill capture",
          "Automated bank and payment reconciliation",
          "Smart categorisation and recurring entries",
          "Automated approval and payment workflows",
          "Duplicate, error and anomaly detection",
          "Integration with banks, CRM and e-commerce",
          "Used only with your prior consent"
        ],
        outcome: "Less manual work. Faster, smarter accounts."
      }
    ]
  }
];

export const allServices = serviceCategories.flatMap((c) => c.services);

export const complianceRegions = [
  "India",
  "United Kingdom",
  "United States",
  "European Union",
  "Singapore",
  "Malaysia",
];
