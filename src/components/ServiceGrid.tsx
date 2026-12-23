import { ArrowRight, ArrowUpRight } from "lucide-react";
import { homeServices, services } from "../data/services";
import { useEnquiry } from "../enquiry";

/** Four short cards for Home. The whole card starts an enquiry about that service. */
export function ServiceCards() {
  const { start } = useEnquiry();
  return (
    <ul className="services service-cards">
      {homeServices.map((service) => (
        <li key={service.title}>
          <h3><button type="button" onClick={() => start(service.category)}>{service.title}</button></h3>
          <ArrowUpRight size={18} aria-hidden="true" />
          <p>{service.desc}</p>
        </li>
      ))}
    </ul>
  );
}

/** All five services in full, for the Services page. */
export default function ServiceGrid() {
  const { start } = useEnquiry();
  return (
    <ul className="services">
      {services.map((service) => (
        <li key={service.title}>
          <h3>{service.title}</h3>
          <p>{service.desc}</p>
          <p>Send us the machine make and model, its location and what you need.</p>
          <button type="button" className="link" aria-label={`Enquire about ${service.title.toLowerCase()}`} onClick={() => start(service.category)}>
            Enquire <ArrowRight size={16} aria-hidden="true" />
          </button>
        </li>
      ))}
    </ul>
  );
}
