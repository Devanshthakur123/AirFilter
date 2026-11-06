import PageBanner from "@/components/PageBanner";
import ProductsCatalog from "@/components/ProductsCatalog";

export default function ProductsPage() {
  return (
    <>
      <PageBanner
        title="ADVANCED AIR FILTRATION PRODUCTS"
        text="Discover high-performance air filtration solutions engineered for cleaner, healthier, and more controlled environments. Thinkbotic delivers precision-manufactured filtration products designed to meet the demanding requirements of cleanrooms, pharmaceutical facilities, hospitals, laboratories, and industrial applications."
        image="/banners/products-hero.png"
      />
      <ProductsCatalog />
    </>
  );
}