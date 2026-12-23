import ContactDetails from "../components/ContactDetails";
import EnquiryForm from "../components/EnquiryForm";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Contact() {
  usePageMeta("Contact", "Ask UGS about a machine, spare part, consumable or service visit. Call or prepare an email.");
  return (
    <div className="wrap page split contact-split">
      <div>
        <h1 tabIndex={-1}>Talk to our team</h1>
        <p className="lead">
          Ask about a machine, check whether a part fits, or book an engineer. For a breakdown, calling is fastest.
        </p>
        <ContactDetails />
      </div>
      <EnquiryForm />
    </div>
  );
}
