import { Search, X } from "lucide-react";
import ContactPanel from "../components/ContactPanel";
import PageHead from "../components/PageHead";
import PartHelp from "../components/PartHelp";
import { MachineCard, PartRow } from "../components/ProductCard";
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
    filter?.label ?? "Machines and parts",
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

  const machines = results.filter((product) => product.cat === "CTP" || product.cat === "PROCESSOR");
  const parts = results.filter((product) => product.cat === "SPARE PARTS");
  const supplies = results.filter((product) => product.cat === "CONSUMABLES" || product.cat === "SOFTWARE");

  return (
    <>
      <PageHead label="What we handle" title="Machines, parts and supplies." lead="What we work with and can source. Nothing is sold online: call us about anything you see here." />
      <div className="products-page">
        <div className="filters">
          <div className="wrap">
            <div className="search">
              <Search size={18} aria-hidden="true" />
              <input
                id="product-search"
                type="search"
                aria-label="Search by name, model or part number"
                placeholder="Search model, part no. or brand"
                autoComplete="off"
                enterKeyHint="search"
                value={query}
                onChange={(event) => setFilter("q", event.target.value, true)}
              />
            </div>
            <div className="tabs" role="group" aria-label="Category">
              <button type="button" aria-pressed={!filter} onClick={() => setFilter("category", "")}>All</button>
              {groups.map((group) => (
                <button key={group.slug} type="button" aria-pressed={filter?.categories.includes(group.categories[0]) ?? false} onClick={() => setFilter("category", group.slug)}>
                  {group.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="wrap">
          <div className="result-line">
            <p role="status">{results.length === products.length ? `${products.length} listings` : `${results.length} of ${products.length} listings`}</p>
            {(filter || condition || query) && (
              <button type="button" className="link" onClick={() => navigate("/products")}><X size={16} aria-hidden="true" /> Reset filters</button>
            )}
            <a className="link" href="#part-help">Can’t identify your part?</a>
          </div>
          {machines.length > 0 && (
            <section className="listing">
              <div className="listing-head">
                <h2 className="h-md">Machines</h2>
                <select aria-label="Condition" value={condition} onChange={(event) => setFilter("condition", event.target.value)}>
                  <option value="">New and pre-owned</option>
                  {conditions.map((item) => <option key={item}>{item}</option>)}
                </select>
              </div>
              <div className="grid">{machines.map((product) => <MachineCard key={product.title} product={product} />)}</div>
            </section>
          )}
          {parts.length > 0 && (
            <section className="listing">
              <h2 className="h-md">Spare parts</h2>
              <div className="rows">{parts.map((product) => <PartRow key={product.title} product={product} />)}</div>
            </section>
          )}
          {supplies.length > 0 && (
            <section className="listing">
              <h2 className="h-md">Consumables and software</h2>
              <div className="rows">{supplies.map((product) => <PartRow key={product.title} product={product} />)}</div>
            </section>
          )}
          {!results.length && (
            <div className="empty">
              <h2 className="h-md">Nothing here matches that.</h2>
              <p>We may still be able to source it. Try fewer words, call us, or send a photo of the part.</p>
            </div>
          )}
          <PartHelp />
        </div>
      </div>
      <ContactPanel />
    </>
  );
}
