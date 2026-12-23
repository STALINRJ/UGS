import ContactDetails from "../components/ContactDetails";
import EnquiryForm from "../components/EnquiryForm";
import PageHead from "../components/PageHead";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Contact() {
  usePageMeta("Contact", "Ask UGS about a machine, spare part, consumable or service visit. Call or prepare an email.");
  return (
    <>
      <PageHead label="Get in touch" title="Let’s work together." lead="Ask about a machine, check whether a part fits, or book an engineer. For a breakdown, calling is fastest." />
      <section className="section"><div className="wrap contact-split"><ContactDetails /><EnquiryForm /></div></section>
    </>
  );
}
