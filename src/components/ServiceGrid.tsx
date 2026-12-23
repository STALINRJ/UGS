import { ArrowRight } from "lucide-react";
import { services } from "../data/services";
import { useEnquiry } from "../enquiry";

export default function ServiceGrid({ detailed = false }: { detailed?: boolean }) {
  const { start } = useEnquiry();
  return (
    <ul className="services">
      {services.map((service) => (
        <li key={service.title}>
          <h3>{service.title}</h3>
          <p>{service.desc}</p>
          {detailed && (
            <>
              <p>Send us the machine make and model, its location and what you need.</p>
              <button type="button" className="link" aria-label={`Enquire about ${service.title.toLowerCase()}`} onClick={() => start(service.category)}>
                Enquire <ArrowRight size={16} aria-hidden="true" />
              </button>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
