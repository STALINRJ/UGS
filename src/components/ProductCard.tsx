import { productPath } from "../data/catalogue";
import { categoryLabels, type Product } from "../data/products";
import { Link } from "../router";
import Photo from "./Photo";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link className="card" href={productPath(product)}>
      <Photo id={product.images[0]} alt="" sizes="(min-width: 1024px) 300px, 50vw" />
      <strong>{product.title}</strong>
      <span className="card-meta">
        {categoryLabels[product.cat]}
        {product.condition && `, ${product.condition.toLowerCase()}`}
      </span>
    </Link>
  );
}
