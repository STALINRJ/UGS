import AboutContent from "../components/AboutContent";
import ContactPanel from "../components/ContactPanel";
import PageHead from "../components/PageHead";
import { about } from "../data/about";
import { usePageMeta } from "../hooks/usePageMeta";

export default function About() {
  usePageMeta("About us", "Universal Graphic Services serves the prepress industry with more than two decades of experience in imaging technology.");
  return (
    <>
      <PageHead label="About us" title={about.title} />
      <section className="section"><div className="wrap"><AboutContent /></div></section>
      <ContactPanel title="Let us grow together." text={about.closing} />
    </>
  );
}
