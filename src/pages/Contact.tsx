import { useRef, useState, type FormEvent } from "react";
import FitText from "../components/FitText";
import { useEnquiry, type EnquiryForm } from "../enquiry";
import { usePageMeta } from "../hooks/usePageMeta";
import { Link } from "../router";
import { ADDRESS, EMAIL, HOURS, PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";
const categories = [
  "General Enquiry", "Product Enquiry", "Machine Sales", "Spare Parts", "Machine Service",
  "Annual Maintenance Contract (AMC)", "Machine Installation", "Technical Support", "Consumables",
  "Request a Quotation", "Other",
];
type Key = keyof EnquiryForm;
type Errors = Partial<Record<Key, string>>;
const fields: { key: Key; label: string; type?: string; autoComplete?: string; optional?: boolean }[] = [
  { key: "reference", label: "Model or part number", optional: true },
  { key: "name", label: "Your name", autoComplete: "name" },
  { key: "email", label: "Email", type: "email", autoComplete: "email" },
  { key: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { key: "company", label: "Company", autoComplete: "organization", optional: true },
];
function validate(form: EnquiryForm) {
  const errors: Errors = {};
  if (!form.category) errors.category = "Choose a topic";
  if (!form.name.trim()) errors.name = "Enter your name";
  if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errors.email = "Enter a valid email address";
  if (form.phone.replace(/\D/g, "").length < 7) errors.phone = "Enter a valid phone number";
  if (!form.message.trim()) errors.message = "Tell us what you need";
  return errors;
}
export default function Contact() {
  const { form, update } = useEnquiry();
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  usePageMeta("Contact", "Ask UGS about a machine, spare part, consumable or service visit. Call or prepare an email.");
  const focusField = (key: Key) => formRef.current?.querySelector<HTMLElement>(`[name="${key}"]`)?.focus();
  const change = (key: Key, value: string) => {
    update({ [key]: value });
    setErrors((current) => ({ ...current, [key]: undefined }));
    setOpened(false);
  };
  const fieldProps = (key: Key) => ({
    id: `contact-${key}`,
    name: key,
    value: form[key],
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `contact-${key}-error` : undefined,
  });
  const errorText = (key: Key) =>
    errors[key] && <p className="field-error" id={`contact-${key}-error`}>{errors[key]}</p>;
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = validate(form);
    setErrors(found);
    const order: Key[] = ["category", "name", "email", "phone", "message"];
    const firstError = order.find((key) => found[key]);
    if (firstError) {
      focusField(firstError);
      return;
    }
    const subject = [form.category, form.linkedProduct, form.name.trim()].filter(Boolean).join(" - ");
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Company: ${form.company}`,
      `Product: ${form.linkedProduct}`,
      `Model or part number: ${form.reference}`,
      "",
      form.message,
    ].join("\r\n");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };
  return (
    <section className="page-top band white">
      <div className="wrap">
        <FitText as="h1" lines={["Talk to", "our team"]} />
        <div className="offset contact-layout">
          <div>
            <p className="lead">
              Ask about a machine, check whether a part fits, or book an engineer. For a breakdown, calling is fastest.
            </p>
            <a className="phone" href={PHONE_HREF}>{PHONE_DISPLAY}</a>
            <p>{HOURS}</p>
            <p className="contact-email"><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
            <address>{ADDRESS.map((line) => <span key={line}>{line}</span>)}</address>
          </div>
          <form className="enquiry" ref={formRef} onSubmit={submit} noValidate>
            <h2>Send an enquiry</h2>
            <p>This prepares an email in your email app. You review it and press send there.</p>
            {form.linkedProduct && (
              <div className="linked-product">
                <strong>{form.linkedProduct}</strong>
                <button
                  type="button"
                  className="text-link"
                  aria-label={`Remove ${form.linkedProduct} from this enquiry`}
                  onClick={() => {
                    update({ linkedProduct: "" });
                    focusField("category");
                  }}
                >
                  Remove
                </button>
              </div>
            )}
            <div>
              <label htmlFor="contact-category">What is it about?</label>
              <select {...fieldProps("category")} onChange={(event) => change("category", event.target.value)}>
                <option value="">Choose a topic</option>
                {categories.map((category) => <option key={category}>{category}</option>)}
              </select>
              {errorText("category")}
            </div>
            {fields.map((field) => (
              <div key={field.key}>
                <label htmlFor={`contact-${field.key}`}>{field.label}{field.optional && " (optional)"}</label>
                <input
                  {...fieldProps(field.key)}
                  type={field.type ?? "text"}
                  autoComplete={field.autoComplete ?? "off"}
                  required={!field.optional}
                  maxLength={160}
                  onChange={(event) => change(field.key, event.target.value)}
                />
                {errorText(field.key)}
              </div>
            ))}
            <div>
              <label htmlFor="contact-message">Message</label>
              <textarea
                {...fieldProps("message")}
                rows={5}
                required
                maxLength={1200}
                onChange={(event) => change("message", event.target.value)}
              />
              {errorText("message")}
            </div>
            <button type="submit" className="button">Continue in email</button>
            <p>See how we handle enquiry details in our <Link href="/privacy">privacy notice</Link>.</p>
            <div role="status">
              {opened && (
                <p className="notice">
                  We asked your device to open your email app with this enquiry. Nothing has been sent yet. Press send
                  in your email app. If it didn’t open, email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or call{" "}
                  <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>. Your details are still in this form.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
