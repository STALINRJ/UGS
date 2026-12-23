import hero from "../assets/hero.webp";
import ContactDetails from "../components/ContactDetails";
import EnquiryForm from "../components/EnquiryForm";
import PageHead from "../components/PageHead";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Contact() {
  usePageMeta("Contact", "Ask UGS about a machine, spare part, consumable or service visit. Call or prepare an email.");
  return (
    <>
      <PageHead title={<>Talk to our <em>team</em></>} lead="Ask about a machine, check whether a part fits, or book an engineer." image={hero} />
      <section className="dark contact section">
        <div className="wrap contact-split">
          <div>
            <h2>For a breakdown, <em>call.</em></h2>
            <ContactDetails />
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
