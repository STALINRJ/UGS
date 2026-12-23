import { Phone } from "lucide-react";
import image from "../assets/tile-services.webp";
import { HOURS, PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";

export default function Breakdown() {
  return (
    <aside className="breakdown" style={{ backgroundImage: `url(${image})` }} aria-labelledby="breakdown-title">
      <h2 id="breakdown-title">Machine down?<br />Talk to an <em>engineer.</em></h2>
      <p>Have the machine make, model and any error message ready.</p>
      <a className="big-phone" href={PHONE_HREF}><Phone size={26} aria-hidden="true" /> {PHONE_DISPLAY}</a>
      <p>{HOURS}</p>
    </aside>
  );
}
