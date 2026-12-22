import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import type { Product } from "../data/products";
import { swipeHandlers } from "../utils/motion";
import ProductImage from "./ProductImage";
import { transitionName } from "./ProductTile";

export default function Gallery({ product }: { product: Product }) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const total = product.gallery.length;
  const src = product.gallery[index] ?? product.img;
  const alt = total > 1 ? `${product.title}, photo ${index + 1} of ${total}` : product.title;

  const swipe = useMemo(
    () => swipeHandlers((direction) => setIndex((value) => (value + direction + total) % total)),
    [total],
  );
  const move = (step: number) => setIndex((value) => (value + step + total) % total);
  const onKeyDown = (event: KeyboardEvent) => {
    if (total < 2) return;
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  };

  const controls = total > 1 && (
    <div className="gallery-controls">
      <button type="button" className="icon-button" aria-label="Previous photo" onClick={() => move(-1)}>
        <ArrowLeft aria-hidden="true" />
      </button>
      <span aria-live="polite">{index + 1} of {total}</span>
      <button type="button" className="icon-button" aria-label="Next photo" onClick={() => move(1)}>
        <ArrowRight aria-hidden="true" />
      </button>
    </div>
  );

  return (
    <div className="gallery" onKeyDown={onKeyDown}>
      <div className="gallery-stage" style={transitionName(product)} {...swipe}>
        <ProductImage product={product} src={src} alt={alt} eager />
      </div>
      <div className="wrap gallery-bar">
        {controls}
        {total > 1 && (
          <div className="thumbnails" role="group" aria-label="Choose a photo">
            {product.gallery.map((item, position) => (
              <button
                key={item}
                type="button"
                aria-label={`Photo ${position + 1}`}
                aria-pressed={position === index}
                onClick={() => setIndex(position)}
              >
                <img src={item} alt="" loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        )}
        <button type="button" className="text-link full-link" onClick={() => dialog.current?.showModal()}>
          <Maximize2 size={18} aria-hidden="true" /> View full screen
        </button>
      </div>
      <dialog ref={dialog} className="viewer" aria-label={`${product.title} photos`}>
        <button type="button" className="icon-button viewer-close" aria-label="Close" onClick={() => dialog.current?.close()}>
          <X aria-hidden="true" />
        </button>
        <div className="viewer-stage" {...swipe}><ProductImage product={product} src={src} alt={alt} /></div>
        {controls}
      </dialog>
    </div>
  );
}
