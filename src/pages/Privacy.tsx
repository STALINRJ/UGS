import { usePageMeta } from "../hooks/usePageMeta";
import { EMAIL } from "../utils/contact";
/* OWNER APPROVAL NEEDED. Update this page if a form service or analytics is added. */
export default function Privacy() {
  usePageMeta("Privacy", "How Universal Graphic Services handles details sent through a website enquiry.");
  return (
    <section className="page-top band">
      <div className="wrap prose">
        <h1 tabIndex={-1}>Privacy</h1>
        <p>
          The enquiry form asks for your name, email, phone number, company, product and message. It uses them to
          prepare an email on your device. This website does not store or send the form.
        </p>
        <p>
          If you press send in your email app, Universal Graphic Services receives your message and uses it to respond
          to your enquiry. Your email provider and ours process that message.
        </p>
        <p>To ask about or delete details you have sent us, email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
      </div>
    </section>
  );
}
