import Hero from "./components/Hero";
import StatsCounter from "./components/StatsCounter";
import HomeAboutTeaser from "./components/HomeAboutTeaser";
import HomeServicesTeaser from "./components/HomeServicesTeaser";
import WhyChooseUs from "./components/WhyChooseUs";
import HowItWorks from "./components/HowItWorks";
import HomeGalleryTeaser from "./components/HomeGalleryTeaser";
import HomeTestimonials from "./components/HomeTestimonials";
import CTA from "./components/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsCounter />
      <HomeAboutTeaser />
      <HomeServicesTeaser />
      <WhyChooseUs />
      <HowItWorks />
      <HomeGalleryTeaser />
      <HomeTestimonials />
      <CTA />
    </>
  );
}
