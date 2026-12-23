import { ArrowRight } from "lucide-react";
import servicePhoto from "../assets/service-photo.webp";
import ContactPanel from "../components/ContactPanel";
import PageHead from "../components/PageHead";
import { services } from "../data/services";
import { usePageMeta } from "../hooks/usePageMeta";
import { Link } from "../router";

const [annual, ...others] = services;

export default function Services() {
  usePageMeta("Service and support", "Annual service contracts, repair, installation, upgrades and spares for CTP and prepress systems from Universal Graphic Services.");
  return (
    <>
      <PageHead label="What we do" title="Complete service solutions." lead="We install, maintain, repair and upgrade CTP and prepress systems for printers and publishers." />
      <section className="section services-page">
        <div className="wrap">
          <article className="feature" id={annual.id}>
            <img src={servicePhoto} width={1200} height={896} alt="" />
            <div>
              <h2>{annual.title}</h2>
              <p>{annual.desc}</p>
            </div>
          </article>
          <div className="service-rows">
            {others.map((service) => (
              <article key={service.id} id={service.id}>
                <h2 className="h-md">{service.title}</h2>
                <div>
                  <p>{service.desc}</p>
                  {service.link && <Link className="link" href={service.link.href}>{service.link.label} <ArrowRight size={18} aria-hidden="true" /></Link>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ContactPanel title="Machine down? Call us." text="Speaking to us is the fastest way to get started." />
    </>
  );
}
