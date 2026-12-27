import type { IconName } from "@/components/ui/Icon";

export const guaranteeDays = 60;

export const comparison = [
  {
    topic: "Who employs",
    hire: "You do. They join your payroll.",
    dedicated: "Bookanic. They stay on our payroll and work only on your business.",
  },
  {
    topic: "How you pay",
    hire: "A percentage of annual CTC, only when your candidate joins.",
    dedicated: "One predictable monthly fee per accountant.",
  },
  {
    topic: "Safety net",
    hire: `${guaranteeDays}-day replacement guarantee at no extra cost.`,
    dedicated: "Our account manager covers your books if they leave, until a replacement starts.",
  },
  {
    topic: "Where",
    hire: "India.",
    dedicated: "Onsite in India, or remote in your time zone overseas.",
  },
  {
    topic: "Best for",
    hire: "GCCs, CA firms, outsourcing firms and SMEs in India building their own team.",
    dedicated: "Businesses that want an in-house accountant without hiring or HR work.",
  },
];

export const hiringSteps = [
  { title: "Understand the role", text: "We learn what you need and write a clear job description." },
  { title: "Source candidates", text: "From our own talent pool and job portals." },
  { title: "Practical skills test", text: "First-level screening on real accounting work by our in-house team." },
  { title: "Tested shortlist", text: "You only meet candidates who passed." },
  {
    title: "Interviews, offer and joining",
    text: "We coordinate interviews, support the offer and stay with you after joining.",
  },
];

export const hiringReasons: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "check",
    title: "Tested, not just interviewed",
    text: "Candidates prove their skills on real accounting tasks before you meet them.",
  },
  {
    icon: "bolt",
    title: "Faster hiring",
    text: "Our own talent pool, built through Bookanic Academy and recruitment, shortens the search.",
  },
  {
    icon: "shield",
    title: `${guaranteeDays}-day replacement guarantee`,
    text: `If a hire doesn’t work out within ${guaranteeDays} days, we replace them at no extra cost.`,
  },
  {
    icon: "person",
    title: "Support after joining",
    text: "We stay in touch after the start date, and can add a monthly Books Review as a safety net for your new hire.",
  },
];

export const hiringPartners = [
  { title: "For GCCs and outsourcing firms", text: "Accountants ready for structured, high-volume accounting work." },
  {
    title: "For CA firms",
    text: "Tested hires for the year-round workload, plus Busy-Season support when you need extra hands.",
  },
  {
    title: "For SMEs in India",
    text: "Your own accountant, tested and ready, with a Books Review safety net if you want one.",
  },
];
