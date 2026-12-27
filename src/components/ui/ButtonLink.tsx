import Link from "next/link";
import type { ReactNode } from "react";

export function Arrow() {
  return (
    <span className="arr" aria-hidden="true">
      →
    </span>
  );
}

export function ButtonLink({
  href,
  variant,
  arrow = false,
  children,
}: {
  href: string;
  variant: "gold" | "navy" | "ghost" | "line";
  arrow?: boolean;
  children: ReactNode;
}) {
  return (
    <Link className={`btn btn-${variant}`} href={href}>
      {children} {arrow && <Arrow />}
    </Link>
  );
}
