import { useState } from "react";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import heroPhone from "../assets/hero-phone.webp";
import hero from "../assets/hero.webp";
import servicePhoto from "../assets/service-photo.webp";
import ContactPanel from "../components/ContactPanel";
import PlateLine from "../components/PlateLine";
import { MachineCard } from "../components/ProductCard";
import { about, qcis } from "../data/about";
import { findProduct, groupPath, groups } from "../data/catalogue";
import { products } from "../data/products";
import { homeServices } from "../data/services";
import { usePageMeta } from "../hooks/usePageMeta";
import { Link } from "../router";
import { PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";

/** Starts from what the visitor needs, not from our departments. */
const needs = [
  { title: "Want to buy a machine", text: "New CRON and pre-owned CTP machines.", href: groupPath("machines") },
  { title: "Need service support", text: "Call us with the model and the error message.", href: PHONE_HREF },
  { title: "I need a spare part", text: "Find it by name or number, or send a photo.", href: groupPath("spare-parts") },
  { title: "I want yearly service", text: "Scheduled visits on an annual contract.", href: "/services#annual" },
];
const featured = [
  ["cron-ctp", "CRON CTP"], ["screen-ctp", "SCREEN CTP"], ["ecrm-ctp", "ECRM CTP"],
  ["plate-processor", "Plate Processor"], ["iwaki-kbr-3xau3m-bellows-pump", "IWAKI Bellows Pump"], ["ctp-plate-processor-brush", "Processor Brush"],
].flatMap(([slug, name]) => {
  const product = findProduct(slug);
  return product ? [{ product, name }] : [];
});

export default function Home() {
  const [tab, setTab] = useState("");
  const group = groups.find((item) => item.slug === tab);
  const shown = group
    ? products.filter((product) => group.categories.includes(product.cat)).slice(0, 6).map((product) => ({ product, name: product.title }))
    : featured;
  usePageMeta(
    "Prepress and CTP service, spares and machines, Bengaluru",
    "Universal Graphic Services installs, services and repairs CTP and prepress systems, and supplies machines and spare parts, from Bengaluru.",
  );
  return (
    <>
      <section className="hero">
        <picture>
          <source media="(max-width: 899px)" srcSet={heroPhone} />
          <img src={hero} width={1376} height={768} alt="" {...{ fetchpriority: "high" }} />
        </picture>
        <span className="scan phone-only" aria-hidden="true" />
        <div className="wrap">
          <div className="hero-text">
            <p className="chip"><i aria-hidden="true" />Prepress technology · Bengaluru</p>
            <h1 tabIndex={-1}>Precision for every stage of prepress.</h1>
            <p className="lead">We service, repair and supply CTP machines, plate processors and spare parts for printers and publishers.</p>
            <div className="actions" data-has-call>
              <a className="button" href={PHONE_HREF} aria-label={`Call ${PHONE_DISPLAY}`}><Phone size={18} aria-hidden="true" /> <span><span className="call-word">Call </span>{PHONE_DISPLAY}</span></a>
              <Link className="button ghost" href="/services">What we do</Link>
            </div>
          </div>
          <ul className="needs">
            {needs.map((need) => {
              const content = (
                <>
                  <strong>{need.title}</strong>
                  <ArrowUpRight size={18} aria-hidden="true" />
                  <span>{need.text}</span>
                </>
              );
              return <li key={need.title}>{need.href.startsWith("tel:") ? <a href={need.href}>{content}</a> : <Link href={need.href}>{content}</Link>}</li>;
            })}
          </ul>
        </div>
      </section>

      <section className="section line-section">
        <div className="wrap">
          <div className="intro">
            <h2>We look after the whole plate line.</h2>
            <p className="lead">How a job file becomes a printed sheet, and what we handle at each step.</p>
          </div>
          <PlateLine />
        </div>
      </section>

      <section className="section dark services-home">
        <img src={servicePhoto} width={1200} height={896} alt="" loading="lazy" />
        <div className="wrap">
          <div>
            <h2>Complete service solutions.</h2>
            <ul className="service-list">
              {homeServices.map((service) => (
                <li key={service.id}>
                  <h3><Link href={`/services#${service.id}`}>{service.title}</Link></h3>
                  <ArrowRight size={18} aria-hidden="true" />
                  <p>{service.short}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section range">
        <div className="wrap">
          <div className="intro">
            <h2>Machines and parts we handle.</h2>
            <p className="lead">CRON, Agfa, SCREEN, FUJIFILM, ECRM, Glunz & Jensen and IWAKI are all in our catalogue.</p>
          </div>
          <div className="range-tools">
            <div className="tabs" role="group" aria-label="Category">
              <button type="button" aria-pressed={!tab} onClick={() => setTab("")}>All</button>
              {groups.map((item) => (
                <button key={item.slug} type="button" aria-pressed={tab === item.slug} onClick={() => setTab(item.slug)}>{item.label}</button>
              ))}
            </div>
            <Link className="link" href={tab ? groupPath(tab) : "/products"}>See everything <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <div className="rail" key={tab}>{shown.map(({ product, name }) => <MachineCard key={product.title} product={product} name={name} />)}</div>
        </div>
      </section>

      <section className="section cool about-home">
        <div className="wrap">
          <h2>{about.title}</h2>
          <div>
            <p className="statement">{about.intro[0]}</p>
            <dl className="qcis-short">
              {qcis.map((item) => <div key={item.title}><dt>{item.title}</dt><dd>{item.desc}</dd></div>)}
            </dl>
            <Link className="link" href="/about">More about UGS <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <ContactPanel />
    </>
  );
}
