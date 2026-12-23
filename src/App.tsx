import { useLayoutEffect, useRef, type ReactElement } from "react";
import ActionBar from "./components/ActionBar";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { findProduct } from "./data/catalogue";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Privacy from "./pages/Privacy";
import ProductPage from "./pages/ProductPage";
import Products from "./pages/Products";
import Services from "./pages/Services";
import { useRoute, wasPushed } from "./router";

const pages: Record<string, ReactElement> = {
  "/": <Home />,
  "/products": <Products />,
  "/services": <Services />,
  "/about": <About />,
  "/contact": <Contact />,
  "/privacy": <Privacy />,
};

function pageFor(path: string) {
  if (path.startsWith("/products/")) {
    const product = findProduct(path.slice("/products/".length));
    return product ? <ProductPage key={product.title} product={product} /> : <NotFound />;
  }
  return pages[path] ?? <NotFound />;
}

export default function App() {
  const { path } = useRoute();
  const previousPath = useRef(path);

  useLayoutEffect(() => {
    if (previousPath.current === path) return;
    previousPath.current = path;
    if (wasPushed()) window.scrollTo(0, 0);
    document.querySelector<HTMLElement>("main h1")?.focus({ preventScroll: true });
  }, [path]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content" tabIndex={-1}>{pageFor(path)}</main>
      <Footer />
      <ActionBar key={path} />
    </>
  );
}
