import Breakdown from "../components/Breakdown";
import ContactDetails from "../components/ContactDetails";
import EnquiryForm from "../components/EnquiryForm";
import Photo from "../components/Photo";
import ProductCard from "../components/ProductCard";
import { aboutIntro, clients, qcis } from "../data/about";
import { findProduct, groupPath } from "../data/catalogue";
import { products } from "../data/products";
import { services } from "../data/services";
import { usePageMeta } from "../hooks/usePageMeta";
import { Link } from "../router";
import { PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";

const offers = [
  { title: "Machines", text: "New and pre-owned CTP machines, and plate processors.", image: "glunz-jensen-offset-processor", href: groupPath("machines") },
  { title: "Spare parts", text: "Pumps, heaters, brushes, filters and drive parts.", image: "iwaki-kbr-3xau3m-bellows-pump", href: groupPath("spare-parts") },
  { title: "Consumables and software", text: "Offset blankets and RIP software.", image: "offset-blanket", href: groupPath("consumables-and-software") },
  { title: "Services", text: "Installation, maintenance, repair and upgrades.", image: "plate-processor", href: "/services" },
];
const featured = [
  "screen-ctp", "ecrm-ctp", "cron-ctp", "ctp-plate-processor-brush", "can-ld-components", "processor-drive-components",
].flatMap((slug) => findProduct(slug) ?? []);

export default function Home() {
  usePageMeta(
    "Prepress and CTP equipment, spares and service, Bangalore",
    "CTP machines, spares and consumables for printers. Universal Graphic Services installs, services and upgrades prepress systems from Bangalore.",
  );
  return (
    <>
      <section className="wrap hero">
        <div>
          <h1 tabIndex={-1}>Prepress equipment. Engineering support.</h1>
          <p className="lead">
            CTP machines, spares and consumables for printers. We install, service and upgrade the systems you run.
          </p>
          <div className="actions">
            <Link className="button" href="/products">Browse equipment</Link>
            <a className="button outline" href={PHONE_HREF}>Call {PHONE_DISPLAY}</a>
          </div>
        </div>
        <Link className="hero-machine" href="/products/cron-ctp-h-series">
          <Photo id="cron-ctp-h-series" alt="CRON CTP H Series computer-to-plate machine" sizes="(min-width: 1024px) 740px, 100vw" eager />
          <span className="text-link">CRON CTP H Series</span>
        </Link>
      </section>

      <section className="wrap section">
        <h2>What we offer</h2>
        <div className="offers">
          {offers.map((offer) => (
            <Link className="offer" key={offer.title} href={offer.href}>
              <Photo id={offer.image} alt="" sizes="(min-width: 1024px) 620px, 100vw" />
              <span>
                <h3>{offer.title}</h3>
                <span>{offer.text}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section tinted">
        <div className="wrap">
          <div className="split">
            <div>
              <h2>Who we are</h2>
              <p className="lead">{aboutIntro}</p>
              <Link className="text-link" href="/about">Read more about UGS</Link>
            </div>
            <div>
              <h3>Who we work with</h3>
              <ul className="ruled">{clients.map((client) => <li key={client}>{client}</li>)}</ul>
            </div>
          </div>
          <dl className="qcis">
            {qcis.map((item) => <div key={item.title}><dt>{item.title}</dt><dd>{item.desc}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>Machines and parts</h2>
          <Link className="text-link" href="/products">See all {products.length} products</Link>
        </div>
        <div className="grid three">{featured.map((product) => <ProductCard key={product.title} product={product} />)}</div>
      </section>

      <section className="section tinted">
        <div className="wrap split">
          <div>
            <h2>Service and support</h2>
            <ul className="ruled service-list">
              {services.map((service) => (
                <li key={service.title}><h3>{service.title}</h3><p>{service.desc}</p></li>
              ))}
            </ul>
            <Link className="text-link" href="/services">See all services</Link>
          </div>
          <Breakdown />
        </div>
      </section>

      <section className="wrap section split contact-split" id="enquire">
        <div>
          <h2>Tell us what you need</h2>
          <p className="lead">For a breakdown, calling is fastest.</p>
          <ContactDetails />
        </div>
        <EnquiryForm />
      </section>
    </>
  );
}
