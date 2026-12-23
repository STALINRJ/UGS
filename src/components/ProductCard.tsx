import { ArrowRight } from "lucide-react";
import { productPath } from "../data/catalogue";
import { categoryLabels, type Product } from "../data/products";
import { Link } from "../router";
import Photo from "./Photo";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link className="card" href={productPath(product)}>
      <Photo id={product.images[0]} alt="" sizes="(min-width: 1024px) 320px, 50vw" />
      {product.condition && (
        <span className={product.condition === "Brand New" ? "tag new" : "tag"}>{product.condition}</span>
      )}
      <span className="card-text">
        <span className="card-meta">{categoryLabels[product.cat]}</span>
        <strong>{product.title}</strong>
        <ArrowRight size={18} aria-hidden="true" />
      </span>
    </Link>
  );
}
