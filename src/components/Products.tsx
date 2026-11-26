import { useState, useEffect } from "react";
import { ChevronRight } from "lucide-react";
import { products, categories, type Product } from "../data/products";
import { sentence } from "../utils/labels";
import { startEnquiry } from "../utils/contact";

const notes: Record<string, string> = {
  ALL: "Equipment, spare parts and consumables for prepress and the pressroom.",
  MACHINES: "New and refurbished machines. Tell us your plate size and volume and we’ll suggest options.",
  "SPARE PARTS": "Send the make, model and part number and we’ll check compatibility before you order.",
  CONSUMABLES: "Plates, ink, coating and chemistry. Tell us your platesetter or press so we can match the product.",
};

/** First sentence of the catalogue description, used as the scannable summary. */
const summary = (p: Product) => p.description.split(/(?<=\.)\s/)[0];

export default function Products() {
  const [active, setActive] = useState("ALL");
  const filtered = active === "ALL" ? products : products.filter((p) => p.cat === active);

  useEffect(() => {
    const handler = (e: Event) => setActive((e as CustomEvent<string>).detail);
    window.addEventListener("set-product-filter", handler);
    return () => window.removeEventListener("set-product-filter", handler);
  }, []);

  return (
    <section id="products" className="section" aria-labelledby="products-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="products-title">Equipment, spare parts and consumables</h2>
          <p>
            The listings below are a starting point, not a stock list. If you don’t see your machine or part, ask —
            sourcing the right item is most of what we do.
          </p>
        </div>

        <div role="group" aria-label="Show category" className="filters">
          {categories.map((c) => (
            <button key={c} type="button" aria-pressed={c === active} onClick={() => setActive(c)}>
              {c === "ALL" ? "All" : sentence(c)}
            </button>
          ))}
        </div>
        <div className="filter-note">
          <p>{notes[active] ?? notes.ALL}</p>
          <p role="status" className="count">
            {filtered.length} {filtered.length === 1 ? "listing" : "listings"}
          </p>
        </div>

        {filtered.length ? (
          <ul className="catalogue">
            {filtered.map((p) => (
              <li key={p.title}>
                <button
                  type="button"
                  className="product-row"
                  aria-haspopup="dialog"
                  onClick={() => window.dispatchEvent(new CustomEvent("open-product", { detail: p.title }))}
                >
                  <span className="p-main">
                    <span className="p-title">{p.title}</span>
                    <span className="p-summary">{summary(p)}</span>
                  </span>
                  <span className="p-facts">
                    <span className="tag">{sentence(p.cat)}</span>
                    {p.condition && <span className="tag tag-condition">{p.condition}</span>}
                  </span>
                  <ChevronRight size={20} aria-hidden="true" />
                  <span className="sr-only">, view details</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="empty">
            <p>No listings in this category yet.</p>
            <button className="btn btn-quiet" type="button" onClick={() => setActive("ALL")}>
              Show all listings
            </button>
          </div>
        )}

        <div className="catalogue-foot">
          <div>
            <h3>Looking for something not listed?</h3>
            <p>Send the make, model and part number, or a photo of the label, and an engineer will reply.</p>
          </div>
          <button
            type="button"
            className="btn btn-quiet"
            onClick={() => startEnquiry({ category: active === "CONSUMABLES" ? "Consumables" : "Spare Parts", product: "" })}
          >
            Ask about a part
          </button>
        </div>
      </div>
    </section>
  );
}
