import { useState, useEffect, useRef } from "react";
import { Menu, X, Phone } from "lucide-react";
import { navigateTo } from "../utils/navigation";
import { PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";
import logo from "../assets/logo-on-dark.png";

const navLinks = [
  { label: "Equipment & parts", href: "#products" },
  { label: "Service & support", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const clickedRef = useRef(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const ids = ["#home", ...navLinks.map((l) => l.href)];
    const observer = new IntersectionObserver(
      (entries) => {
        if (clickedRef.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const href = `#${entry.target.id}`;
            setActive(href === "#home" ? null : href);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );
    ids.forEach((href) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    const query = window.matchMedia("(min-width: 1100px)");
    const onResize = () => query.matches && setOpen(false);
    query.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      query.removeEventListener("change", onResize);
    };
  }, [open]);

  const go = (href: string, focusTarget: boolean) => {
    clickedRef.current = true;
    setActive(href);
    setOpen(false);
    // Wait for the menu to close so the scroll target is measured in its final position.
    requestAnimationFrame(() => {
      navigateTo(href);
      if (focusTarget) {
        const target = document.querySelector<HTMLElement>(href);
        target?.setAttribute("tabindex", "-1");
        target?.focus({ preventScroll: true });
      }
    });
    window.setTimeout(() => (clickedRef.current = false), 1200);
  };

  const links = navLinks.map((link) => (
    <a
      key={link.href}
      href={link.href}
      aria-current={active === link.href ? "location" : undefined}
      onClick={(e) => {
        e.preventDefault();
        go(link.href, open);
      }}
    >
      {link.label}
    </a>
  ));

  return (
    <header className="site-header on-ink">
      <div className="wrap header-row">
        <a
          className="brand"
          href="#home"
          aria-label="Universal Graphic Services, back to top"
          onClick={() => {
            setOpen(false);
            setActive(null);
          }}
        >
          <img src={logo} width={720} height={223} alt="Universal Graphic Services" />
        </a>
        <nav className="desktop-nav" aria-label="Main">
          {links}
        </nav>
        <a className="header-phone" href={PHONE_HREF}>
          <Phone size={16} aria-hidden="true" />
          {PHONE_DISPLAY}
        </a>
        <a
          className="btn btn-primary header-enquire"
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            go("#contact", false);
          }}
        >
          Send an enquiry
        </a>
        <a className="icon-btn call-btn" href={PHONE_HREF} aria-label={`Call ${PHONE_DISPLAY}`}>
          <Phone size={20} aria-hidden="true" />
        </a>
        <button
          className="icon-btn menu-toggle"
          ref={menuButton}
          aria-controls="mobile-navigation"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav id="mobile-navigation" aria-label="Main" hidden={!open}>
        {links}
        <div className="mobile-actions">
          <a className="btn btn-primary" href="#contact" onClick={(e) => { e.preventDefault(); go("#contact", true); }}>
            Send an enquiry
          </a>
          <a className="btn btn-quiet" href={PHONE_HREF}>
            <Phone size={18} aria-hidden="true" />
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </nav>
    </header>
  );
}
