import { useState } from "react";
import type { Product } from "../data/products";
import { fallbackFigure } from "../halftone/figures";
import Halftone from "./Halftone";

interface Props {
  product: Product;
  src?: string;
  alt?: string;
  eager?: boolean;
}

/** Uses the catalogue photo. A halftone drawing takes its place if the photo cannot load. */
export default function ProductImage({ product, src = product.img, alt = "", eager = false }: Props) {
  const [failedSrc, setFailedSrc] = useState("");
  return (
    <span className="photo">
      {failedSrc === src ? (
        <>
          <Halftone figure={fallbackFigure(product)} />
          {alt && <span className="sr-only">Photo unavailable: {alt}</span>}
        </>
      ) : (
        <img
          key={src}
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailedSrc(src)}
        />
      )}
    </span>
  );
}
