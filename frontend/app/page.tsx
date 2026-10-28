import Hero from "@/components/Hero";
import WhoWeAre from "@/components/WhoWeAre";
import IndustrySolutions from "@/components/IndustrySolutions";
import ProductCenter from "@/components/ProductCenter";
import Testimonials from "@/components/Testimonials";
import BlogPreview from "@/components/BlogPreview";
import ContactCTA from "@/components/ContactCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <WhoWeAre />
      <IndustrySolutions />
      <ProductCenter />
      <Testimonials />
      <BlogPreview />
      <ContactCTA />
    </>
  );
}