import FitText from "../components/FitText";
import Halftone from "../components/Halftone";
import { services } from "../data/services";
import { useEnquiry } from "../enquiry";
import { usePageMeta } from "../hooks/usePageMeta";
/* One composition per service: ground colour, layout and dot colour. */
const looks = [
  { tone: "silver", layout: "image-first", colour: "#101113" },
  { tone: "white", layout: "text-first", colour: "#101113" },
  { tone: "ink", layout: "full-width", colour: "#ff4b54" },
  { tone: "oxblood", layout: "text-first", colour: "#e9ebed" },
  { tone: "white", layout: "image-first", colour: "#101113" },
];
export default function Services() {
  const { start } = useEnquiry();
  usePageMeta(
    "Service and support",
    "Installation, maintenance, repair and upgrades for CTP and prepress systems from Universal Graphic Services.",
  );
  return (
    <>
      <section className="page-top intro">
        <div className="wrap">
          <FitText as="h1" lines={["Service", "and support"]} />
          <p className="lead">
            Our engineers install, maintain, repair and upgrade CTP and prepress systems for printers and publishers.
          </p>
        </div>
      </section>
      {services.map((service, index) => (
        <section className={`service ${looks[index].tone} ${looks[index].layout}`} key={service.title}>
          <div className="wrap">
            <Halftone figure={service.figure} colour={looks[index].colour} />
            <div>
              <h2>{service.title}</h2>
              <p className="lead">{service.desc}</p>
              <p>Include the machine make and model, its location and what you need.</p>
              <button
                type="button"
                className="button"
                aria-label={`Request ${service.title.toLowerCase()}`}
                onClick={() => start(service.category)}
              >
                Request this service
              </button>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
