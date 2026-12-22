import FitText from "../components/FitText";
import ProductTile from "../components/ProductTile";
import { categoryFromSlug, categoryOrder, categorySlug, groupName } from "../data/catalogue";
import { categoryLabels, products } from "../data/products";
import { useEnquiry } from "../enquiry";
import { usePageMeta } from "../hooks/usePageMeta";
import { navigate, useRoute } from "../router";
const conditions = [...new Set(products.flatMap((product) => product.condition ?? []))];
export default function Products() {
  const { params } = useRoute();
  const { start } = useEnquiry();
  const category = categoryFromSlug(params.get("category"));
  const condition = conditions.find((item) => item === params.get("condition")) ?? "";
  const query = params.get("q") ?? "";
  usePageMeta(
    category ? categoryLabels[category] : "Products",
    "Browse CTP equipment, plate processors, spare parts, consumables and software from Universal Graphic Services.",
  );
  const setFilter = (key: string, value: string, typing = false) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    const search = next.toString();
    // Typing updates at once, without a transition, so the field never lags.
    navigate(search ? `/products?${search}` : "/products", { replace: typing, animate: !typing });
  };
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = products.filter((product) => {
    const text = [product.title, groupName(product), categoryLabels[product.cat], product.condition].join(" ").toLowerCase();
    return (
      (!category || product.cat === category) &&
      (!condition || product.condition === condition) &&
      terms.every((term) => text.includes(term))
    );
  });
  const groups = categoryOrder.flatMap((item) => [
    ...new Set(results.filter((product) => product.cat === item).map(groupName)),
  ]);
  return (
    <section className="page-top band">
      <div className="wrap">
        <FitText as="h1" lines={["The showroom"]} />
        <div className="category-nav" role="group" aria-label="Category">
          <button type="button" aria-pressed={!category} onClick={() => setFilter("category", "")}>All</button>
          {categoryOrder.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setFilter("category", categorySlug(item))}
            >
              {categoryLabels[item]}
            </button>
          ))}
        </div>
        <div className="search-row">
          <div>
            <label htmlFor="product-search">Search by product, model or part number</label>
            <input id="product-search" type="search" value={query} onChange={(event) => setFilter("q", event.target.value, true)} />
          </div>
          <div>
            <label htmlFor="product-condition">Condition</label>
            <select id="product-condition" value={condition} onChange={(event) => setFilter("condition", event.target.value)}>
              <option value="">Any condition</option>
              {conditions.map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>
        </div>
        <div className="result-line">
          <p role="status">{results.length} {results.length === 1 ? "listing" : "listings"}</p>
          {(category || condition || query) && (
            <button type="button" className="text-link" onClick={() => navigate("/products")}>Clear filters</button>
          )}
        </div>
        {groups.map((group) => {
          const items = results.filter((product) => groupName(product) === group);
          const machines = items[0].cat === "CTP";
          return (
            <section className="product-group" key={group}>
              <h2>{group}</h2>
              <div className={machines ? "showpieces" : "contact-sheet"}>
                {items.map((product) => <ProductTile key={product.title} product={product} showpiece={machines} />)}
              </div>
            </section>
          );
        })}
        <div className="unlisted">
          <h2>{results.length ? "Looking for something not listed?" : "No products match."}</h2>
          <div>
            <p>Can’t find the part? Contact UGS with the make, model or part number.</p>
            <button
              type="button"
              className="button"
              onClick={() => start(category === "SPARE PARTS" ? "Spare Parts" : "Product Enquiry")}
            >
              Ask UGS
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
