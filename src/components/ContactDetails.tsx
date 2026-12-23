import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ADDRESS, EMAIL, HOURS, PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";

export default function ContactDetails() {
  return (
    <ul className="contact-details">
      <li><Phone size={20} aria-hidden="true" /><div><span>Call us</span><a href={PHONE_HREF}>{PHONE_DISPLAY}</a></div></li>
      <li><Mail size={20} aria-hidden="true" /><div><span>Email us</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div></li>
      <li><MapPin size={20} aria-hidden="true" /><div><span>Visit us</span><address>{ADDRESS.map((line) => <b key={line}>{line}</b>)}</address></div></li>
      <li><Clock size={20} aria-hidden="true" /><div><span>Working hours</span><b>{HOURS}</b></div></li>
    </ul>
  );
}
