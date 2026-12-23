import { useState } from "react";
import { ArrowRight, Phone } from "lucide-react";
import EnquiryForm from "../components/EnquiryForm";
import Gallery from "../components/Gallery";
import { ProductCard } from "../components/ProductCard";
import { groupOf, groupPath } from "../data/catalogue";
import { categoryLabels, products, type Product } from "../data/products";
import { usePageMeta } from "../hooks/usePageMeta";
import { Link } from "../router";
import { PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";

export default function ProductPage({ product }: { product: Product }) {
  const [photo, setPhoto] = useState(0);
  const group = groupOf(product);
  const isMachine = product.cat === "CTP" || product.cat === "PROCESSOR";
  const same = products.filter((item) => item.cat === product.cat && item !== product);
  const near = products.filter((item) => item.cat !== product.cat && (!isMachine || item.cat === "CTP"));
  const related = [...same, ...near].slice(0, 3);
  const name = product.unidentified ? `${product.title}, photo ${photo + 1}` : product.title;
  usePageMeta(product.title, `${product.title}, ${categoryLabels[product.cat].toLowerCase()}. Ask Universal Graphic Services about price, availability and compatibility.`);

  return (
    <>
      <div className="wrap product-page">
        <nav className="breadcrumbs mono" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/products">Catalogue</Link></li>
            <li><Link href={groupPath(group.slug)}>{group.label}</Link></li>
            <li aria-current="page">{product.title}</li>
          </ol>
        </nav>
        <div className="product">
          <Gallery product={product} index={photo} onChange={setPhoto} />
          <div className="box">
            <div className="product-meta">
              <span className="mono">{categoryLabels[product.cat]}</span>
              {product.condition && <span className={product.condition === "Brand New" ? "condition red" : "condition"}>{product.condition}</span>}
            </div>
            <h1 tabIndex={-1}>{product.title}</h1>
            <p>
              {product.unidentified
                ? "These are separate parts. Choose the photo that matches yours, then enquire. We’ll see which photo you picked."
                : "Ask UGS to confirm availability, specifications and compatibility."}
            </p>
            {product.specs?.length ? (
              <dl className="facts">
                {product.specs.map((spec) => <div key={spec.label}><dt className="mono">{spec.label}</dt><dd>{spec.value}</dd></div>)}
              </dl>
            ) : (
              <div className="facts">
                <p className="strong">What to send us</p>
                <ul>
                  <li>{isMachine ? "The machine you run now, make and model" : "Machine make and model"}</li>
                  {!isMachine && <li>Part number, if you can read one</li>}
                  <li>Quantity and your location</li>
                </ul>
              </div>
            )}
            <div className="actions">
              <a className="button" href="#quote-panel" onClick={(event) => { event.preventDefault(); document.getElementById("quote-panel")?.scrollIntoView(); document.getElementById("enquiry-name")?.focus({ preventScroll: true }); }}>
                Request quotation <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a className="button outline" href={PHONE_HREF}><Phone size={18} aria-hidden="true" /> {PHONE_DISPLAY}</a>
            </div>
          </div>
        </div>
      </div>
      <section className="section cool quote" id="quote-panel">
        <div className="wrap">
          <p className="chip white">Enquire</p>
          <h2 className="h-md">Request a quotation for {name}</h2>
          <EnquiryForm product={name} />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2 className="h-md">{isMachine ? "Other CTP and processing systems" : same.length ? "Other spare parts" : "More from the catalogue"}</h2>
            <Link className="link" href="/products">Full catalogue <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="grid">{related.map((item) => <ProductCard key={item.title} product={item} />)}</div>
        </div>
      </section>
    </>
  );
}
