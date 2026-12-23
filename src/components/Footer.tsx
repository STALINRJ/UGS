import logo from "../assets/logo-on-dark.png";
import { groupPath, groups } from "../data/catalogue";
import { Link } from "../router";
import { ADDRESS, EMAIL, HOURS, PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <img src={logo} width={720} height={223} alt="Universal Graphic Services" loading="lazy" />
        <nav aria-label="Products">
          <Link href="/products">All products</Link>
          {groups.map((group) => <Link key={group.slug} href={groupPath(group.slug)}>{group.label}</Link>)}
        </nav>
        <nav aria-label="Company">
          <Link href="/services">Services</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy</Link>
        </nav>
        <div>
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
