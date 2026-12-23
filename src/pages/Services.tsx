import Breakdown from "../components/Breakdown";
import { services } from "../data/services";
import { useEnquiry } from "../enquiry";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Services() {
  const { start } = useEnquiry();
  usePageMeta(
    "Service and support",
    "Installation, maintenance, repair and upgrades for CTP and prepress systems from Universal Graphic Services.",
  );
  return (
    <div className="wrap page">
      <h1 tabIndex={-1}>Service and support</h1>
      <p className="lead">
        Our engineers install, maintain, repair and upgrade CTP and prepress systems for printers and publishers.
      </p>
      <div className="split">
        <ul className="ruled service-list">
          {services.map((service) => (
            <li key={service.title}>
              <h2 className="h3">{service.title}</h2>
              <p>{service.desc}</p>
              <p>Send us the machine make and model, its location and what you need.</p>
              <button
                type="button"
                className="text-link"
                aria-label={`Enquire about ${service.title.toLowerCase()}`}
                onClick={() => start(service.category)}
              >
                Enquire about this service
              </button>
            </li>
          ))}
        </ul>
        <Breakdown />
      </div>
    </div>
  );
}
