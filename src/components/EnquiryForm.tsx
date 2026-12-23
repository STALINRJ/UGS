import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import { sendEnquiry } from "../utils/sendEnquiry";
import { useEnquiry, type EnquiryForm as Form } from "../enquiry";
import { Link } from "../router";
import { EMAIL, PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";

const topics = [
  "General Enquiry", "Product Enquiry", "Machine Sales", "Spare Parts", "Machine Service",
  "Annual Maintenance Contract (AMC)", "Machine Installation", "Technical Support", "Consumables",
  "Other",
];
type Key = keyof Form;
type Errors = Partial<Record<Key, string>>;

function validate(form: Form) {
  const errors: Errors = {};
  const contact = form.contact.trim();
  if (!form.category) errors.category = "Choose a category";
  if (!form.name.trim()) errors.name = "Enter your name";
  if (!contact) errors.contact = "Enter a phone number or an email address";
  else if (contact.includes("@") ? !/^\S+@\S+\.\S+$/.test(contact) : contact.replace(/\D/g, "").length < 7) {
    errors.contact = "Check this phone number or email address";
  }
  if (!form.message.trim()) errors.message = "Tell us what you need";
  return errors;
}

/** The way out if sending fails: the same enquiry as a draft in the visitor's own email app. */
function mailDraft(form: Form) {
  const subject = [form.category, form.linkedProduct, form.name.trim()].filter(Boolean).join(" - ");
  const body = [
    `Name: ${form.name}`, `Phone or email: ${form.contact}`, `Company: ${form.company}`,
    `Listing: ${form.linkedProduct}`, `Machine or part: ${form.reference}`, "", form.message,
  ].join("\r\n");
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function EnquiryForm() {
  const { form, reset, update } = useEnquiry();
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [photo, setPhoto] = useState<File | null>(null);
  const trap = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const focusField = (key: Key) => formRef.current?.querySelector<HTMLElement>(`[name="${key}"]`)?.focus();

  const change = (key: Key, value: string) => {
    update({ [key]: value });
    setErrors((current) => ({ ...current, [key]: undefined }));
    if (status === "failed") setStatus("idle");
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

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (status === "sending") return;
    const found = validate(form);
    setErrors(found);
    const first = (["name", "contact", "category", "message"] as Key[]).find((key) => found[key]);
    if (first) return focusField(first);
    setStatus("sending");
    try {
      await sendEnquiry(form, photo, trap.current?.value ?? "");
      reset();
      setPhoto(null);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div className="sent" ref={(element) => element?.focus()} tabIndex={-1} role="status">
        <Check size={28} aria-hidden="true" />
        <h3>Enquiry received</h3>
        <p>Thank you. We’ll contact you on the phone number or email you gave. If it’s urgent, call <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>.</p>
        <button type="button" className="link" onClick={() => setStatus("idle")}>Send another enquiry</button>
      </div>
    );
  }

  return (
    <form className="enquiry" ref={formRef} onSubmit={submit} noValidate>
      {form.linkedProduct && (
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
      {input("company", "Company / Press", "Printing press or organisation", "organization")}
      {input("contact", "Phone or Email", "+91 … or email address")}
        <div>
          <label htmlFor="enquiry-category">Category</label>
          <select {...props("category")} onChange={(event) => change("category", event.target.value)}>
            <option value="">Choose a category</option>
            {topics.map((topic) => <option key={topic}>{topic}</option>)}
          </select>
          {error("category")}
        </div>
      <div className="wide">{input("reference", "Machine or part (optional)", "Name, model or number printed on the part")}</div>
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
      <div className="wide">
        <label htmlFor="enquiry-photo">Photo of the part or machine (optional)</label>
        <input id="enquiry-photo" name="photo" type="file" accept="image/*" onChange={(event) => setPhoto(event.target.files?.[0] ?? null)} />
      </div>
      {/* People never see this field. Spam programs fill it in, and Netlify then drops the message. */}
      <p hidden><input ref={trap} name="bot-field" tabIndex={-1} autoComplete="off" aria-label="Leave this empty" /></p>
      <div className="wide submit-row">
        <p>We use this only to reply to you. <Link href="/privacy">Privacy notice</Link></p>
        <button type="submit" className="button" aria-disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : <>Send enquiry <ArrowRight size={18} aria-hidden="true" /></>}
        </button>
      </div>
      <div className="wide" role="status">
        {status === "failed" && (
          <p className="notice">
            Your enquiry was not sent. What you typed is still here, so please try again. You can also call{" "}
            <a href={PHONE_HREF}>{PHONE_DISPLAY}</a> or <a href={mailDraft(form)}>send it from your own email</a>.
          </p>
        )}
      </div>
    </form>
  );
}
