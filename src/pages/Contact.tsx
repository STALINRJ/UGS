import ContactDetails from "../components/ContactDetails";
import EnquiryForm from "../components/EnquiryForm";
import PageHead from "../components/PageHead";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Contact() {
  usePageMeta("Contact", "Call, write to or visit Universal Graphic Services in Bengaluru about a machine, spare part or service visit.");
  return (
    <>
      <PageHead label="Get in touch" title="Let’s work together." lead="For a breakdown, calling is fastest. For anything else, call or write, whichever suits you." />
      <section className="section contact-page">
        <div className="wrap contact-split">
          <ContactDetails />
          <div>
            <h2 className="h-md">Prefer to write?</h2>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
