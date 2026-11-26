import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { sentence } from "../utils/labels";
import { products } from "../data/products";
import { PHONE_DISPLAY, PHONE_HREF, startEnquiry } from "../utils/contact";

interface Props {
  productTitle: string | null;
  onClose: () => void;
}

export default function ProductDetail({ productTitle, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const restoreFocus = useRef(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const product = products.find((p) => p.title === productTitle);

  useEffect(() => {
    const el = dialog.current;
    if (!el || !productTitle) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    restoreFocus.current = true;
    setActiveIndex(0);
    el.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      el.close();
      document.body.style.overflow = overflow;
      if (restoreFocus.current) previousFocus?.focus({ preventScroll: true });
    };
  }, [productTitle]);

  if (!product) return null;
  const move = (delta: number) =>
    setActiveIndex((i) => (i + delta + product.gallery.length) % product.gallery.length);

  const enquire = () => {
    restoreFocus.current = false; // focus moves to the form instead
    onClose();
    startEnquiry({ category: "Product Enquiry", product: product.title });
  };

  return (
    <dialog
      ref={dialog}
      className="product-dialog"
      aria-labelledby="product-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="dialog-frame">
        <div className="dialog-bar">
          <span>{sentence(product.cat)}</span>
          <button autoFocus type="button" className="icon-btn" aria-label="Close details" onClick={onClose}>
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        <div className="dialog-body">
          <h2 id="product-title">{product.title}</h2>
          {product.condition && (
            <p className="p-facts">
              <span className="tag tag-condition">{product.condition}</span>
            </p>
          )}
          <p className="description">{product.description}</p>

          <div className="detail-grid">
            <div>
              <h3>Specifications</h3>
              <dl className="specs">
                {product.specs.map((s) => (
                  <div key={s.label}>
                    <dt>{s.label}</dt>
                    <dd>{s.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="spec-note">Typical figures for this listing. We confirm the exact specification for your enquiry.</p>
            </div>
            <div>
              <h3>Key features</h3>
              <ul>
                {product.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <h3>Used for</h3>
              <ul>
                {product.applications.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          </div>

          <details className="gallery">
            <summary>
              Reference photos <span>({product.gallery.length})</span>
            </summary>
            <p className="gallery-note">
              These photos show the general type of product. They are not photos of the item we supply.
            </p>
            <Gallery
              key={product.title}
              sources={product.gallery}
              index={activeIndex}
              onMove={move}
              select={setActiveIndex}
              title={product.title}
            />
          </details>
        </div>
        <div className="dialog-actions">
          <button type="button" className="btn btn-primary" onClick={enquire}>
            Enquire about this {product.cat === "MACHINES" ? "machine" : "product"}
          </button>
          <p className="call">
            or call <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
          </p>
        </div>
      </div>
    </dialog>
  );
}

function Gallery({
  sources,
  index,
  onMove,
  select,
  title,
}: {
  sources: string[];
  index: number;
  onMove: (delta: number) => void;
  select: (n: number) => void;
  title: string;
}) {
  const [states, setStates] = useState<Record<string, "ready" | "error">>({});
  const url = sources[index];
  const state = states[url];
  return (
    <div>
      <div className="gallery-stage" aria-busy={!state}>
        {state !== "error" && (
          <img
            key={url}
            className={state === "ready" ? "loaded" : ""}
            loading="lazy"
            src={url}
            alt={`Reference photo ${index + 1} for ${title}`}
            onLoad={() => setStates((v) => ({ ...v, [url]: "ready" }))}
            onError={() => setStates((v) => ({ ...v, [url]: "error" }))}
          />
        )}
        {state !== "ready" && (
          <span role="status">{state === "error" ? "This photo couldn’t be loaded." : "Loading photo…"}</span>
        )}
      </div>
      <div className="gallery-controls">
        <button type="button" className="icon-btn" disabled={sources.length < 2} aria-label="Previous photo" onClick={() => onMove(-1)}>
          <ChevronLeft aria-hidden="true" />
        </button>
        <span aria-live="polite">
          {index + 1} of {sources.length}
        </span>
        <button type="button" className="icon-btn" disabled={sources.length < 2} aria-label="Next photo" onClick={() => onMove(1)}>
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
      <div className="image-picker" role="group" aria-label="Choose a photo">
        {sources.map((src, i) => (
          <button
            key={src + i}
            type="button"
            aria-label={`Photo ${i + 1} of ${sources.length}`}
            aria-pressed={i === index}
            onClick={() => select(i)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
