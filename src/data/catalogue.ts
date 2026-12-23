import { categoryLabels, products, type Category, type Product } from "./products.ts";

export interface Group { slug: string; label: string; categories: Category[] }

/** The categories a visitor browses by, in the order the tabs show them. */
export const groups: Group[] = [
  { slug: "ctp", label: "CTP Equipment", categories: ["CTP"] },
  { slug: "processors", label: "Processors", categories: ["PROCESSOR"] },
  { slug: "software", label: "Software", categories: ["SOFTWARE"] },
  { slug: "consumables", label: "Consumables", categories: ["CONSUMABLES"] },
  { slug: "spare-parts", label: "Spare Parts", categories: ["SPARE PARTS"] },
];

/** Wider filters, used by links on Home. */
const widerFilters: Group[] = [
  { slug: "machines", label: "Machines", categories: ["CTP", "PROCESSOR"] },
  { slug: "consumables-and-software", label: "Consumables and software", categories: ["CONSUMABLES", "SOFTWARE"] },
];

export const filterFromSlug = (slug: string | null) =>
  [...groups, ...widerFilters].find((group) => group.slug === slug);
export const groupPath = (slug: string) => `/products?category=${slug}`;
export const groupOf = (product: Product) => groups.find((group) => group.categories.includes(product.cat))!;

/** Used in public addresses. Changing a product title changes its link. */
export const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const productPath = (product: Product) => `/products/${slugify(product.title)}`;
export const findProduct = (slug: string) => products.find((product) => slugify(product.title) === slug);

const plain = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");

/** Every word must match. Dashes and spaces in part numbers are ignored, so KBR3XAU3M finds KBR-3XAU3M. */
export function matchesSearch(product: Product, query: string) {
  const text = plain([product.title, categoryLabels[product.cat], groupOf(product).label, product.condition].join(" "));
  return query.split(/\s+/).map(plain).every((term) => text.includes(term));
}

export function enquiryTopic(product: Product) {
  if (product.cat === "SPARE PARTS") return "Spare Parts";
  if (product.cat === "CONSUMABLES") return "Consumables";
  return "Product Enquiry";
}
