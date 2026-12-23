import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import logo from "../assets/logo-on-black.webp";
import { Link, useRoute } from "../router";
import { HOURS, PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";
import { SaveContact } from "./ContactActions";

const links = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Machines & parts", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const { path } = useRoute();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const outside = document.querySelectorAll<HTMLElement>("main, .site-footer, .action-bar");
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
      outside.forEach((element) => (element.inert = element.classList.contains("is-hidden")));
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  const isCurrent = (href: string) => path === href || (href !== "/" && path.startsWith(`${href}/`));

  return (
    <header className="site-header">
      <div className="pill-bar">
        <Link className="brand" href="/" onClick={close}>
          <img src={logo} width={640} height={199} alt="Universal Graphic Services, home" />
        </Link>
        <button
          ref={toggle}
          type="button"
          className="menu-button phone-only"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"} {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
        <nav id="site-nav" className={open ? "site-nav is-open" : "site-nav"} aria-label="Main">
          {links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={isCurrent(link.href) ? "page" : undefined} onClick={close}>
              {link.label}
            </Link>
          ))}
          <div className="menu-foot phone-only">
            <p>{HOURS}</p>
            <SaveContact />
          </div>
          <a className="button nav-call" href={PHONE_HREF}><Phone size={16} aria-hidden="true" /> {PHONE_DISPLAY}</a>
        </nav>
      </div>
    </header>
  );
}
