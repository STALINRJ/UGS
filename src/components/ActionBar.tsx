import { useEffect, useState } from "react";
import { Mail, Phone } from "lucide-react";
import { useEnquiry } from "../enquiry";
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from "../utils/contact";
import WhatsAppIcon from "./WhatsAppIcon";

/** Phones only: call, WhatsApp and write buttons within thumb reach. They step aside while the page
    already shows its own call button (marked with data-has-call). */
export default function ActionBar() {
  const { start } = useEnquiry();
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => (entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target)));
      setHidden(visible.size > 0);
    });
    const targets = document.querySelectorAll("[data-has-call]");
    targets.forEach((target) => observer.observe(target));
    if (!targets.length) setHidden(false);
    return () => observer.disconnect();
  }, []);
  return (
    <aside aria-label="Call or write" className={hidden ? "action-bar is-hidden" : "action-bar"} inert={hidden ? "" : undefined}>
      <a className="button" href={PHONE_HREF} aria-label={`Call UGS, ${PHONE_DISPLAY}`}><Phone size={18} aria-hidden="true" /> Call UGS</a>
      {WHATSAPP_HREF && <a className="dock-button" href={WHATSAPP_HREF} aria-label="Message us on WhatsApp"><WhatsAppIcon size={24} /></a>}
      <button type="button" className="dock-button" aria-label="Write to us" onClick={() => start("General Enquiry")}><Mail size={22} aria-hidden="true" /></button>
    </aside>
  );
}
