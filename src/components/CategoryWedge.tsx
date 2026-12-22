import { useState } from "react";
import { categoryOrder, categoryPath } from "../data/catalogue";
import { categoryLabels, products } from "../data/products";
import type { Figure } from "../halftone/figures";
import { Link } from "../router";
import Halftone from "./Halftone";

const figures: Figure[] = ["platesetter", "processor", "gear", "blanket", "screen"];

/** Five plates in stepped tones, like a print control strip. One is open at a time. */
export default function CategoryWedge() {
  const [open, setOpen] = useState(0);
  return (
    <section className="wedge" aria-label="Product categories">
      {categoryOrder.map((category, index) => {
        const items = products.filter((product) => product.cat === category);
        const label = categoryLabels[category];
        const isOpen = open === index;
        return (
          <div key={category} className={`wedge-step step-${index}${isOpen ? " is-open" : ""}`}>
            <h2>
              <button type="button" aria-expanded={isOpen} aria-controls={`wedge-${index}`} onClick={() => setOpen(index)}>
                {label} <span>{items.length}</span>
              </button>
            </h2>
            <div className="wedge-body" id={`wedge-${index}`} hidden={!isOpen}>
              <Halftone figure={figures[index]} colour={index > 1 ? "#ffffff" : "#101113"} />
              <div>
                <p>{items.slice(0, 3).map((product) => product.title).join(", ")}</p>
                <Link className="button" href={categoryPath(category)}>
                  Browse {category === "CTP" ? label : label.toLowerCase()}
                </Link>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
