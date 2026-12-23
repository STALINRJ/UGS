import { ADDRESS, EMAIL, HOURS, PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";

export default function ContactDetails() {
  return (
    <div className="contact-details">
      <a className="big-phone" href={PHONE_HREF}>{PHONE_DISPLAY}</a>
      <p>{HOURS}</p>
      <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      <address>{ADDRESS.map((line) => <span key={line}>{line}</span>)}</address>
    </div>
  );
}
