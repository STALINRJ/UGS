import logo from "../assets/logo-on-black.webp";
import { Link } from "../router";
import { EMAIL, PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <img src={logo} width={640} height={199} alt="Universal Graphic Services" loading="lazy" />
        <p>Technical partner for prepress equipment, spares and engineering support. Bengaluru, India.</p>
        <nav aria-label="Footer">
          <Link href="/services">Services</Link>
          <Link href="/products">Machines & parts</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy</Link>
        </nav>
        <p className="footer-contact"><a href={PHONE_HREF}>{PHONE_DISPLAY}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
      </div>
    </footer>
  );
}
