import { Phone } from "lucide-react";
import { HOURS, PHONE_DISPLAY, PHONE_HREF, startEnquiry } from "../utils/contact";

const services = [
  {
    title: "Installation and commissioning",
    desc: "Setting up new and pre-owned CTP and prepress equipment, connecting it to your workflow and checking output before handover.",
  },
  {
    title: "Maintenance and annual contracts",
    desc: "Scheduled servicing that catches wear before it stops production, as one-off visits or an annual maintenance contract.",
  },
  {
    title: "Troubleshooting and repair",
    desc: "Diagnosing imaging, mechanical and software faults on site, and repairing or replacing the parts that caused them.",
  },
  {
    title: "Upgrades and modernisation",
    desc: "Updating software, components and workflow so an existing system keeps up with your current work.",
  },
  {
    title: "Spares and consumables supply",
    desc: "Finding the right part or consumable for the equipment you run, and checking compatibility before you order.",
  },
];

export default function Services() {
  return (
    <section id="services" className="section service on-ink" aria-labelledby="services-title">
      <div className="wrap service-grid">
        <div>
          <h2 id="services-title">Service and support</h2>
          <p className="lede">
            Our engineers install, maintain, repair and upgrade CTP and prepress systems for printers and publishers.
          </p>
          <div className="downtime">
            <h3>Machine down? Talk to an engineer.</h3>
            <a className="phone-big" href={PHONE_HREF}>
              {PHONE_DISPLAY}
            </a>
            <p>{HOURS}</p>
            <div className="actions">
              <a className="btn btn-primary" href={PHONE_HREF}>
                <Phone size={18} aria-hidden="true" />
                Call now
              </a>
              <button
                type="button"
                className="btn btn-quiet"
                onClick={() => startEnquiry({ category: "Machine Service", product: "" })}
              >
                Request a service visit
              </button>
            </div>
          </div>
        </div>
        <div>
          <p className="approach">
            Sometimes the right answer is a new machine. Often it’s a spare part, a repair or an upgrade that keeps
            the equipment you already own productive for longer. We’ll tell you which.
          </p>
          <dl className="service-list">
            {services.map((s) => (
              <div key={s.title}>
                <dt>{s.title}</dt>
                <dd>{s.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
