import { useState, useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { EMAIL, HOURS, PHONE_DISPLAY, PHONE_HREF, type PrefillDetail } from "../utils/contact";

const categories = [
  "General Enquiry",
  "Product Enquiry",
  "Machine Sales",
  "Spare Parts",
  "Machine Service",
  "Annual Maintenance Contract (AMC)",
  "Machine Installation",
  "Technical Support",
  "Consumables",
  "Request a Quotation",
  "Other",
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    category: "",
    message: "",
  });

  useEffect(() => {
    const handler = (e: Event) => {
      const { category, product } = (e as CustomEvent<PrefillDetail>).detail;
      setSubmitted(false);
      setForm((prev) => ({
        ...prev,
        category,
        message: product ? `I would like to enquire about: ${product}` : prev.message,
      }));
      const el = formRef.current;
      if (el) {
        el.classList.remove("flash");
        void el.offsetWidth;
        el.classList.add("flash");
      }
    };
    window.addEventListener("prefill-contact", handler);
    return () => window.removeEventListener("prefill-contact", handler);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `${form.category || "Website enquiry"} — ${form.name.trim()}`;
    const body = `Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Company: ${form.company}

${form.message}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [key]: e.target.value });

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div>
          <h2 id="contact-title">Talk to our team</h2>
          <p className="lede">
            Ask about a machine, check whether a part fits, or book an engineer. For a breakdown, calling is fastest.
          </p>
          <dl className="contact-list">
            <div>
              <dt>Phone</dt>
              <dd>
                <a className="phone" href={PHONE_HREF}>
                  {PHONE_DISPLAY}
                </a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </dd>
            </div>
            <div>
              <dt>Working hours</dt>
              <dd>{HOURS}</dd>
            </div>
            <div>
              <dt>Address</dt>
              <dd>
                <address>
                  52-5A-6, Near post office,
                  <br />
                  Opp. Rajarajeshwari Citadel Apartment,
                  <br />
                  Pattanagere main road, Rajarajeshwari Nagar,
                  <br />
                  Bangalore-560098. Karnataka.
                </address>
              </dd>
            </div>
          </dl>
        </div>

        <form id="enquiry-form" ref={formRef} className="enquiry" onSubmit={handleSubmit} aria-labelledby="form-title" aria-describedby="email-help">
          <div>
            <h3 id="form-title">Send an enquiry</h3>
            <p id="email-help" className="help">
              This prepares an email in your email app. You review it and press send there.
            </p>
          </div>
          <div>
            <label htmlFor="contact-name">Your name</label>
            <input required id="contact-name" name="name" autoComplete="name" value={form.name} onChange={set("name")} />
          </div>
          <div className="form-pair">
            <div>
              <label htmlFor="contact-email">Email</label>
              <input
                required
                type="email"
                id="contact-email"
                name="email"
                autoComplete="email"
                value={form.email}
                onChange={set("email")}
                placeholder="you@company.com"
              />
            </div>
            <div>
              <label htmlFor="contact-phone">Phone</label>
              <input
                required
                type="tel"
                inputMode="tel"
                id="contact-phone"
                name="phone"
                autoComplete="tel"
                value={form.phone}
                onChange={set("phone")}
                placeholder="+91"
              />
            </div>
          </div>
          <div>
            <label htmlFor="contact-company">
              Company <span className="optional">(optional)</span>
            </label>
            <input id="contact-company" name="company" autoComplete="organization" value={form.company} onChange={set("company")} />
          </div>
          <div>
            <label htmlFor="contact-category">What is it about?</label>
            <div className="select-wrap">
              <select id="contact-category" name="category" value={form.category} onChange={set("category")}>
                <option value="">Choose a topic</option>
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
              <ChevronDown aria-hidden="true" size={18} />
            </div>
          </div>
          <div>
            <label htmlFor="contact-message">Message</label>
            <textarea
              required
              rows={5}
              id="contact-message"
              name="message"
              autoComplete="off"
              value={form.message}
              onChange={set("message")}
              placeholder="Machine make and model, part number, or what’s going wrong"
            />
          </div>
          <div className="submit-row">
            <button type="submit" className="btn btn-primary">
              Continue in email
            </button>
          </div>
          {submitted && (
            <p role="status" className="feedback">
              We asked your device to open your email app with this enquiry. Nothing has been sent yet — press send in
              your email app. If it didn’t open, email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or call{" "}
              <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>. Your details are still in this form.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
