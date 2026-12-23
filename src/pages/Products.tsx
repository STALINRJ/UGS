import { Search } from "lucide-react";
import PageHead from "../components/PageHead";
import PartHelp from "../components/PartHelp";
import { CatalogueCard } from "../components/ProductCard";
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
  const results = products.filter(
    (product) =>
      (!filter || filter.categories.includes(product.cat)) &&
      (!condition || product.condition === condition) &&
      matchesSearch(product, query),
  );

  return (
    <>
      <PageHead label="Product catalogue" title="Prepress equipment, software & spares.">
        <p className="chip glass count" role="status">Showing {results.length} of {products.length}</p>
      </PageHead>
      <div className="wrap products-page">
        <div className="filters">
          <div className="tabs" role="group" aria-label="Category">
            <button type="button" aria-pressed={!filter} onClick={() => setFilter("category", "")}>All</button>
            {groups.map((group) => (
              <button
                key={group.slug}
                type="button"
                aria-pressed={filter?.categories.includes(group.categories[0]) ?? false}
                onClick={() => setFilter("category", group.slug)}
              >
                {group.label}
              </button>
            ))}
          </div>
          <select aria-label="Condition" value={condition} onChange={(event) => setFilter("condition", event.target.value)}>
            <option value="">Any condition</option>
            {conditions.map((item) => <option key={item}>{item}</option>)}
          </select>
          <div className="search">
            <Search size={18} aria-hidden="true" />
            <input
              id="product-search"
              type="search"
              aria-label="Search by name, model or part number"
              placeholder="Search model, part no., or brand..."
              autoComplete="off"
              value={query}
              onChange={(event) => setFilter("q", event.target.value, true)}
            />
          </div>
        </div>
        <div className="result-line">
          {(filter || condition || query) && (
            <button type="button" className="link" onClick={() => navigate("/products")}>Reset filters</button>
          )}
          <a className="link" href="#part-help">Can’t identify your part?</a>
        </div>
        {results.length > 0 ? (
          <div className="grid">{results.map((product) => <CatalogueCard key={product.title} product={product} />)}</div>
        ) : (
          <div className="box empty">
            <h2 className="h-md">No matching equipment or spares found.</h2>
            <p>Try fewer words, or send us a photo of the part and we’ll help identify it.</p>
          </div>
        )}
        <PartHelp />
      </div>
    </>
  );
}
