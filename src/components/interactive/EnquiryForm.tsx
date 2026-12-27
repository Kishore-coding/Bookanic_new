"use client";

import { useEffect, useRef, type FormEvent } from "react";
import { Arrow } from "@/components/ui/ButtonLink";
import { contact } from "@/data/site";
import { wings } from "@/data/wings";

const needs = [...wings.map((w) => w.name), "Not sure yet"];

/** Opens the visitor's email app with the enquiry filled in; nothing is sent from the site itself. */
export function EnquiryForm() {
  const select = useRef<HTMLSelectElement>(null);

  /* Links such as /contact/?need=Hire%20an%20Accountant preselect an option. */
  useEffect(() => {
    const need = new URLSearchParams(window.location.search).get("need");
    if (need && needs.includes(need) && select.current) select.current.value = need;
  }, []);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const body = [
      `Name: ${get("name")}`,
      `Business: ${get("business")}`,
      `Email: ${get("email")}`,
      `Interested in: ${get("need")}`,
      "",
      get("message"),
    ].join("\r\n");
    window.location.assign(
      `mailto:${contact.email.label}?subject=${encodeURIComponent(`Enquiry: ${get("need")}`)}&body=${encodeURIComponent(body)}`,
    );
  };

  return (
    <form
      id="enquiry"
      className="form-card min-w-0 flex-[1_1_420px] [animation:rise_1s_.15s_both] max-sm:basis-full"
      onSubmit={onSubmit}
    >
      <h2 className="text-[22px] font-extrabold">Send us an enquiry</h2>
      <div className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-3.5">
        <div className="field">
          <label htmlFor="f-name">Your name</label>
          <input id="f-name" name="name" type="text" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="f-biz">Business name (optional)</label>
          <input id="f-biz" name="business" type="text" autoComplete="organization" />
        </div>
      </div>
      <div className="field mt-3.5">
        <label htmlFor="f-email">Your email</label>
        <input id="f-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="field mt-3.5">
        <label htmlFor="f-need">What do you need?</label>
        <select id="f-need" name="need" ref={select}>
          {needs.map((need) => (
            <option key={need}>{need}</option>
          ))}
        </select>
      </div>
      <div className="field mt-3.5">
        <label htmlFor="f-msg">Message (optional)</label>
        <textarea
          id="f-msg"
          name="message"
          rows={4}
          placeholder="Your software, transaction volumes, country, deadlines…"
        />
      </div>
      <button type="submit" className="btn btn-navy mt-5 w-full">
        Send enquiry by email <Arrow />
      </button>
      <p className="small center mt-3 text-[12.5px]">Opens your email app with your details filled in.</p>
    </form>
  );
}
