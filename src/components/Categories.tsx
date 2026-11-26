import { ChevronRight, Phone } from "lucide-react";
import { navigateTo } from "../utils/navigation";
import { PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";

/** Hero routes: one direct path for each kind of visitor. Keys match catalogue categories. */
const routes = [
  { title: "Equipment", desc: "CTP and printing machines, new and refurbished", filter: "MACHINES" },
  { title: "Spare parts", desc: "Rollers, blankets, gears and bearings", filter: "SPARE PARTS" },
  { title: "Consumables", desc: "CTP plates, ink, coating and fountain solution", filter: "CONSUMABLES" },
];

export default function Categories() {
  return (
    <nav aria-label="Where would you like to start?">
      <ul className="routes">
        {routes.map((r) => (
          <li key={r.filter}>
            <a
              href="#products"
              onClick={(e) => {
                e.preventDefault();
                window.dispatchEvent(new CustomEvent("set-product-filter", { detail: r.filter }));
                navigateTo("#products");
              }}
            >
              <span className="route-title">{r.title}</span>
              <span className="route-desc">{r.desc}</span>
              <ChevronRight size={18} aria-hidden="true" />
            </a>
          </li>
        ))}
        <li>
          <a className="route-urgent" href={PHONE_HREF}>
            <span className="route-title">Machine down?</span>
            <span className="route-desc">Call {PHONE_DISPLAY}</span>
            <Phone size={18} aria-hidden="true" />
          </a>
        </li>
      </ul>
    </nav>
  );
}
