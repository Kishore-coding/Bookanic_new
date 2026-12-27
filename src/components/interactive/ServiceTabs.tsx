"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { CheckList } from "@/components/ui/CheckList";
import { serviceCategories } from "@/data/cloudServices";
import { pad2, vars } from "@/lib/css";

const count = serviceCategories.length;
/** Services before each category, so numbering runs 01-19 across the tabs. */
const offsets = serviceCategories.map((_, i) =>
  serviceCategories.slice(0, i).reduce((n, c) => n + c.services.length, 0),
);

export function ServiceTabs() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent) => {
    const next = {
      ArrowRight: (selected + 1) % count,
      ArrowLeft: (selected - 1 + count) % count,
      Home: 0,
      End: count - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  };

  return (
    <>
      <div className="tabs reveal" role="tablist" aria-label="Service categories" onKeyDown={onKeyDown}>
        {serviceCategories.map((c, i) => (
          <button
            key={c.tab}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${i}`}
            aria-controls={`panel-${i}`}
            aria-selected={i === selected}
            tabIndex={i === selected ? 0 : -1}
            className="tab-btn"
            onClick={() => setSelected(i)}
          >
            <span className="tn">{pad2(i + 1)}</span>
            {c.tab}
          </button>
        ))}
      </div>
      {serviceCategories.map((c, i) => (
        <div
          key={c.tab}
          role="tabpanel"
          className="tab-panel"
          id={`panel-${i}`}
          aria-labelledby={`tab-${i}`}
          tabIndex={0}
          hidden={i !== selected}
        >
          <div className="ph">
            <h3>
              {pad2(i + 1)} · {c.title}
            </h3>
            <span className="small">{c.services.length} services</span>
          </div>
          <div className="cards g4 mt-[22px]">
            {c.services.map((s, k) => (
              <div key={s.title} className="card lift p-[22px]" style={vars({ "--i": k })}>
                <div className="flex items-start gap-3.5">
                  <span className="num-badge">{pad2(offsets[i] + k + 1)}</span>
                  <div className="min-w-0">
                    {s.tag && <p className="svc-tag mt-0 text-[12.5px] text-gold-d">{s.tag}</p>}
                    <h4 className="text-[16px] leading-[1.3]">{s.title}</h4>
                  </div>
                </div>
                <CheckList items={s.points} />
                {s.outcome && <p className="svc-line">{s.outcome}</p>}
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}
