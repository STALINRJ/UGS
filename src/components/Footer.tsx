import logo from "../assets/logo-on-black.webp";
import { groupPath, groups } from "../data/catalogue";
import { Link } from "../router";
import { ADDRESS, EMAIL, HOURS, PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <img src={logo} width={640} height={199} alt="Universal Graphic Services" loading="lazy" />
          <p className="mono coral">Let us grow together.</p>
          <p>Prepress equipment, spare parts, consumables, software and engineering support.</p>
        </div>
        <nav aria-label="Company">
          <h2>Quick links</h2>
          <Link href="/">Home</Link>
          <Link href="/about">About us</Link>
          <Link href="/services">Services</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy</Link>
        </nav>
        <nav aria-label="Products">
          <h2>Products</h2>
          {groups.map((group) => <Link key={group.slug} href={groupPath(group.slug)}>{group.label}</Link>)}
        </nav>
        <div>
          <h2>Contact</h2>
          <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <address>{ADDRESS.map((line) => <span key={line}>{line}</span>)}</address>
          <p>{HOURS}</p>
        </div>
      </div>
      <p className="wrap copyright">© {new Date().getFullYear()} Universal Graphic Services</p>
    </footer>
  );
}
