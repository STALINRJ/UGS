import { ChevronRight } from "lucide-react";
import { productPath } from "../data/catalogue";
import { categoryLabels, type Product } from "../data/products";
import { Link } from "../router";
import Photo from "./Photo";

/** Marks the tapped photo, so it grows into the photo on the product page. */
const markPhoto = (event: { currentTarget: HTMLElement }) =>
  event.currentTarget.closest(".card")?.querySelector<HTMLElement>(".stage")?.style.setProperty("view-transition-name", "product-photo");

/** A machine, shown large. */
export function MachineCard({ product, name = product.title }: { product: Product; name?: string }) {
  return (
    <article className="card machine-card">
      <Photo id={product.images[0]} alt="" sizes="(min-width: 1024px) 400px, 70vw" />
      <div className="card-text">
        <h3><Link href={productPath(product)} onClick={markPhoto}>{name}</Link></h3>
        <p>{product.condition ? <span className={product.condition === "Brand New" ? "condition new" : "condition"}>{product.condition}</span> : categoryLabels[product.cat]}</p>
      </div>
    </article>
  );
}

/** A part, shown as a compact row. Many part photos are small, so they stay sharp here. */
export function PartRow({ product }: { product: Product }) {
  return (
    <article className="card part-row">
      <Photo id={product.images[0]} alt="" sizes="96px" />
      <div className="card-text">
        <h3><Link href={productPath(product)} onClick={markPhoto}>{product.title}</Link></h3>
        {product.unidentified && <p>{product.images.length} parts, by photo</p>}
      </div>
      <ChevronRight size={18} aria-hidden="true" />
    </article>
  );
}
