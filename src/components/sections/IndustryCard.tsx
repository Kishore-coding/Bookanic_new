import Image from "next/image";
import type { Industry } from "@/data/industries";
import { delay } from "@/lib/css";

/** `detailed` adds how we start and grow with the industry, plus an anchor. */
export function IndustryCard({ industry, index, detailed = false }: { industry: Industry; index: number; detailed?: boolean }) {
  return (
    <article className="ind-card lift reveal" style={delay(index % 3)} id={detailed ? industry.id : undefined}>
      <div className="pic">
        <Image src={`/images/${industry.id}.svg`} alt="" width={480} height={320} />
      </div>
      <div className="body">
        <h3>{industry.name}</h3>
        <p className="who">{industry.who}</p>
        {detailed && (
          <div className="path">
            <b>We start with</b>
            <span>{industry.start}</span>
            <b>As you grow</b>
            <span>{industry.grow}</span>
          </div>
        )}
      </div>
    </article>
  );
}
