import Gallery from "../components/Gallery";
import ProductTile from "../components/ProductTile";
import { categoryPath, enquiryCategory } from "../data/catalogue";
import { categoryLabels, products, type Product } from "../data/products";
import { useEnquiry } from "../enquiry";
import { usePageMeta } from "../hooks/usePageMeta";
import { Link } from "../router";
import { PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";
export default function ProductPage({ product }: { product: Product }) {
  const { start } = useEnquiry();
  const related = products.filter((item) => item.cat === product.cat && item !== product).slice(0, 3);
  usePageMeta(product.title, `${product.title}. ${product.description}`);
  return (
    <>
      <nav className="wrap breadcrumbs" aria-label="Breadcrumb">
        <ol>
          <li><Link href="/">Home</Link></li>
          <li><Link href="/products">Products</Link></li>
          <li><Link href={categoryPath(product.cat)}>{categoryLabels[product.cat]}</Link></li>
          <li aria-current="page">{product.title}</li>
        </ol>
      </nav>
      <Gallery product={product} />
      <section className="wrap product-detail">
        <div>
          <h1 tabIndex={-1}>{product.title}</h1>
          {product.condition && <p className="condition">{product.condition}</p>}
        </div>
        <div>
          <p className="lead">{product.description}</p>
          {product.specs.length > 0 && (
            <dl className="specs">
              {product.specs.map((spec) => <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}
            </dl>
          )}
          {product.features.length > 0 && (
            <><h2>Features</h2><ul>{product.features.map((item) => <li key={item}>{item}</li>)}</ul></>
          )}
          {product.applications.length > 0 && (
            <><h2>Applications</h2><ul>{product.applications.map((item) => <li key={item}>{item}</li>)}</ul></>
          )}
          <button type="button" className="button" onClick={() => start(enquiryCategory(product), product.title)}>
            Enquire about this {product.cat === "CTP" ? "machine" : "product"}
          </button>
          <p className="or-call">Or call <a href={PHONE_HREF}>{PHONE_DISPLAY}</a></p>
        </div>
      </section>
      {related.length > 0 && (
        <section className="band white">
          <div className="wrap">
            <h2 className="floor-title">Related</h2>
            <div className="contact-sheet">{related.map((item) => <ProductTile key={item.title} product={item} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
