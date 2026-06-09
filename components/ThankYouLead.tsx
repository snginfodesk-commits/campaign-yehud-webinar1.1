"use client";

import { useEffect } from "react";
import { track } from "@/lib/fbq";

// Fires the Meta "Lead" conversion once when the thank-you page mounts.
// (The form also fires Lead on submit; Meta dedupes, and this covers
// direct/refreshed loads of the thank-you page.)
export function ThankYouLead() {
  useEffect(() => {
    track("Lead");
  }, []);
  return null;
}
