"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { wings } from "@/data/wings";
import { pad2 } from "@/lib/css";

export function FindYourFit() {
  const [selected, setSelected] = useState(0);
  return (
    <>
      <div className="reveal">
        <p className="eyebrow">Find your fit</p>
        <h2 className="h2 text-[clamp(28px,3vw,40px)]">Not sure where to start? Tell us what you need.</h2>
        <div role="group" aria-label="What do you need?" className="mt-7 flex flex-col gap-2.5">
          {wings.map((w, i) => (
            <button
              key={w.name}
              type="button"
              className="fit-btn"
              aria-pressed={i === selected}
              aria-controls="fit-result"
              onClick={() => setSelected(i)}
            >
              {w.fit.need}
              <span aria-hidden="true">→</span>
            </button>
          ))}
        </div>
      </div>
      <div id="fit-result" className="fit-result reveal [--d:.1s]" aria-live="polite">
        <p className="eyebrow text-gold">We recommend</p>
        {wings.map((w, i) => (
          <div key={w.name} className="fit-panel" hidden={i !== selected}>
            <h3 className="mt-3 text-[26px] leading-[1.2] font-extrabold">
              Wing {pad2(i + 1)} · {w.name}
            </h3>
            <p className="serif mt-3.5 text-[20px] leading-[1.45] text-gold-l">{w.fit.tagline}</p>
            <p className="mt-4 text-[16px] leading-[1.65] text-white/85">{w.fit.text}</p>
            <p className="small mt-[18px] text-white/75">
              <strong className="text-white">Ideal for:</strong> {w.fit.ideal}
            </p>
            <div className="mt-auto pt-7">
              <ButtonLink variant="gold" href={w.href} arrow>
                See how it works
              </ButtonLink>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
