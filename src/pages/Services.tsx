import image from "../assets/tile-services.webp";
import Breakdown from "../components/Breakdown";
import PageHead from "../components/PageHead";
import ServiceGrid from "../components/ServiceGrid";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Services() {
  usePageMeta("Service and support", "Installation, maintenance, repair and upgrades for CTP and prepress systems from Universal Graphic Services.");
  return (
    <>
      <PageHead
        title={<>Complete service <em>solutions</em></>}
        lead="Our engineers install, maintain, repair and upgrade CTP and prepress systems for printers and publishers."
        image={image}
      />
      <section className="dark section"><div className="wrap"><ServiceGrid detailed /></div></section>
      <div className="wrap section"><Breakdown /></div>
    </>
  );
}
