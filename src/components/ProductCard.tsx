import { ArrowRight, ArrowUpRight } from "lucide-react";
import { enquiryTopic, productPath } from "../data/catalogue";
import { categoryLabels, type Product } from "../data/products";
import { useEnquiry } from "../enquiry";
import { Link } from "../router";
import Photo from "./Photo";

const sizes = "(min-width: 1024px) 400px, 50vw";

/** The simple card, used on Home and under "Other products". */
export function ProductCard({ product, name = product.title }: { product: Product; name?: string }) {
  return (
    <Link className="card simple-card" href={productPath(product)}>
      <Photo id={product.images[0]} alt="" sizes={sizes} />
      <span className="card-text">
        <span className={product.condition === "Brand New" ? "mono red" : "mono"}>
          {product.condition ? `${product.condition} · ${product.cat === "CTP" ? "CTP" : categoryLabels[product.cat]}` : categoryLabels[product.cat]}
        </span>
        <strong>{name}</strong>
        <ArrowUpRight size={20} aria-hidden="true" />
      </span>
    </Link>
  );
}

/** The catalogue card, with its own Enquire button. The rest of the card opens the product. */
export function CatalogueCard({ product }: { product: Product }) {
  const { start } = useEnquiry();
  return (
    <article className="card catalogue-card">
      <Photo id={product.images[0]} alt="" sizes={sizes} />
      <div className="card-text">
        <span className="mono">{categoryLabels[product.cat]}</span>
        {product.condition && <span className={product.condition === "Brand New" ? "condition red" : "condition"}>{product.condition}</span>}
        <h2><Link href={productPath(product)}>{product.title}</Link></h2>
        <p>Ask UGS to confirm availability, specifications and compatibility.</p>
      </div>
      <div className="card-foot">
        <span className="link" aria-hidden="true">View details <ArrowRight size={16} /></span>
        <button type="button" className="button small-button" aria-label={`Enquire about ${product.title}`} onClick={() => start(enquiryTopic(product), product.title)}>
          Enquire
        </button>
      </div>
    </article>
  );
}
