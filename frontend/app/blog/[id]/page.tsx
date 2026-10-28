import { Suspense } from "react";
import PageBanner from "@/components/PageBanner";
import BlogDetail from "@/components/BlogDetail";

type Props = { params: Promise<{ id: string }> };

// params ko yahan await karte hain, Suspense ke andar
async function BlogContent({ params }: Props) {
  const { id } = await params; // id ke andar slug aata hai
  return <BlogDetail slug={id} />;
}

export default function BlogPostPage({ params }: Props) {
  return (
    <>
      <PageBanner
        title="Blogs"
        text="We have skillful production teams and excellent management groups with rich experience in air filter and color steel sandwich panel field over decades."
        image="/banners/blog-banner.jpg"
      />
      <Suspense
        fallback={
          <p className="bg-[#f5f6f7] px-6 py-20 text-center text-gray-500">Loading...</p>
        }
      >
        <BlogContent params={params} />
      </Suspense>
    </>
  );
}