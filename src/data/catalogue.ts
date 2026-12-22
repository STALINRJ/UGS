import { categoryLabels, products, type Product } from "./products";

export const categoryOrder = ["CTP", "PROCESSOR", "SPARE PARTS", "CONSUMABLES", "SOFTWARE"];

const categorySlugs: Record<string, string> = {
  CTP: "ctp",
  PROCESSOR: "processors",
  "SPARE PARTS": "spare-parts",
  CONSUMABLES: "consumables",
  SOFTWARE: "software",
};

/** Used in public addresses. Changing a product title changes its link. */
export const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const productPath = (product: Product) => `/products/${slugify(product.title)}`;
export const categorySlug = (category: string) => categorySlugs[category];
export const categoryPath = (category: string) => `/products?category=${categorySlugs[category]}`;
export const categoryFromSlug = (slug: string | null) =>
  categoryOrder.find((category) => categorySlugs[category] === slug);
export const findProduct = (slug: string) => products.find((product) => slugify(product.title) === slug);
export const productByTitle = (title: string) => products.find((product) => product.title === title);
export const groupName = (product: Product) => product.group || categoryLabels[product.cat];

export function enquiryCategory(product: Product) {
  if (product.cat === "SPARE PARTS") return "Spare Parts";
  if (product.cat === "CONSUMABLES") return "Consumables";
  return "Product Enquiry";
}
