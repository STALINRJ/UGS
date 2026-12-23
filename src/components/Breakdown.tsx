import { HOURS, PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";

/** The one dark panel. Use it at most once on a page. */
export default function Breakdown() {
  return (
    <aside className="breakdown" aria-labelledby="breakdown-title">
      <h2 id="breakdown-title">Machine down? Talk to an engineer.</h2>
      <p>Have the machine make, model and any error message ready.</p>
      <div>
        <a className="big-phone" href={PHONE_HREF}>{PHONE_DISPLAY}</a>
        <p>{HOURS}</p>
      </div>
    </aside>
  );
}
