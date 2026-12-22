import type { CSSProperties } from "react";
import { productPath, slugify } from "../data/catalogue";
import type { Product } from "../data/products";
import { Link } from "../router";
import ProductImage from "./ProductImage";

export const transitionName = (product: Product) =>
  ({ viewTransitionName: `p-${slugify(product.title)}` }) as CSSProperties;

export default function ProductTile({ product, showpiece = false }: { product: Product; showpiece?: boolean }) {
  return (
    <Link className={showpiece ? "tile showpiece" : "tile"} href={productPath(product)}>
      <span className="tile-image" style={transitionName(product)}><ProductImage product={product} /></span>
      <span className="tile-text">
        <strong>{product.title}</strong>
        {product.condition && <span>{product.condition}</span>}
      </span>
    </Link>
  );
}
