import { useRef, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { Product } from "../data/products";
import Photo from "./Photo";

interface Props {
  product: Product;
  index: number;
  onChange: (index: number) => void;
}

export default function Gallery({ product, index, onChange }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<number | null>(null);
  const total = product.images.length;
  const id = product.images[index];
  const alt = total > 1 ? `${product.title}, photo ${index + 1} of ${total}` : product.title;
  const move = (step: number) => total > 1 && onChange((index + step + total) % total);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  };
  const swipe = {
    onPointerDown: (event: { clientX: number }) => { swipeStart.current = event.clientX; },
    onPointerCancel: () => { swipeStart.current = null; },
    onPointerUp: (event: { clientX: number }) => {
      const distance = swipeStart.current === null ? 0 : event.clientX - swipeStart.current;
      swipeStart.current = null;
      if (Math.abs(distance) > 40) move(distance < 0 ? 1 : -1);
    },
  };
  const controls = total > 1 && (
    <div className="gallery-controls">
      <button type="button" className="icon-button" aria-label="Previous photo" onClick={() => move(-1)}>
        <ChevronLeft aria-hidden="true" />
      </button>
      <span aria-live="polite">Photo {index + 1} of {total}</span>
      <button type="button" className="icon-button" aria-label="Next photo" onClick={() => move(1)}>
        <ChevronRight aria-hidden="true" />
      </button>
    </div>
  );

  return (
    <div className="gallery" onKeyDown={onKeyDown}>
      <div className="swipe" {...swipe}><Photo id={id} alt={alt} sizes="(min-width: 1024px) 720px, 100vw" eager /></div>
      <div className="gallery-bar">
        {controls}
        <button type="button" className="text-link" onClick={() => dialog.current?.showModal()}>
          <Maximize2 size={18} aria-hidden="true" /> View full screen
        </button>
      </div>
      {total > 1 && (
        <div className="thumbnails" role="group" aria-label="Choose a photo">
          {product.images.map((image, position) => (
            <button
              key={image}
              type="button"
              aria-label={`Photo ${position + 1}`}
              aria-pressed={position === index}
              onClick={() => onChange(position)}
            >
              <Photo id={image} alt="" sizes="100px" />
            </button>
          ))}
        </div>
      )}
      <dialog ref={dialog} className="viewer" aria-label={`${product.title} photos`}>
        <button type="button" className="icon-button viewer-close" aria-label="Close" onClick={() => dialog.current?.close()}>
          <X aria-hidden="true" />
        </button>
        <div className="swipe" {...swipe}><Photo id={id} alt={alt} sizes="100vw" /></div>
        {controls}
      </dialog>
    </div>
  );
}
