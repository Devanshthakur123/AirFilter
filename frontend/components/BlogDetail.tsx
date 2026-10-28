"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Post = {
  id: number;
  slug: string;
  title: string;
  category: string | null;
  publishedOn: string | null;
  readTime: string | null;
  imageUrl: string | null;
  content: string | null;
};

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export default function BlogDetail({ slug }: { slug: string }) {
  const [post, setPost] = useState<Post | null>(null);
  const [status, setStatus] = useState<"loading" | "ok" | "notfound" | "error">("loading");

  useEffect(() => {
    setStatus("loading");
    fetch(`${API}/api/blogs/${slug}`)
      .then(async (r) => {
        if (r.status === 404) return setStatus("notfound");
        if (!r.ok) throw new Error("failed");
        setPost(await r.json());
        setStatus("ok");
      })
      .catch(() => setStatus("error"));
  }, [slug]);

  if (status === "loading") {
    return <p className="bg-[#f5f6f7] px-6 py-20 text-center text-gray-500">Loading...</p>;
  }
  if (status === "notfound") {
    return <p className="bg-[#f5f6f7] px-6 py-20 text-center text-gray-700">Blog nahi mila.</p>;
  }
  if (status === "error" || !post) {
    return (
      <p className="bg-[#f5f6f7] px-6 py-20 text-center text-red-600">
        Blog load nahi hua. Backend chal raha hai ya nahi check karo.
      </p>
    );
  }

  // Content ko blocks me todo: "## " se shuru = heading, baaki paragraph
  const blocks = (post.content ?? "")
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <article className="bg-[#f5f6f7] px-5 py-12 md:px-12 md:py-16">
      <div className="mx-auto max-w-[900px]">
        <h1 className="text-3xl font-extrabold leading-tight text-[#0b1a33] md:text-[34px]">
          {post.title}
        </h1>

        {/* Date, read time, category */}
        <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-gray-200 pt-4 font-[family-name:var(--font-jakarta)] text-[11px] text-gray-500">
          {post.publishedOn && <span>📅 {post.publishedOn}</span>}
          {post.readTime && <span>🕒 {post.readTime}</span>}
          {post.category && <span>🏷 {post.category}</span>}
        </div>

        {/* Main image */}
        {post.imageUrl && (
          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-xl shadow-lg">
            <Image
              src={post.imageUrl}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 900px"
              className="object-cover"
            />
          </div>
        )}

        {/* Content */}
        <div className="mt-10">
          {blocks.map((block, i) =>
            block.startsWith("## ") ? (
              <h2 key={i} className="mb-3 mt-8 text-[22px] font-bold text-[#0b1a33]">
                {block.replace(/^##\s*/, "")}
              </h2>
            ) : (
              <p
                key={i}
                className="mb-4 font-[family-name:var(--font-jakarta)] text-[14px] leading-relaxed text-gray-700"
              >
                {block}
              </p>
            )
          )}
        </div>
      </div>
    </article>
  );
}