import FitText from "../components/FitText";
import { usePageMeta } from "../hooks/usePageMeta";
import { Link } from "../router";
export default function NotFound() {
  usePageMeta("Page not found", "This page could not be found.", false);
  return (
    <section className="page-top band silver">
      <div className="wrap">
        <FitText as="h1" lines={["We can’t find", "that page."]} />
        <p className="lead">The link may be old, or the product may have moved.</p>
        <div className="recovery">
          <Link className="button" href="/products">Browse products</Link>
          <Link className="text-link" href="/">Home</Link>
          <Link className="text-link" href="/contact">Contact UGS</Link>
        </div>
      </div>
    </section>
  );
}
