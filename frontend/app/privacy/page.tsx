import PageBanner from "@/components/PageBanner";

const COMPANY = "Thinkbotic Technology Pvt. Ltd.";

const h = "mt-8 text-[13px] font-bold uppercase text-[#0b1a33]";
const p = "mt-3 font-[family-name:var(--font-jakarta)] text-[13px] uppercase leading-relaxed text-[#0b1a33]";

export default function PrivacyPage() {
  return (
    <>
      <PageBanner
      title="Privacy & Policy"
      text="We have skillful production teams and excellent management groups with rich experience in air filter and color steel sandwich panel field over decades."
      image="/banners/privacypolicy.png"
     />

      <section className="bg-[#f5f6f7] px-5 py-12 md:px-12 md:py-16">
        <div className="mx-auto max-w-[900px]">
          <h2 className="text-[13px] font-bold uppercase text-[#0b1a33]">Privacy Policy</h2>
          <p className={p}>Last updated: September 2, 2026</p>
          <p className={p}>
            At {COMPANY}, we respect your privacy and are committed to protecting your personal information.
          </p>

          <h3 className={h}>Information We Collect</h3>
          <p className={p}>
            We may collect information such as your name, company name, email, phone number, location, and project
            or product requirements when you contact us or submit a form.
          </p>

          <h3 className={h}>How We Use Your Information</h3>
          <p className={p}>Your information may be used to:</p>
          <ul className="mt-3 list-disc pl-6 font-[family-name:var(--font-jakarta)] text-[13px] uppercase leading-loose text-[#0b1a33]">
            <li>Respond to enquiries and quotation requests</li>
            <li>Provide products and technical support</li>
            <li>Improve our website and services</li>
            <li>Communicate relevant business updates</li>
          </ul>

          <h3 className={h}>Data Protection</h3>
          <p className={p}>
            We take reasonable security measures to protect your information. We do not sell or rent your personal
            information to third parties.
          </p>

          <h3 className={h}>Cookies</h3>
          <p className={p}>
            Our website may use cookies and analytics tools to improve functionality and understand website usage.
          </p>

          <h3 className={h}>Third-Party Links</h3>
          <p className={p}>
            Our website may contain links to third-party websites. We are not responsible for their privacy practices.
          </p>

          <h3 className={h}>Your Rights</h3>
          <p className={p}>
            You may request access, correction, or deletion of your personal information by contacting us.
          </p>

          <h3 className={h}>Contact Us</h3>
          <p className={p}>For privacy-related questions, contact:</p>
          <p className={p}>Email: privacy@thinkbotic.com</p>
          <p className={p}>Phone: +91 9743877433</p>
          <p className={p}>Address: [Company Address]</p>
          <p className={p}>
            We may update this privacy policy from time to time. Any changes will be posted on this page.
          </p>
        </div>
      </section>
    </>
  );
}