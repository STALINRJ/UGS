import { useState, useEffect } from "react";
import { ChevronRight } from "lucide-react";
import { products, categories, categoryLabels, productHash } from "../data/products";
import { startEnquiry } from "../utils/contact";

const notes: Record<string, string> = {
  ALL: "Equipment, spare parts and consumables for prepress and the pressroom.",
  CTP: "New CRON and pre-owned CTP systems. Ask us which options suit your plate size and volume.",
  PROCESSOR: "Match the processor to your plate workflow.",
  "SPARE PARTS": "Send the machine make, model and part number so we can check compatibility.",
  CONSUMABLES: "Tell us what you run so we can match the consumable to your press.",
  SOFTWARE: "Ask about prepress workflow and RIP compatibility.",
};

export default function Products() {
  const [active, setActive] = useState("CTP");
  const filtered = active === "ALL" ? products : products.filter((p) => p.cat === active);
  useEffect(() => {
    const handler = (event: Event) => {
      const filter = (event as CustomEvent<string>).detail;
      if (categories.includes(filter)) setActive(filter);
    };
    window.addEventListener("set-product-filter", handler);
    return () => window.removeEventListener("set-product-filter", handler);
  }, []);

  return (
    <section id="products" className="section photo-catalogue" aria-labelledby="products-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="products-title">Product catalogue</h2>
          <p>Browse the equipment and parts we work with. Ask us to confirm availability and specifications.</p>
        </div>
        <div role="group" aria-label="Show category" className="filters">
          {categories.map((category) => (
            <button key={category} type="button" aria-pressed={category === active} onClick={() => setActive(category)}>
              {categoryLabels[category]}
            </button>
          ))}
        </div>
        <div className="filter-note">
          <p>{notes[active]}</p>
          <p role="status" className="count">{filtered.length} {filtered.length === 1 ? "listing" : "listings"}</p>
        </div>
        <ul className="photo-products">
          {filtered.map((product) => (
            <li key={product.title}>
              <a className="photo-product" href={productHash(product.title)} aria-haspopup="dialog">
                <span className="product-thumb"><img src={product.img} alt="" loading="lazy" decoding="async" /></span>
                <span className="product-text">
                  <span className="product-meta">{product.group || categoryLabels[product.cat]}</span>
                  <strong>{product.title}</strong>
                  <ChevronRight size={18} aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="catalogue-foot">
          <div>
            <h3>Looking for something not listed?</h3>
            <p>Ask with the make, model or part number.</p>
          </div>
          <button type="button" className="btn btn-quiet" onClick={() => startEnquiry({
            category: active === "SPARE PARTS" ? "Spare Parts" : active === "CONSUMABLES" ? "Consumables" : "Product Enquiry",
            product: "",
          })}>Ask UGS</button>
        </div>
      </div>
    </section>
  );
}
