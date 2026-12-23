import { useRef, useState, type FormEvent, type HTMLAttributes } from "react";
import { ArrowRight } from "lucide-react";
import { useEnquiry, type EnquiryForm as Form } from "../enquiry";
import { Link } from "../router";
import { EMAIL, PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";

const topics = [
  "General Enquiry", "Product Enquiry", "Machine Sales", "Spare Parts", "Machine Service",
  "Annual Maintenance Contract (AMC)", "Machine Installation", "Technical Support", "Consumables",
  "Request a Quotation", "Other",
];
type Key = keyof Form;
type Errors = Partial<Record<Key, string>>;

function validate(form: Form) {
  const errors: Errors = {};
  const phone = form.phone.trim();
  const email = form.email.trim();
  if (!form.category) errors.category = "Choose a topic";
  if (!form.name.trim()) errors.name = "Enter your name";
  if (!phone && !email) errors.phone = "Enter a phone number or an email address";
  else if (phone && phone.replace(/\D/g, "").length < 7) errors.phone = "Check this phone number";
  if (email && !/^\S+@\S+\.\S+$/.test(email)) errors.email = "Check this email address";
  if (!form.message.trim()) errors.message = "Tell us what you need";
  return errors;
}

export default function EnquiryForm() {
  const { form, update } = useEnquiry();
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const focusField = (key: Key) => formRef.current?.querySelector<HTMLElement>(`[name="${key}"]`)?.focus();

  const change = (key: Key, value: string) => {
    update({ [key]: value });
    // The phone error can also be fixed by giving an email address.
    setErrors((current) => ({ ...current, [key]: undefined, ...(key === "email" ? { phone: undefined } : {}) }));
    setOpened(false);
  };
  const props = (key: Key) => ({
    id: `enquiry-${key}`,
    name: key,
    value: form[key],
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `enquiry-${key}-error` : undefined,
  });
  const error = (key: Key) =>
    errors[key] && <p className="field-error" id={`enquiry-${key}-error`}>{errors[key]}</p>;
  const input = (
    key: Key,
    label: string,
    type = "text",
    autoComplete = "off",
    inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"],
  ) => (
    <div>
      <label htmlFor={`enquiry-${key}`}>{label}</label>
      <input
        {...props(key)}
        type={type}
        autoComplete={autoComplete}
        inputMode={inputMode}
        maxLength={160}
        onChange={(event) => change(key, event.target.value)}
      />
      {error(key)}
    </div>
  );

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = validate(form);
    setErrors(found);
    const first = (["category", "name", "phone", "email", "message"] as Key[]).find((key) => found[key]);
    if (first) return focusField(first);
    const subject = [form.category, form.linkedProduct, form.name.trim()].filter(Boolean).join(" - ");
    const body = [
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      `Company: ${form.company}`,
      `Listing: ${form.linkedProduct}`,
      `Product or part: ${form.reference}`,
      "",
      form.message,
    ].join("\r\n");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <form className="enquiry" ref={formRef} onSubmit={submit} noValidate>
      {form.linkedProduct && (
        <div className="linked-product">
          <span>Enquiring about <strong>{form.linkedProduct}</strong></span>
          <button
            type="button"
            className="text-link"
            aria-label={`Remove ${form.linkedProduct} from this enquiry`}
            onClick={() => { update({ linkedProduct: "" }); focusField("category"); }}
          >
            Remove
          </button>
        </div>
      )}
      <div>
        <label htmlFor="enquiry-category">Topic</label>
        <select {...props("category")} onChange={(event) => change("category", event.target.value)}>
          <option value="">Choose a topic</option>
          {topics.map((topic) => <option key={topic}>{topic}</option>)}
        </select>
        {error("category")}
      </div>
      {input("reference", "Product or part number (optional)")}
      {input("name", "Your name", "text", "name")}
      {input("company", "Company (optional)", "text", "organization")}
      <fieldset>
        <legend>How should we reach you? Give at least one.</legend>
        {input("phone", "Phone", "tel", "tel", "tel")}
        {input("email", "Email", "email", "email", "email")}
      </fieldset>
      <div className="wide">
        <label htmlFor="enquiry-message">Message</label>
        <textarea {...props("message")} rows={5} maxLength={1200} onChange={(event) => change("message", event.target.value)} />
        {error("message")}
      </div>
      <div className="wide submit-row">
        <button type="submit" className="button">Prepare email <ArrowRight size={18} aria-hidden="true" /></button>
        <p>
          This opens a draft in your email app. Nothing is sent until you press send there. Read
          our <Link href="/privacy">privacy notice</Link>.
        </p>
      </div>
      <div className="wide" role="status">
        {opened && (
          <p className="notice">
            Your email app should now show a draft. It has not been sent yet. If nothing opened, email{" "}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or call <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>. What you typed is still here.
          </p>
        )}
      </div>
    </form>
  );
}
