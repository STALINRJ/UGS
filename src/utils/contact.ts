/** Single source for the business contact details used across the site. */
export const PHONE_DISPLAY = "+91 97411 01035";
export const PHONE_HREF = "tel:+919741101035";
export const EMAIL = "info@universalgraphicservices.com";
export const HOURS = "Mon – Sat, 9:00 AM – 7:00 PM";

export interface PrefillDetail {
  category: string;
  product: string;
}

/** Fill the enquiry form, then move the visitor (and keyboard focus) to it. */
export function startEnquiry(detail: PrefillDetail) {
  window.dispatchEvent(new CustomEvent<PrefillDetail>("prefill-contact", { detail }));
  requestAnimationFrame(() => {
    const target = document.querySelector("#contact");
    if (!target) return;
    if (window.location.hash !== "#contact") window.history.pushState(null, "", "#contact");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("enquiry-form")?.scrollIntoView({ behavior: reduce ? "instant" : "smooth", block: "start" });
    document.getElementById("contact-name")?.focus({ preventScroll: true });
  });
}
