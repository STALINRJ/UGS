import logo from "../assets/logo-with-tagline.jpg";
import { EMAIL, PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";

const brands = ["Heidelberg", "KOMORI", "MAN Roland", "Mitsubishi", "Sakurai", "Planeta", "Goss", "Akiyama"];

const links = [
  { label: "Equipment and parts", href: "#products" },
  { label: "Service and support", href: "#services" },
  { label: "About us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const offerings = [
  "CTP and prepress equipment",
  "Spare parts",
  "Consumables",
  "Installation and commissioning",
  "Maintenance and repair",
  "Upgrades and technical support",
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="closing">
          <p>LET US GROW TOGETHER.</p>
        </div>
        <div className="footer-grid">
          <div>
            <img
              className="footer-logo"
              src={logo}
              width={900}
              height={330}
              alt="Universal Graphic Services — Engineering Print. Powering Performance."
            />
          </div>
          <nav aria-label="Footer">
            <h2>Site</h2>
            <ul>
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2>What we offer</h2>
            <ul>
              {offerings.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Contact</h2>
            <address>
              <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
              <br />
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <br />
              Rajarajeshwari Nagar, Bangalore-560098
            </address>
            <p className="brands-line">Brands we support: {brands.join(", ")}.</p>
          </div>
        </div>
        <div className="colophon">
          <span>© {new Date().getFullYear()} Universal Graphic Services</span>
          <span>Bangalore, Karnataka</span>
        </div>
      </div>
    </footer>
  );
}
