import { useEnquiry } from "../enquiry";

export default function PartHelp() {
  const { startPartHelp } = useEnquiry();
  return (
    <section className="part-help" id="part-help" aria-labelledby="part-help-title">
      <div>
        <h2 id="part-help-title">Can’t find or identify your part?</h2>
        <p>You don’t need to know its name. Send us these three things and we’ll help identify it.</p>
      </div>
      <ul className="ruled">
        <li>A photo of the part</li>
        <li>The machine make and model</li>
        <li>Any number printed on the part</li>
      </ul>
      <button type="button" className="button" onClick={startPartHelp}>Ask about a part</button>
    </section>
  );
}
