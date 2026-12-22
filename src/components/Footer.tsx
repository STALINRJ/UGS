import logo from "../assets/logo-on-dark.png";
import { categoryOrder, categoryPath } from "../data/catalogue";
import { categoryLabels } from "../data/products";
import { useEnquiry } from "../enquiry";
import { Link } from "../router";
import { ADDRESS, EMAIL, HOURS, PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";
import FitText from "./FitText";

export default function Footer() {
  const { start } = useEnquiry();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <FitText as="p" lines={["LET US GROW", "TOGETHER."]} animate={false} max={300} />
        <div className="footer-enquiry">
          <div>
            <p>Machine down? Talk to an engineer.</p>
            <a className="phone" href={PHONE_HREF}>{PHONE_DISPLAY}</a>
          </div>
          <button type="button" className="button" onClick={() => start("General Enquiry")}>Send an enquiry</button>
        </div>
        <div className="footer-grid">
          <div>
            <img src={logo} width={720} height={223} alt="Universal Graphic Services" loading="lazy" />
            <p>Engineering Print. Powering Performance.</p>
          </div>
          <nav aria-label="Product categories">
            {categoryOrder.map((category) => (
              <Link key={category} href={categoryPath(category)}>{categoryLabels[category]}</Link>
            ))}
          </nav>
          <nav aria-label="Company">
            <Link href="/services">Services</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy">Privacy</Link>
          </nav>
          <div>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <p>{HOURS}</p>
            <address>{ADDRESS.map((line) => <span key={line}>{line}</span>)}</address>
          </div>
        </div>
        <p className="copyright">© {new Date().getFullYear()} Universal Graphic Services</p>
      </div>
    </footer>
  );
}
