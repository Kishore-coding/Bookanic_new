import Image from "next/image";
import type { ReactNode } from "react";
import { vars } from "@/lib/css";

/** Items circling the Bookanic mark. Pauses on hover and keyboard focus. */
export function Orbit({ items, wide = false }: { items: ReactNode[]; wide?: boolean }) {
  return (
    <div className={`orbit${wide ? " sw-orbit" : ""}`}>
      <div className="orbit-ring o2" />
      <div className="orbit-ring" />
      <div className="orbit-ring o3" />
      <div className="orbit-center">
        <Image src="/images/mark.png" alt="" width={117} height={160} loading="eager" />
      </div>
      <div className="orbit-track">
        {items.map((item, i) => (
          <div key={i} className="orbit-node" style={vars({ "--a": `${-90 + (i * 360) / items.length}deg` })}>
            <div className="inner">{item}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
