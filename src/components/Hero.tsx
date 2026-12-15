import { Phone } from "lucide-react";
import { products, productHash } from "../data/products";
import { PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";
import { navigateTo } from "../utils/navigation";

const featured = products.find((product) => product.title === "CRON CTP — H Series")!;

export default function Hero() {
  return (
    <section id="home" className="hero on-ink photo-hero" aria-labelledby="hero-title">
      <div className="wrap photo-hero-grid">
        <div className="photo-hero-copy">
          <p className="photo-eyebrow">Universal Graphic Services</p>
          <h1 id="hero-title">Prepress equipment.<br />Engineering support.</h1>
          <p className="hero-lead">CTP machines, spares and consumables for printers. We install, service and upgrade the systems you run.</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#products" onClick={(event) => {
              event.preventDefault();
              window.dispatchEvent(new CustomEvent("set-product-filter", { detail: "CTP" }));
              navigateTo("#products");
            }}>Explore CTP equipment</a>
            <a className="hero-call" href={PHONE_HREF}>
              <Phone size={16} aria-hidden="true" />
              <span><span>Need service?</span><strong>{PHONE_DISPLAY}</strong></span>
            </a>
          </div>
        </div>
        <a className="featured-machine" href={productHash(featured.title)} aria-label={`View ${featured.title}`}>
          <div className="featured-image">
            <img src={featured.img} alt={featured.title} width="1600" height="1091" fetchPriority="high" />
          </div>
          <span className="featured-label"><strong>{featured.title}</strong><span>View equipment</span></span>
        </a>
      </div>
      <svg className="hero-edge" viewBox="0 0 1440 88" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path className="fill" d="M0 88V70C420 92 980 86 1440 6V88Z" />
        <path className="stroke" d="M0 70C420 92 980 86 1440 6" />
      </svg>
    </section>
  );
}
