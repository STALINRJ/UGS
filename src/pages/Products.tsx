import machines from "../assets/tile-machines.webp";
import PageHead from "../components/PageHead";
import PartHelp from "../components/PartHelp";
import ProductCard from "../components/ProductCard";
import { filterFromSlug, groups, matchesSearch } from "../data/catalogue";
import { products } from "../data/products";
import { usePageMeta } from "../hooks/usePageMeta";
import { navigate, useRoute } from "../router";

const conditions = [...new Set(products.flatMap((product) => product.condition ?? []))];

export default function Products() {
  const { params } = useRoute();
  const filter = filterFromSlug(params.get("category"));
  const condition = conditions.find((item) => item === params.get("condition")) ?? "";
  const query = params.get("q") ?? "";
  usePageMeta(
    filter?.label ?? "Products",
    "Browse CTP machines, plate processors, spare parts, consumables and software from Universal Graphic Services.",
  );
  const setFilter = (key: string, value: string, replace = false) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    const search = next.toString();
    navigate(search ? `/products?${search}` : "/products", { replace });
  };
  // Counts follow the search and condition, so a tab never promises results it does not have.
  const found = products.filter(
    (product) => (!condition || product.condition === condition) && matchesSearch(product, query),
  );
  const results = found.filter((product) => !filter || filter.categories.includes(product.cat));
  const isActive = (categories: string[]) => filter?.categories.every((item) => categories.includes(item)) ?? false;

  return (
    <>
    <PageHead title={<>Explore our <em>range</em></>} lead="CTP machines, plate processors, spare parts, consumables and software." image={machines} />
    <div className="wrap section products-page">
      <div className="filters">
        <div className="search">
          <label htmlFor="product-search">Search by name, model or part number</label>
          <input
            id="product-search"
            type="search"
            autoComplete="off"
            value={query}
            onChange={(event) => setFilter("q", event.target.value, true)}
          />
        </div>
        <div>
          <label htmlFor="product-condition">Condition</label>
          <select id="product-condition" value={condition} onChange={(event) => setFilter("condition", event.target.value)}>
            <option value="">Any</option>
            {conditions.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
        <div className="tabs" role="group" aria-label="Category">
          <button type="button" aria-pressed={!filter} onClick={() => setFilter("category", "")}>
            All <span>{found.length}</span>
          </button>
          {groups.map((group) => (
            <button
              key={group.slug}
              type="button"
              aria-pressed={isActive(group.categories)}
              onClick={() => setFilter("category", group.slug)}
            >
              {group.label} <span>{found.filter((product) => group.categories.includes(product.cat)).length}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="result-line">
        <p role="status">
          {results.length} {results.length === 1 ? "product" : "products"}
          {filter && ` in ${filter.label.toLowerCase().replace("ctp", "CTP")}`}
        </p>
        {(filter || condition || query) && (
          <button type="button" className="text-link" onClick={() => navigate("/products")}>Reset filters</button>
        )}
        <a className="text-link" href="#part-help">Can’t identify your part?</a>
      </div>
      {results.length > 0 ? (
        <div className="grid">{results.map((product) => <ProductCard key={product.title} product={product} />)}</div>
      ) : (
        <p className="empty">
          Nothing here matches. Try fewer words, or send us a photo of the part and we’ll help identify it.
        </p>
      )}
      <PartHelp />
    </div>
    </>
  );
}
