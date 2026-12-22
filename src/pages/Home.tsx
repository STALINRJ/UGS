import CategoryWedge from "../components/CategoryWedge";
import Halftone from "../components/Halftone";
import HeroCarousel from "../components/HeroCarousel";
import ProductTile from "../components/ProductTile";
import { productByTitle } from "../data/catalogue";
import { products } from "../data/products";
import { services } from "../data/services";
import { usePageMeta } from "../hooks/usePageMeta";
import { Link } from "../router";
const featured = ["CRON CTP — H Series", "Glunz & Jensen Offset Processor", "IWAKI KBR-3XAU3M Bellows Pump"]
  .flatMap((title) => productByTitle(title) ?? []);
const railTones = ["white", "ink", "white", "oxblood", "white"];
export default function Home() {
  usePageMeta(
    "Prepress and CTP equipment, spares and service, Bangalore",
    "CTP equipment, spares, consumables, installation, repair and upgrades from a Bangalore prepress engineering team.",
  );
  return (
    <>
      <h1 className="sr-only" tabIndex={-1}>Universal Graphic Services: prepress equipment and engineering support</h1>
      <HeroCarousel />
      <CategoryWedge />
      <section className="band white">
        <div className="wrap">
          <h2 className="floor-title">On the showroom floor</h2>
          <div className="showpieces">
            {featured.map((product) => <ProductTile key={product.title} product={product} showpiece />)}
          </div>
          <Link className="text-link" href="/products">See all {products.length} listings</Link>
        </div>
      </section>
      <section className="band silver">
        <div className="wrap">
          <p className="statement">
            Sometimes the right answer is a new machine. Often it’s a spare part, a repair or an upgrade that keeps
            the equipment you already own productive for longer. We’ll tell you which.
          </p>
        </div>
        <div className="rail" role="group" aria-label="Services, scroll sideways" tabIndex={0}>
          {services.map((service, index) => (
            <article key={service.title} className={railTones[index]}>
              <Halftone figure={service.figure} colour={index % 2 ? "#ffffff" : "#101113"} />
              <h3>{service.title}</h3>
              <Link className="text-link" href="/services" aria-label={`Read about ${service.title.toLowerCase()}`}>
                Read more
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="band">
        <div className="wrap offset">
          <Link className="text-link" href="/about">About UGS</Link>
          <p className="statement">
            Universal Graphic Services is a Bangalore-based technical partner to the prepress industry, with nearly
            two decades of experience in imaging technology.
          </p>
        </div>
      </section>
    </>
  );
}
