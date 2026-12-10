import Seo from "../components/Seo";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import Journey from "../components/Journey";
import ServiceLoop from "../components/ServiceLoop";
import Process from "../components/Process";
import FeaturedProjects from "../components/FeaturedProjects";
import Skills from "../components/Skills";
import Certifications from "../components/Certifications";
import Contact from "../components/Contact";
import { SITE } from "../lib/site";

export default function HomePage() {
  return (
    <>
      <Seo title={SITE.title} description={SITE.description} path="/" />
      <Hero />
      <Marquee />
      <Journey />
      <ServiceLoop />
      <Process />
      <FeaturedProjects />
      <Skills />
      <Certifications />
      <Contact />
    </>
  );
}
