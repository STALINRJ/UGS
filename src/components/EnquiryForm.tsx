import { useRef, useState, type FormEvent } from "react";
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

function validate(form: Form, needsTopic: boolean) {
  const errors: Errors = {};
  const contact = form.contact.trim();
  if (needsTopic && !form.category) errors.category = "Choose a category";
  if (!form.name.trim()) errors.name = "Enter your name";
  if (!contact) errors.contact = "Enter a phone number or an email address";
  else if (contact.includes("@") ? !/^\S+@\S+\.\S+$/.test(contact) : contact.replace(/\D/g, "").length < 7) {
    errors.contact = "Check this phone number or email address";
  }
  if (!form.message.trim()) errors.message = "Tell us what you need";
  return errors;
}

/** `short` leaves out the part number field, as on the Stitch homepage.
    Pass `product` on a product page. The form then leaves out the fields it already knows. */
export default function EnquiryForm({ product, short = false }: { product?: string; short?: boolean }) {
  const { form, update } = useEnquiry();
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const focusField = (key: Key) => formRef.current?.querySelector<HTMLElement>(`[name="${key}"]`)?.focus();
  const linked = product ?? form.linkedProduct;

  const change = (key: Key, value: string) => {
    update({ [key]: value });
    setErrors((current) => ({ ...current, [key]: undefined }));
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
  const input = (key: Key, label: string, placeholder: string, autoComplete = "off") => (
    <div>
      <label htmlFor={`enquiry-${key}`}>{label}</label>
      <input
        {...props(key)}
        type="text"
        placeholder={placeholder}
        autoComplete={autoComplete}
        maxLength={160}
        onChange={(event) => change(key, event.target.value)}
      />
      {error(key)}
    </div>
  );

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = validate(form, !product);
    setErrors(found);
    const first = (["name", "contact", "category", "message"] as Key[]).find((key) => found[key]);
    if (first) return focusField(first);
    const topic = product ? "Request a Quotation" : form.category;
    const subject = [topic, linked, form.name.trim()].filter(Boolean).join(" - ");
    const body = [
      `Name: ${form.name}`,
      `Phone or email: ${form.contact}`,
      `Company: ${form.company}`,
      `Listing: ${linked}`,
      `Product or part: ${form.reference}`,
      "",
      form.message,
    ].join("\r\n");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <form className="box enquiry" ref={formRef} onSubmit={submit} noValidate>
      {!product && form.linkedProduct && (
        <div className="linked-product wide">
          <span>Enquiring about <strong>{form.linkedProduct}</strong></span>
          <button
            type="button"
            className="link"
            aria-label={`Remove ${form.linkedProduct} from this enquiry`}
            onClick={() => { update({ linkedProduct: "" }); focusField("name"); }}
          >
            Remove
          </button>
        </div>
      )}
      {input("name", "Your name", "Full name", "name")}
      {!product && input("company", "Company / Press", "Printing press or organisation", "organization")}
      {input("contact", "Phone or Email", "+91 … or email address")}
      {!product && (
        <div>
          <label htmlFor="enquiry-category">Category</label>
          <select {...props("category")} onChange={(event) => change("category", event.target.value)}>
            <option value="">Choose a category</option>
            {topics.map((topic) => <option key={topic}>{topic}</option>)}
          </select>
          {error("category")}
        </div>
      )}
      {!product && (!short || form.reference) && <div className="wide">{input("reference", "Product or part number (optional)", "Name, model or number printed on the part")}</div>}
      <div className="wide">
        <label htmlFor="enquiry-message">Message</label>
        <textarea
          {...props("message")}
          rows={4}
          maxLength={1200}
          placeholder="Tell us what you need: availability check, spare compatibility, or service visit."
          onChange={(event) => change("message", event.target.value)}
        />
        {error("message")}
      </div>
      <div className="wide submit-row">
        <p>Opens an email draft. You press send. <Link href="/privacy">Privacy notice</Link></p>
        <button type="submit" className="button">Draft email <ArrowRight size={18} aria-hidden="true" /></button>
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
