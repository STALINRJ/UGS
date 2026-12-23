import { Phone } from "lucide-react";
import { HOURS, PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";

export default function Breakdown() {
  return (
    <aside className="banner" aria-labelledby="breakdown-title">
      <div>
        <h2 id="breakdown-title">Machine down? Talk to an engineer.</h2>
        <p>Have the machine make, model and any error message ready. {HOURS}.</p>
      </div>
      <a className="button" href={PHONE_HREF}><Phone size={18} aria-hidden="true" /> {PHONE_DISPLAY}</a>
    </aside>
  );
}
