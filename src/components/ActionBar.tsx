import { useEffect, useState } from "react";
import { Mail, Phone } from "lucide-react";
import { useEnquiry } from "../enquiry";
import { PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";

/** Phones only: call and write buttons within thumb reach. They step aside while the page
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
      <button type="button" className="button ghost" onClick={() => start("General Enquiry")}><Mail size={18} aria-hidden="true" /> Write</button>
    </aside>
  );
}
