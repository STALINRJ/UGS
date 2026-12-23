import { usePageMeta } from "../hooks/usePageMeta";
import { Link } from "../router";
export default function NotFound() {
  usePageMeta("Page not found", "This page could not be found.", false);
  return (
    <div className="wrap section plain">
        <h1 tabIndex={-1}>We can’t find that page</h1>
        <p className="lead">The link may be old, or the product may have moved.</p>
        <div className="actions">
          <Link className="button" href="/products">See machines and parts</Link>
          <Link className="link" href="/">Home</Link>
          <Link className="link" href="/contact">Contact UGS</Link>
        </div>
    </div>
  );
}
