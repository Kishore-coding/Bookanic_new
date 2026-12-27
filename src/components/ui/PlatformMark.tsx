import Image from "next/image";
import type { Platform } from "@/data/platforms";

/** A platform's logo, or its initials when there is no logo file. Decorative: the name is always nearby. */
export function PlatformMark({ platform, size }: { platform: Platform; size: "mini" | "tile" | "dot" }) {
  if (platform.logo) {
    const image = <Image className="logo-svg" src={platform.logo} alt="" width={30} height={30} />;
    return size === "tile" ? <span className="mono-tile">{image}</span> : image;
  }
  return (
    <span className={size === "mini" ? "mini-mono" : "mono"} aria-hidden="true">
      {platform.initials}
    </span>
  );
}
