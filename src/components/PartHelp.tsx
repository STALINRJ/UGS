import { ArrowRight } from "lucide-react";
import image from "../assets/tile-identify.webp";
import { useEnquiry } from "../enquiry";

export default function PartHelp() {
  const { startPartHelp } = useEnquiry();
  return (
    <section className="banner parts" id="part-help" style={{ backgroundImage: `url(${image})` }} aria-labelledby="part-help-title">
      <div>
        <h2 id="part-help-title">Can’t find or identify your part?</h2>
        <p>You don’t need to know its name. Send us a photo, the machine model and any number printed on the part.</p>
        <button type="button" className="button" onClick={startPartHelp}>Ask about a part <ArrowRight size={18} aria-hidden="true" /></button>
      </div>
    </section>
  );
}
