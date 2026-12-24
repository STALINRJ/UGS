import { Mail, MapPin, Phone } from "lucide-react";
import { ADDRESS, EMAIL, HOURS, MAP_HREF, PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from "../utils/contact";
import { SaveContact } from "./ContactActions";
import WhatsAppIcon from "./WhatsAppIcon";

export default function ContactDetails() {
  return (
    <div className="details" data-has-call>
      <a className="details-call" href={PHONE_HREF}>
        <Phone size={22} aria-hidden="true" />
        <span>Call us<strong>{PHONE_DISPLAY}</strong></span>
      </a>
      <p className="hours">{HOURS}</p>
      {WHATSAPP_HREF && <a className="details-row" href={WHATSAPP_HREF}><WhatsAppIcon size={22} /><span>Message us on WhatsApp</span></a>}
      <a className="details-row" href={`mailto:${EMAIL}`}><Mail size={20} aria-hidden="true" /><span>{EMAIL}</span></a>
      <a className="details-row" href={MAP_HREF} target="_blank" rel="noreferrer">
        <MapPin size={20} aria-hidden="true" />
        <address>{ADDRESS.map((text) => <span key={text}>{text}</span>)}<u>Open in Maps</u></address>
      </a>
      <SaveContact className="button outline" />
    </div>
  );
}
