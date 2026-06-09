// Central config — shared across pages and the lead form.
export const PIXEL_ID = "985722164425425";

export const WEBHOOK_URL =
  "https://n8n.srv1270696.hstgr.cloud/webhook/yehud-webinar-lead";

export const THANK_YOU_PATH = "/thank-you";

// Which design this build represents — sent with every lead for A/B attribution.
export const VARIANT = "editorial";

// Static metadata attached to every lead, matching the existing CRM contract.
export const LEAD_META = {
  source: "קמפיין יהוד",
  responsible: "רוסו",
  lectureName: "וובינר פריסייל יהוד 16.6",
} as const;

// Event details (single source of truth for copy that repeats).
export const EVENT = {
  dateLabel: "16.6",
  dayLabel: "יום שלישי",
  timeLabel: "20:30",
  equity: "450 אלף הון עצמי",
  whatsappUrl: "https://chat.whatsapp.com/KH9RVFE7w9RLyS6JkHFDuB",
} as const;
