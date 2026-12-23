import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import logo from "../assets/logo-on-black.webp";
import { useEnquiry } from "../enquiry";
import { Link, useRoute } from "../router";
import { PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";

const links = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
];

export default function Header() {
  const { path } = useRoute();
  const { start } = useEnquiry();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const outside = document.querySelectorAll<HTMLElement>("main, .site-footer");
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onDesktop = () => desktop.matches && setOpen(false);
    outside.forEach((element) => (element.inert = true));
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      outside.forEach((element) => (element.inert = false));
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  const isCurrent = (href: string) => path === href || (href !== "/" && path.startsWith(`${href}/`));

  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/" onClick={close}>
          <img src={logo} width={640} height={199} alt="Universal Graphic Services, home" />
        </Link>
        <a className="icon-button phone-only" href={PHONE_HREF} aria-label={`Call ${PHONE_DISPLAY}`}>
          <Phone size={22} aria-hidden="true" />
        </a>
        <button
          ref={toggle}
          type="button"
          className="icon-button phone-only"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
        <nav id="site-nav" className={open ? "site-nav is-open" : "site-nav"} aria-label="Main">
          {links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={isCurrent(link.href) ? "page" : undefined} onClick={close}>
              {link.label}
            </Link>
          ))}
          <a className="nav-phone" href={PHONE_HREF}><Phone size={18} aria-hidden="true" /> {PHONE_DISPLAY}</a>
          <button type="button" className="button" onClick={() => { close(); start("General Enquiry"); }}>
            Get in touch <ArrowRight size={18} aria-hidden="true" />
          </button>
        </nav>
      </div>
    </header>
  );
}
