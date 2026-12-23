import { ArrowRight, Cog, PackageCheck, Rocket, Settings, Wrench } from "lucide-react";
import { services } from "../data/services";
import { useEnquiry } from "../enquiry";

const icons = [Settings, Cog, Wrench, Rocket, PackageCheck];

export default function ServiceGrid({ detailed = false }: { detailed?: boolean }) {
  const { start } = useEnquiry();
  return (
    <ul className="services">
      {services.map((service, index) => {
        const Icon = icons[index];
        return (
          <li key={service.title}>
            <span className="service-icon"><Icon size={24} aria-hidden="true" /></span>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
            {detailed && <p className="send">Send us the machine make and model, its location and what you need.</p>}
            <button type="button" className="more" aria-label={`Enquire about ${service.title.toLowerCase()}`} onClick={() => start(service.category)}>
              Enquire <ArrowRight size={16} aria-hidden="true" />
            </button>
          </li>
        );
      })}
    </ul>
  );
}
