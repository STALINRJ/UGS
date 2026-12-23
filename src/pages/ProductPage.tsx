import { useState } from "react";
import { ArrowLeft, ArrowRight, Mail, Phone } from "lucide-react";
import { ShareLink } from "../components/ContactActions";
import Gallery from "../components/Gallery";
import { MachineCard, PartRow } from "../components/ProductCard";
import { enquiryTopic, groupOf, groupPath } from "../data/catalogue";
import { categoryLabels, products, type Product } from "../data/products";
import { useEnquiry } from "../enquiry";
import { usePageMeta } from "../hooks/usePageMeta";
import { Link } from "../router";
import { PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";

export default function ProductPage({ product }: { product: Product }) {
  const { start } = useEnquiry();
  const [photo, setPhoto] = useState(0);
  const group = groupOf(product);
  const isMachine = product.cat === "CTP" || product.cat === "PROCESSOR";
  const same = products.filter((item) => item.cat === product.cat && item !== product);
  const near = products.filter((item) => item.cat !== product.cat && (!isMachine || item.cat === "CTP"));
  const related = [...same, ...near].slice(0, isMachine ? 3 : 6);
  const name = product.unidentified ? `${product.title}, photo ${photo + 1}` : product.title;
  usePageMeta(product.title, `${product.title}, ${categoryLabels[product.cat].toLowerCase()}. Ask Universal Graphic Services about availability and compatibility.`);

  return (
    <>
      <div className="wrap product-page">
        <Link className="link back" href={groupPath(group.slug)}><ArrowLeft size={18} aria-hidden="true" /> {group.label}</Link>
        <div className="product">
          <Gallery product={product} index={photo} onChange={setPhoto} />
          <div className="product-info">
            {product.condition && <span className={product.condition === "Brand New" ? "condition new" : "condition"}>{product.condition}</span>}
            <h1 tabIndex={-1}>{product.title}</h1>
            <p className="lead">
              {product.unidentified
                ? "These are separate parts. Choose the photo that matches yours, then write to us. We’ll see which photo you picked."
                : isMachine
                  ? "Call us about availability, installation and service."
                  : "Call us to check it fits your machine and whether we have it."}
            </p>
            {product.specs?.length ? (
              <dl className="specs">{product.specs.map((spec) => <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}</dl>
            ) : (
              <div className="ready">
                <h2>Good to have ready</h2>
                <ul>
                  <li>{isMachine ? "The machine you run now" : "Your machine’s make and model"}</li>
                  {!isMachine && <li>Any number printed on the part</li>}
                  <li>Your location</li>
                </ul>
              </div>
            )}
            <div className="actions" data-has-call>
              <a className="button" href={PHONE_HREF}><Phone size={18} aria-hidden="true" /> Call {PHONE_DISPLAY}</a>
              <button type="button" className="button outline" onClick={() => start(enquiryTopic(product), name)}><Mail size={18} aria-hidden="true" /> Write about this</button>
            </div>
            <ShareLink title={product.title} />
          </div>
        </div>
      </div>
      <section className="section cool">
        <div className="wrap">
          <div className="listing-head">
            <h2 className="h-md">{isMachine ? "Other machines" : "Other parts and supplies"}</h2>
            <Link className="link" href="/products">See everything <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          {isMachine
            ? <div className="rail">{related.map((item) => <MachineCard key={item.title} product={item} />)}</div>
            : <div className="rows">{related.map((item) => <PartRow key={item.title} product={item} />)}</div>}
        </div>
      </section>
    </>
  );
}
