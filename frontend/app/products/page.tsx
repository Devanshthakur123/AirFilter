import PageBanner from "@/components/PageBanner";
import ProductsCatalog from "@/components/ProductsCatalog";

export default function ProductsPage() {
  return (
    <>
      <PageBanner
        title="Product Center"
        text="We have skillful production teams and excellent management groups with rich experience in air filter and color steel sandwich panel field over decades."
        image="/banners/products-hero.png"
      />
      <ProductsCatalog />
    </>
  );
}