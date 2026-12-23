import logo from "../assets/logo-on-black.webp";
import { Link } from "../router";
import { EMAIL, HOURS, PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <img src={logo} width={640} height={199} alt="Universal Graphic Services" loading="lazy" />
          <p className="mono coral">Let us grow together.</p>
          <p>Bangalore-based technical partner for prepress equipment, hardware, software, consumables, and engineering support.</p>
        </div>
        <nav aria-label="Footer">
          <h2>Quick Links</h2>
          <Link href="/">Home</Link>
          <Link href="/about">About Us</Link>
          <Link href="/products">Products</Link>
          <Link href="/services">Services</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy</Link>
        </nav>
        <div>
          <h2>Contact</h2>
          <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <p>{HOURS} · Bengaluru</p>
        </div>
      </div>
    </footer>
  );
}
