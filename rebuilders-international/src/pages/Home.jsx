import Hero from "../components/home/Hero";
import WhoWeServe from "../components/home/WhoWeServe";
import ServicesPreview from "../components/home/ServicesPreview";
import FeaturedPrograms from "../components/home/FeaturedPrograms";
import AboutPreview from "../components/home/AboutPreview";
import BooksStrip from "../components/home/BooksStrip";
import Testimonials from "../components/home/Testimonials";
import CTABanner from "../components/home/CTABanner";
import BlogPreview from "../components/home/BlogPreview";

export default function Home() {
  return (
    <>
      <Hero />
      <WhoWeServe />
      <ServicesPreview />
      <FeaturedPrograms />
      <AboutPreview />
      <BooksStrip />
      <Testimonials />
      <CTABanner />
      <BlogPreview />
    </>
  );
}
