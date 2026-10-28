import PageBanner from "@/components/PageBanner";
import WhoWeAre from "@/components/WhoWeAre";
import BlogPreview from "@/components/BlogPreview";

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title="About Us"
        text="We have skillful production teams and excellent management groups with rich experience in air filter and color steel sandwich panel field over decades."
        image="/about/about-hero.png"
      />
      <WhoWeAre />
      <BlogPreview />
    </>
  );
}