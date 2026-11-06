import PageBanner from "@/components/PageBanner";
import WhoWeAre from "@/components/WhoWeAre";
import BlogPreview from "@/components/BlogPreview";

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title="About Us"
        text="Engineering innovative industrial solutions through technology, precision, and expertise. At Thinkbotic Technology, we help businesses build smarter, safer, and more efficient production environments.						"
        image="/about/about-hero.png"
      />
      <WhoWeAre />
      <BlogPreview />
    </>
  );
}