import { ChevronRight } from "lucide-react";
import { products } from "../data/products";
import { navigateTo } from "../utils/navigation";

const routes = [
  { title: "Equipment", desc: "New CRON and pre-owned CTP systems", filter: "CTP", model: "Agfa Advantage N DL" },
  { title: "Spare parts", desc: "Processor and platesetter components", filter: "SPARE PARTS", model: "Processor Drive Components" },
  { title: "Consumables", desc: "Supplies for the pressroom", filter: "CONSUMABLES", model: "Offset Blanket" },
];

export default function Categories() {
  return (
    <nav className="wrap photo-categories" aria-label="Browse by category">
      {routes.map((route) => {
        const product = products.find((item) => item.title === route.model);
        return (
          <a className="photo-category" key={route.filter} href="#products" onClick={(event) => {
            event.preventDefault();
            window.dispatchEvent(new CustomEvent("set-product-filter", { detail: route.filter }));
            navigateTo("#products");
          }}>
            {product && <img src={product.img} alt="" loading="lazy" decoding="async" />}
            <span className="category-label"><strong>{route.title}</strong><span>{route.desc}</span><ChevronRight size={20} aria-hidden="true" /></span>
          </a>
        );
      })}
    </nav>
  );
}
