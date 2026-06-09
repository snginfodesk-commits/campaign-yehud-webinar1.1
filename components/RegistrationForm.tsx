"use client";

import { useState } from "react";
import { submitLead } from "@/lib/submitLead";
import { THANK_YOU_PATH } from "@/lib/config";

interface Props {
  /** unique-id namespace so two forms can coexist on one page */
  placement: "hero" | "final";
  /** dark surface variant (used on the final CTA's ink background) */
  tone?: "light" | "dark";
}

const fields = [
  { name: "name", label: "שם מלא", type: "text", placeholder: "ישראל ישראלי", autoComplete: "name", inputMode: undefined },
  { name: "phone", label: "טלפון נייד", type: "tel", placeholder: "050-0000000", autoComplete: "tel", inputMode: "tel" as const },
  { name: "email", label: "אימייל", type: "email", placeholder: "you@example.com", autoComplete: "email", inputMode: "email" as const },
];

export function RegistrationForm({ placement, tone = "light" }: Props) {
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    const fd = new FormData(e.currentTarget);
    await submitLead({
      name: String(fd.get("name") || ""),
      phone: String(fd.get("phone") || ""),
      email: String(fd.get("email") || ""),
    });
    window.location.assign(THANK_YOU_PATH);
  }

  const dark = tone === "dark";
  const labelCls = dark ? "text-paper/75" : "text-ink-2";
  const inputCls = dark
    ? "bg-white/8 border-white/20 text-paper placeholder:text-paper/45 focus:border-gold"
    : "bg-paper border-line-2 text-ink placeholder:text-muted/70 focus:border-gold";

  return (
    <form onSubmit={onSubmit} noValidate>
      {fields.map((f) => {
        const id = `${f.name}-${placement}`;
        return (
          <div key={f.name} className="mb-3">
            <label
              htmlFor={id}
              className={`block text-[13px] font-bold mb-1.5 ${labelCls}`}
            >
              {f.label}
            </label>
            <input
              id={id}
              name={f.name}
              type={f.type}
              inputMode={f.inputMode}
              autoComplete={f.autoComplete}
              placeholder={f.placeholder}
              required
              dir={f.name === "name" ? "rtl" : "ltr"}
              className={`w-full rounded-[3px] border px-4 py-3 text-[15px] text-start outline-none transition-[border-color,box-shadow] focus:shadow-[0_0_0_3px_oklch(0.62_0.10_70/0.16)] ${inputCls}`}
            />
          </div>
        );
      })}

      <button
        type="submit"
        disabled={submitting}
        className={`mt-2 w-full cursor-pointer rounded-[3px] py-4 font-display text-[1.15rem] transition-[background-color,transform] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-70 ${
          dark
            ? "bg-gold text-ink hover:bg-gold-2 hover:text-paper"
            : "bg-ink text-paper hover:bg-gold-2"
        }`}
      >
        {submitting ? "שולח…" : "שריינו לי מקום"}
      </button>

      <p className={`mt-3 text-center text-xs ${dark ? "text-paper/65" : "text-muted"}`}>
        🔒 הפרטיות שלכם חשובה לנו. המידע לא יועבר לצד ג׳.
      </p>
    </form>
  );
}
