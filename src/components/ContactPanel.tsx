import { Mail, MapPin, Phone } from "lucide-react";
import { useEnquiry } from "../enquiry";
import { HOURS, MAP_HREF, PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from "../utils/contact";
import { halftone } from "../utils/halftone";
import { SaveContact } from "./ContactActions";
import WhatsAppIcon from "./WhatsAppIcon";

const dots = halftone(44, 30, "#c8141f", (x, y) => 0.95 * x * x - 0.5 * Math.abs(y - 0.55));
/* On phones the dots run along the top edge and fade downwards. */
const edge = halftone(34, 8, "#c8141f", (_, y) => 1.02 - 1.15 * y);

/** Closes most pages. The phone number is the main thing on it. */
export default function ContactPanel({ title = "It starts with a phone call.", text = "We don’t sell online. Tell us about your machine and we’ll talk it through with you." }: { title?: string; text?: string }) {
  const { start } = useEnquiry();
  return (
    <section className="contact-panel" data-has-call>
      <img className="contact-edge phone-only" src={edge} alt="" />
      <img className="contact-dots" src={dots} alt="" loading="lazy" />
      <div className="wrap">
        <div className="contact-main">
          <h2>{title}</h2>
          <p className="lead">{text}</p>
          <a className="big-phone" href={PHONE_HREF}>{PHONE_DISPLAY}</a>
          <p className="hours">{HOURS}</p>
          <div className="actions contact-actions">
            <a className="button phone-only" href={PHONE_HREF}><Phone size={18} aria-hidden="true" /> Call now</a>
            {WHATSAPP_HREF && <a className="button ghost" href={WHATSAPP_HREF}><WhatsAppIcon size={20} /> WhatsApp</a>}
            <SaveContact />
            <button type="button" className="button ghost" onClick={() => start("General Enquiry")}><Mail size={18} aria-hidden="true" /> Write to us</button>
            <a className="button ghost" href={MAP_HREF} target="_blank" rel="noreferrer"><MapPin size={18} aria-hidden="true" /> Find us</a>
          </div>
        </div>
        <div className="ready">
          <h3>Good to have ready</h3>
          <ul>
            <li>Machine make and model</li>
            <li>What it is doing, or the error message</li>
            <li>For a part, a photo and any number on it</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
