import { ADDRESS, EMAIL, HOURS, PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";

export default function ContactDetails() {
  return (
    <dl className="box contact-details">
      <div><dt className="mono">Call us</dt><dd><a className="tel" href={PHONE_HREF}>{PHONE_DISPLAY}</a></dd></div>
      <div><dt className="mono">Email us</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd></div>
      <div><dt className="mono">Visit us</dt><dd><address>{ADDRESS.map((line) => <span key={line}>{line}</span>)}</address></dd></div>
      <div><dt className="mono">Working hours</dt><dd>{HOURS}</dd></div>
    </dl>
  );
}
