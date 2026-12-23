import { useState } from "react";
import { ArrowRight, Phone } from "lucide-react";
import Gallery from "../components/Gallery";
import ProductCard from "../components/ProductCard";
import { enquiryTopic, groupOf, groupPath } from "../data/catalogue";
import { categoryLabels, products, type Product } from "../data/products";
import { useEnquiry } from "../enquiry";
import { usePageMeta } from "../hooks/usePageMeta";
import { Link } from "../router";
import { HOURS, PHONE_DISPLAY, PHONE_HREF } from "../utils/contact";

export default function ProductPage({ product }: { product: Product }) {
  const { start } = useEnquiry();
  const [photo, setPhoto] = useState(0);
  const group = groupOf(product);
  const category = categoryLabels[product.cat];
  const related = products.filter((item) => item.cat === product.cat && item !== product).slice(0, 4);
  const isMachine = group.slug === "machines";
  usePageMeta(product.title, `${product.title}, ${category.toLowerCase()}. Ask Universal Graphic Services about price, availability and compatibility.`);

  return (
    <>
      <div className="wrap page product-page">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/products">Products</Link></li>
            <li><Link href={groupPath(group.slug)}>{group.label}</Link></li>
            <li aria-current="page">{product.title}</li>
          </ol>
        </nav>
        <div className="product">
          <Gallery product={product} index={photo} onChange={setPhoto} />
          <div>
            <h1 tabIndex={-1}>{product.title}</h1>
            <dl className="facts">
              <div><dt>Category</dt><dd>{category}</dd></div>
              {product.condition && <div><dt>Condition</dt><dd>{product.condition}</dd></div>}
            </dl>
            {product.unidentified && (
              <p>These are separate parts. Choose the photo that matches yours, then enquire. We’ll see which photo you picked.</p>
            )}
            <div className="actions">
              <button
                type="button"
                className="button"
                onClick={() => start(enquiryTopic(product), product.unidentified ? `${product.title}, photo ${photo + 1}` : product.title)}
              >
                Enquire about this {isMachine ? "machine" : product.cat === "SPARE PARTS" ? "part" : "product"} <ArrowRight size={18} aria-hidden="true" />
              </button>
              <a className="button outline" href={PHONE_HREF}><Phone size={18} aria-hidden="true" /> {PHONE_DISPLAY}</a>
            </div>
            <p className="small">{HOURS}</p>
            {product.specs?.length ? (
              <section>
                <h2 className="h3">Specifications</h2>
                <dl className="facts">
                  {product.specs.map((spec) => <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}
                </dl>
              </section>
            ) : (
              <section>
                <h2 className="h3">What to send us</h2>
                <ul className="ruled">
                  <li>{isMachine ? "The machine you run now, make and model" : "Machine make and model"}</li>
                  {!isMachine && <li>Part number, if you can read one</li>}
                  <li>Quantity</li>
                  <li>Your location</li>
                </ul>
              </section>
            )}
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <section className="wrap section">
          <div className="section-head">
            <h2>{isMachine ? <>Other <em>machines</em></> : <>Other <em>spare parts</em></>}</h2>
            <Link className="more" href={groupPath(group.slug)}>See all {group.label.toLowerCase()} <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="grid">{related.map((item) => <ProductCard key={item.title} product={item} />)}</div>
        </section>
      )}
    </>
  );
}
