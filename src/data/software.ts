import type { IconName } from "@/components/ui/Icon";

export const softwareSolutions: {
  icon: IconName;
  title: string;
  subtitle: string;
  text: string;
  outcome: string;
}[] = [
  {
    icon: "search",
    title: "Find My Fit",
    subtitle: "Accounting Software Selection & Advisory",
    text: "Requirements understood; features, pricing and integrations compared; chart of accounts, tax settings and approvals set up.",
    outcome: "The right software, correctly configured from day one.",
  },
  {
    icon: "screen",
    title: "Fix My Setup",
    subtitle: "Implementation & Configuration",
    text: "Chart of accounts mapping, master data, tax settings, user roles, workflows, approvals and report customisation.",
    outcome: "Cleaner books, accurate reports and a system that works as intended.",
  },
  {
    icon: "refresh",
    title: "Software Migration",
    subtitle: "Data Migration & System Transition",
    text: "Data assessed and mapped, balances and history moved, everything validated, reconciled and tested.",
    outcome: "A controlled migration with accurate data and minimal interruption to your business.",
  },
  {
    icon: "bolt",
    title: "AI Automation in Accounts",
    subtitle: "Using the automation built into leading platforms",
    text: "Invoice and bill capture, automated reconciliation, smart categorisation, approval workflows and anomaly detection, only with your consent.",
    outcome: "Less manual work. Faster, smarter accounts.",
  },
];
