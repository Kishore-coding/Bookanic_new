import Link from "next/link";
import { wings } from "@/data/wings";
import { delay, pad2 } from "@/lib/css";

export function WingCards() {
  return (
    <div className="cards g5 mt-l">
      {wings.map((w, i) => (
        <Link key={w.name} className={`wing lift ${w.tone ?? ""} reveal`} style={delay(i)} href={w.href}>
          <span className="n">{pad2(i + 1)}</span>
          <h3>{w.name}</h3>
          <p>{w.card}</p>
          <span className="go">Explore →</span>
        </Link>
      ))}
    </div>
  );
}
