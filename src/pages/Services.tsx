import servicePhoto from "../assets/service-photo.webp";
import Breakdown from "../components/Breakdown";
import PageHead from "../components/PageHead";
import ServiceGrid from "../components/ServiceGrid";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Services() {
  usePageMeta("Service and support", "Installation, maintenance, repair and upgrades for CTP and prepress systems from Universal Graphic Services.");
  return (
    <>
      <PageHead label="What we offer" title="Complete service solutions." lead="Our engineers install, maintain, repair and upgrade CTP and prepress systems for printers and publishers." />
      <section className="section light-services">
        <div className="wrap service-split">
          <img src={servicePhoto} width={1000} height={750} alt="Plate processor with its covers open for service" />
          <ServiceGrid detailed />
        </div>
        <div className="wrap"><Breakdown /></div>
      </section>
    </>
  );
}
