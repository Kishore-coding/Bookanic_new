import type { IconName } from "@/components/ui/Icon";

export const hero = {
  headline: ["End-to-end", "accounting,"],
  headlineAccent: "under one roof.",
  text: "From your first transaction to your final financial report, from hiring the right accountant to training your team on the right software, Bookanic handles every part of your accounting for businesses around the world.",
  ticks: ["Works in your software", "One monthly fee", "Clear numbers every month", "India and abroad"],
  badge: "AI automation in your books, only with your consent",
};

export const monthlyClose: { task: string; status: string; tone: "ok" | "wait" | "info" }[] = [
  { task: "Transactions recorded", status: "Done", tone: "ok" },
  { task: "Bank, cash & cards reconciled", status: "Done", tone: "ok" },
  { task: "Overdue invoices followed up", status: "Done", tone: "ok" },
  { task: "Supplier payment run", status: "Awaiting your approval", tone: "wait" },
  { task: "GST / VAT return", status: "Filed on time", tone: "ok" },
  { task: "Management report", status: "Shared", tone: "info" },
];

export const why: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "crown",
    title: "Premium service, every month",
    text: "Your books closed, reconciled and reported on schedule. Not just at year-end, every single month.",
  },
  {
    icon: "layers",
    title: "One partner for everything",
    text: "Books, tax, reviews, accountants and training under one roof. One relationship, no juggling providers.",
  },
  {
    icon: "refresh",
    title: "Never a backlog, never a gap",
    text: "If anyone on your accounts team changes, our account manager steps in. Your books keep moving.",
  },
  {
    icon: "screen",
    title: "Your software, your way",
    text: "We work in the platform you already use, and suggest a change only when it truly helps you.",
  },
  {
    icon: "chart",
    title: "Numbers you can act on",
    text: "Clear reports that show where your money goes, so every decision is backed by real figures.",
  },
  {
    icon: "lock",
    title: "Your data, protected",
    text: "Confidential handling in line with DPDP and GDPR. No AI automation on your books without your consent.",
  },
];
