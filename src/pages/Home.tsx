import { ArrowRight, Award, Clock, Phone, Settings, Wrench } from "lucide-react";
import heroPhone from "../assets/hero-phone.webp";
import hero from "../assets/hero.webp";
import consumables from "../assets/tile-consumables.webp";
import identify from "../assets/tile-identify.webp";
import machines from "../assets/tile-machines.webp";
import parts from "../assets/tile-parts.webp";
import servicesImage from "../assets/tile-services.webp";
import Breakdown from "../components/Breakdown";
import ContactDetails from "../components/ContactDetails";
import EnquiryForm from "../components/EnquiryForm";
import ProductCard from "../components/ProductCard";
import Qcis from "../components/Qcis";
import ServiceGrid from "../components/ServiceGrid";
import { about } from "../data/about";
import { findProduct, groupPath } from "../data/catalogue";
import { products } from "../data/products";
import { usePageMeta } from "../hooks/usePageMeta";
import { Link } from "../router";
import { PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";

const facts = [
  { icon: Award, title: "Nearly two decades", text: "in imaging technology" },
  { icon: Settings, title: "Machines and spares", text: "new and pre-owned CTP" },
  { icon: Wrench, title: "Engineering support", text: "installation to repair" },
  { icon: Clock, title: "Mon – Sat", text: "9:00 AM – 7:00 PM" },
];
const tiles = [
  { title: "Spare parts", text: "Pumps, heaters, brushes, filters and drive parts for plate processors and CTP.", image: parts, href: groupPath("spare-parts") },
  { title: "Machines", text: "New and pre-owned CTP machines, and plate processors.", image: machines, href: groupPath("machines") },
  { title: "Services", text: "Installation, maintenance, repair and upgrades.", image: servicesImage, href: "/services" },
  { title: "Consumables and software", text: "Offset blankets and RIP software.", image: consumables, href: groupPath("consumables-and-software") },
  { title: "Identify a part", text: "Send a photo. You don’t need to know its name.", image: identify, href: "/products#part-help" },
];
const featured = [
  "cron-ctp-h-series", "screen-ctp", "ecrm-ctp", "glunz-and-jensen-offset-processor",
  "iwaki-kbr-3xau3m-bellows-pump", "ctp-plate-processor-brush", "can-ld-components", "offset-blanket",
].flatMap((slug) => findProduct(slug) ?? []);
const brands = ["CRON", "Agfa", "SCREEN", "FUJIFILM", "ECRM", "Glunz & Jensen", "IWAKI"];

export default function Home() {
  usePageMeta(
    "Prepress and CTP equipment, spares and service, Bangalore",
    "CTP machines, spares and consumables for printers. Universal Graphic Services installs, services and upgrades prepress systems from Bangalore.",
  );
  return (
    <>
      <section className="hero">
        <picture>
          <source media="(max-width: 899px)" srcSet={heroPhone} />
          <img src={hero} width={1920} height={1000} alt="CRON CTP H Series computer-to-plate machine" {...{ fetchpriority: "high" }} />
        </picture>
        <div className="wrap">
          <div className="hero-text">
            <h1 tabIndex={-1}>Engineered for <br />perfect <em>print.</em></h1>
            <p className="lead">
              CTP machines, spares and consumables for printers. We install, service and upgrade the prepress systems you run.
            </p>
            <div className="actions">
              <Link className="button" href="/products">Explore products <ArrowRight size={18} aria-hidden="true" /></Link>
              <a className="button outline" href={PHONE_HREF}><Phone size={18} aria-hidden="true" /> {PHONE_DISPLAY}</a>
            </div>
          </div>
          <ul className="facts-bar">
            {facts.map(({ icon: Icon, title, text }) => (
              <li key={title}><Icon size={28} aria-hidden="true" /><span><b>{title}</b>{text}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap tiles" aria-label="What we offer">
        {tiles.map((tile) => (
          <Link key={tile.title} className="tile" href={tile.href}>
            <img src={tile.image} alt="" loading="lazy" />
            <span className="tile-text">
              <strong>{tile.title}</strong>
              <span>{tile.text}</span>
              <span className="more">Explore <ArrowRight size={16} aria-hidden="true" /></span>
            </span>
          </Link>
        ))}
      </section>

      <section className="wrap why">
        <div className="panel">
          <div className="why-head">
            <h2>Your trusted partner in <em>prepress technology.</em></h2>
            <div>
              <p>{about.intro[0]}</p>
              <Link className="more" href="/about">About UGS <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
          <Qcis />
        </div>
        <Breakdown />
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>Explore our <em>range</em></h2>
          <Link className="more" href="/products">See all {products.length} products <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="grid">{featured.map((product) => <ProductCard key={product.title} product={product} />)}</div>
        <div className="brands">
          <span>Brands in our catalogue</span>
          <ul>{brands.map((brand) => <li key={brand}>{brand}</li>)}</ul>
        </div>
      </section>

      <section className="dark section">
        <div className="wrap service-split">
          <div>
            <h2>Complete service <em>solutions.</em></h2>
            <p className="lead">From installation to modernization, our engineers keep prepress systems running.</p>
            <Link className="button" href="/services">See all services <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <ServiceGrid />
        </div>
      </section>

      <section className="dark contact section" id="enquire">
        <div className="wrap contact-split">
          <div>
            <h2>Let us grow <em>together.</em></h2>
            <p className="lead">Tell us about your machine or the part you need. For a breakdown, calling is fastest.</p>
            <ContactDetails />
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
