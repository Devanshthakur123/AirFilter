import { Suspense } from "react";
import ProductDetail from "@/components/ProductDetail";
import ContactCTA from "@/components/ContactCTA";

type Props = { params: Promise<{ id: string }> };

async function ProductContent({ params }: Props) {
  const { id } = await params;
  return <ProductDetail id={id} />;
}

export default function ProductPage({ params }: Props) {
  return (
    <>
      <Suspense fallback={null}>
        <ProductContent params={params} />
      </Suspense>
      <ContactCTA />
    </>
  );
}