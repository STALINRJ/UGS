import { usePageMeta } from "../hooks/usePageMeta";
import { EMAIL } from "../utils/contact";
/* Update this page if the form service changes or analytics is added. */
export default function Privacy() {
  usePageMeta("Privacy", "How Universal Graphic Services handles details sent through a website enquiry.");
  return (
    <div className="wrap section plain prose">
        <h1 tabIndex={-1}>Privacy</h1>
        <p>
          The enquiry form asks for your name, phone number or email address, company, what you need, and a photo if you
          choose to add one. We use these only to reply to you and help with your enquiry.
        </p>
        <p>
          The form is handled by Netlify, the company that hosts this website. Netlify stores your enquiry, checks it for
          spam and emails it to us. If you call or email us directly, your phone or email provider handles that message.
        </p>
        <p>This website has no advertising or visitor tracking.</p>
        <p>To ask to see or delete details you have sent us, email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
      </div>
  );
}
