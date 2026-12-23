import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import heroPhone from "../assets/hero-phone.webp";
import hero from "../assets/hero.webp";
import servicePhoto from "../assets/service-photo.webp";
import AboutContent from "../components/AboutContent";
import ContactDetails from "../components/ContactDetails";
import EnquiryForm from "../components/EnquiryForm";
import { ProductCard } from "../components/ProductCard";
import ServiceGrid from "../components/ServiceGrid";
import { findProduct, groupPath, groups } from "../data/catalogue";
import { products } from "../data/products";
import { useEnquiry } from "../enquiry";
import { usePageMeta } from "../hooks/usePageMeta";
import { Link } from "../router";

const pillars = [
  { label: "Imaging", title: "CTP platesetters", text: "New CRON and pre-owned Agfa, ECRM, FUJIFILM and SCREEN systems.", href: groupPath("ctp") },
  { label: "Processing", title: "Plate processors", text: "Glunz & Jensen and other offset plate processors.", href: groupPath("processors") },
  { label: "Workflow", title: "RIP and consumables", text: "RIP software and offset blankets.", href: groupPath("consumables-and-software") },
  { label: "Uptime", title: "Spare parts", text: "Pumps, filters, heaters, brushes and drive parts.", href: groupPath("spare-parts") },
];
const featured = [
  "cron-ctp-h-series", "screen-ctp", "glunz-and-jensen-offset-processor",
  "ctp-plate-processor-brush", "offset-blanket", "iwaki-kbr-3xau3m-bellows-pump",
].flatMap((slug) => findProduct(slug) ?? []);

export default function Home() {
  const { start } = useEnquiry();
  const [tab, setTab] = useState("");
  const group = groups.find((item) => item.slug === tab);
  const shown = group ? products.filter((product) => group.categories.includes(product.cat)).slice(0, 6) : featured;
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
            <p className="chip glass"><i aria-hidden="true" />Prepress technology, Bengaluru</p>
            <h1 tabIndex={-1}>Precision for every stage of prepress.</h1>
            <p className="lead">
              Prepress equipment, compatible spare parts, consumables and expert engineering support, to keep your plate line running smoothly.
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
              <Link className="button dark" href={tab ? groupPath(tab) : "/products"}>Full catalogue <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="grid">{shown.map((product) => <ProductCard key={product.title} product={product} />)}</div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap service-split">
          <img src={servicePhoto} width={1000} height={750} alt="Plate processor with its covers open for service" loading="lazy" />
          <div>
            <p className="chip glass coral">What we offer</p>
            <h2>Complete service solutions.</h2>
            <Link className="button" href="/services">Request a service <ArrowRight size={18} aria-hidden="true" /></Link>
            <ServiceGrid />
          </div>
        </div>
      </section>

      <section className="section" id="enquire">
        <div className="wrap contact-split">
          <div>
            <p className="chip white">Get in touch</p>
            <h2>Let’s work together.</h2>
            <p className="lead">Have a question or need a quote? Share your machine model, part number or requirement. For a breakdown, calling is fastest.</p>
            <ContactDetails />
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
