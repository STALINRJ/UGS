import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import WhyUs from "./components/WhyUs";
import Products from "./components/Products";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProductDetail from "./components/ProductDetail";
import { products } from "./data/products";

function productFromLocation() {
  if (!location.hash.startsWith("#product/")) return null;
  try {
    const title = decodeURIComponent(location.hash.slice(9));
    return products.some((product) => product.title === title) ? title : null;
  } catch {
    return null;
  }
}

function App() {
  const [activeProduct, setActiveProduct] = useState(productFromLocation);

  useEffect(() => {
    const update = () => setActiveProduct(productFromLocation());
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  const closeProduct = () => {
    history.replaceState(null, "", "#products");
    setActiveProduct(null);
  };

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Categories />
        <Products />
        <Services />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
      <ProductDetail productTitle={activeProduct} onClose={closeProduct} />
    </>
  );
}

export default App;
