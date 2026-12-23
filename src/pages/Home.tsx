import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import heroPhone from "../assets/hero-phone.webp";
import hero from "../assets/hero.webp";
import servicePhoto from "../assets/service-photo.webp";
import AboutContent from "../components/AboutContent";
import ContactDetails from "../components/ContactDetails";
import EnquiryForm from "../components/EnquiryForm";
import { ProductCard } from "../components/ProductCard";
import { ServiceCards } from "../components/ServiceGrid";
import { findProduct, groupPath, groups } from "../data/catalogue";
import { products } from "../data/products";
import { useEnquiry } from "../enquiry";
import { usePageMeta } from "../hooks/usePageMeta";
import { Link } from "../router";

const pillars = [
  { label: "Imaging", title: "CTP Platesetters", text: "New CRON and pre-owned Agfa, ECRM, FUJIFILM & SCREEN systems.", href: groupPath("ctp") },
  { label: "Processing", title: "Plate Processors", text: "Glunz & Jensen and other commercial offset plate processors.", href: groupPath("processors") },
  { label: "Workflow", title: "RIP & Consumables", text: "Workflow RIP stations and pressroom offset blankets.", href: groupPath("consumables-and-software") },
  { label: "Uptime", title: "Spare Parts", text: "Compatible pumps, filters, heaters, brushes and clips.", href: groupPath("spare-parts") },
];
/** The six listings and short names from the Stitch design. */
const featured = [
  ["cron-ctp", "CRON CTP"], ["agfa-advantage-n-dl", "Agfa Advantage N DL"],
  ["glunz-and-jensen-offset-processor", "Glunz & Jensen Processor"], ["rip-station", "RIP Station"],
  ["offset-blanket", "Offset Blanket"], ["iwaki-kbr-3xau3m-bellows-pump", "IWAKI Bellows Pump"],
].flatMap(([slug, name]) => {
  const product = findProduct(slug);
  return product ? [{ product, name }] : [];
});

export default function Home() {
  const { start } = useEnquiry();
  const [tab, setTab] = useState("");
  const group = groups.find((item) => item.slug === tab);
  const shown = group ? products.filter((product) => group.categories.includes(product.cat)).slice(0, 6).map((product) => ({ product, name: product.title })) : featured;
  usePageMeta(
    "Prepress and CTP equipment, spares and service, Bangalore",
    "CTP machines, spares and consumables for printers. Universal Graphic Services installs, services and upgrades prepress systems from Bangalore.",
  );
  return (
    <>
      <section className="hero">
        <picture>
          <source media="(max-width: 899px)" srcSet={heroPhone} />
          <img src={hero} width={1376} height={768} alt="" {...{ fetchpriority: "high" }} />
        </picture>
        <div className="wrap">
          <div className="hero-text">
            <p className="chip glass"><i aria-hidden="true" />Prepress technology · Bengaluru</p>
            <h1 tabIndex={-1}>Precision for every stage of prepress.</h1>
            <p className="lead">
              Prepress equipment, compatible spare parts, consumables, and expert engineering support, built to maximize uptime and keep your plate line running smoothly.
            </p>
            <div className="actions">
              <Link className="button" href="/products">Explore solutions <ArrowRight size={18} aria-hidden="true" /></Link>
              <button type="button" className="button ghost" onClick={() => start("Technical Support")}>Talk to engineering</button>
            </div>
          </div>
          <div className="pillars">
            {pillars.map((pillar) => (
              <Link key={pillar.title} href={pillar.href}>
                <span className="mono coral">{pillar.label}</span>
                <ArrowUpRight size={18} aria-hidden="true" />
                <strong>{pillar.title}</strong>
                <span className="pillar-text">{pillar.text}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section"><div className="wrap"><AboutContent onHome /></div></section>

      <section className="section cool">
        <div className="wrap">
          <div className="range-head">
            <div>
              <p className="chip white">Our products</p>
              <h2>Explore our range</h2>
            </div>
            <div className="range-tools">
              <div className="tabs" role="group" aria-label="Product categories">
                <button type="button" aria-pressed={!tab} onClick={() => setTab("")}>All</button>
                {groups.map((item) => (
                  <button key={item.slug} type="button" aria-pressed={tab === item.slug} onClick={() => setTab(item.slug)}>{item.label}</button>
                ))}
              </div>
              <Link className="button dark small-pill" href={tab ? groupPath(tab) : "/products"}>Full catalogue <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="grid">{shown.map(({ product, name }) => <ProductCard key={product.title} product={product} name={name} />)}</div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap service-split home-services">
          <img src={servicePhoto} width={1200} height={896} alt="" loading="lazy" />
          <div>
            <div className="service-head">
              <div>
                <p className="chip glass coral">What we offer</p>
                <h2>Complete service solutions.</h2>
              </div>
              <button type="button" className="button small-pill" onClick={() => start("Machine Service")}>Request a service <ArrowRight size={18} aria-hidden="true" /></button>
            </div>
            <ServiceCards />
          </div>
        </div>
      </section>

      <section className="section" id="enquire">
        <div className="wrap contact-split">
          <div>
            <p className="chip white">Get in touch</p>
            <h2>Let’s work together.</h2>
            <p className="contact-text">Have a question or need a quote? Share your machine model, part number, or pressroom requirement. For a breakdown, calling us is the fastest way.</p>
            <ContactDetails short />
          </div>
          <EnquiryForm short />
        </div>
      </section>
    </>
  );
}
