import { Suspense } from "react";
import IndustryDetail from "@/components/IndustryDetail";

type Props = { params: Promise<{ parent: string; slug: string }> };

async function IndustryContent({ params }: Props) {
  const { slug } = await params;
  return <IndustryDetail slug={slug} />;
}

export default function IndustryPage({ params }: Props) {
  return (
    <Suspense
      fallback={<p className="bg-[#f5f6f7] px-6 pb-20 pt-48 text-center text-gray-500">Loading...</p>}
    >
      <IndustryContent params={params} />
    </Suspense>
  );
}