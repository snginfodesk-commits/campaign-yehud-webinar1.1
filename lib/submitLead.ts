import { WEBHOOK_URL, LEAD_META, VARIANT } from "./config";
import { track } from "./fbq";

export interface LeadInput {
  name: string;
  email: string;
  phone: string;
}

// Sends the lead to the n8n CRM webhook and fires the Meta "Lead" event.
// On network failure the lead is queued in localStorage so it is never lost.
// Resolves regardless of outcome — the caller always redirects to the thank-you page.
export async function submitLead(input: LeadInput): Promise<void> {
  const data = {
    name: input.name.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    ...LEAD_META,
    variant: VARIANT,
    ts: new Date().toISOString(),
  };

  track("Lead");

  try {
    await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
  } catch {
    try {
      const pending = JSON.parse(
        localStorage.getItem("tb_leads_pending") || "[]"
      );
      pending.push(data);
      localStorage.setItem("tb_leads_pending", JSON.stringify(pending));
    } catch {
      /* localStorage unavailable — nothing else we can do */
    }
  }
}
