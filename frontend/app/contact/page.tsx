import PageBanner from "@/components/PageBanner";
import ContactSection from "@/components/ContactSection";

export default function ContactPage() {
  return (
    <>
      <PageBanner
        title="Contact Us"
        text="We have skillful production teams and excellent management groups with rich experience in air filter and color steel sandwich panel field over decades."
        image="/banners/products-hero.png"
      />
      <ContactSection />
    </>
  );
}