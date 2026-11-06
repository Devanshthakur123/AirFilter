"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type Blog = {
  id: number;
  slug: string | null;
  title: string;
  category: string | null;
  imageUrl: string | null;
  publishedOn: string | null;
  readTime: string | null;
};

type PageData = { content: Blog[]; totalPages: number };

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";
const PAGE_SIZE = 6;

function ArrowLeft() {
  return (
    <svg width="34" height="24" viewBox="0 0 34 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M32 12H3M12 3L3 12l9 9" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg width="34" height="24" viewBox="0 0 34 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 12h29M22 3l9 9-9 9" />
    </svg>
  );
}

export default function BlogList() {
  const [page, setPage] = useState(0);
  const [data, setData] = useState<PageData | null>(null);
  const [status, setStatus] = useState<"loading" | "ok" | "error">("loading");

  useEffect(() => {
    setStatus("loading");
    fetch(`${API}/api/blogs?page=${page}&size=${PAGE_SIZE}`)
      .then((r) => {
        if (!r.ok) throw new Error("failed");
        return r.json();
      })
      .then((d: PageData) => {
        setData(d);
        setStatus("ok");
      })
      .catch(() => setStatus("error"));
  }, [page]);

  const blogs = data?.content ?? [];
  const totalPages = data?.totalPages ?? 0;

  return (
    <>
      {/* ===== Banner (About page jaisi height) ===== */}
      <section className="relative isolate flex h-[310px] flex-col items-center overflow-hidden px-5 pt-[130px] text-center md:px-12">
        <Image
          src="/banners/blog-banner.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-black/50" />
        <h1 className="text-4xl font-extrabold text-white md:text-5xl">BLOGS</h1>
        <p className="mx-auto mt-3 max-w-[600px] font-[family-name:var(--font-jakarta)] text-[14px] leading-relaxed text-white/90 md:text-[15px]">
          We have skillful production teams and excellent management groups with rich
          experience in air filter and color steel sandwich panel field over decades.
        </p>
      </section>

      {/* ===== Blog grid ===== */}
      <section className="bg-[#f5f5f5] px-5 py-14 md:px-12 md:py-20">
        <div className="mx-auto max-w-[1100px]">
          <div className="text-center">
            <p className="text-[10px] font-bold uppercase tracking-wide text-[#3B5998]">
              Insights &amp; Knowledge
            </p>
            <h2 className="mt-2 text-2xl font-extrabold uppercase text-[#0b1a33] md:text-4xl">
              Blogs & Industry Insights
            </h2>
            <p className="mx-auto mt-3 max-w-xl font-[family-name:var(--font-jakarta)] text-[13px] text-gray-500">
              Explore expert insights, filtration technologies, industry trends, and practical guidance to support cleaner processes and reliable industrial operations.			
            </p>
          </div>

          {status === "loading" && <p className="mt-12 text-center text-gray-500">Loading...</p>}
          {status === "error" && (
            <p className="mt-12 text-center text-red-600">
              Blogs load nahi hue. Backend chal raha hai ya nahi check karo.
            </p>
          )}
          {status === "ok" && blogs.length === 0 && (
            <p className="mt-12 text-center text-gray-500">Abhi koi blog nahi hai.</p>
          )}

          {status === "ok" && blogs.length > 0 && (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {blogs.map((b) => (
                <Link
                  key={b.id}
                  href={`/blog/${b.slug ?? b.id}`}
                  className="group overflow-hidden rounded-lg border border-gray-200/80 bg-white shadow-sm transition hover:shadow-lg"
                >
                  <div className="relative h-[190px] w-full bg-gray-100">
                    {b.imageUrl && (
                      <Image
                        src={b.imageUrl}
                        alt={b.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition duration-300 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="px-5 pb-5 pt-4">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-[#0e6a8c]">
                      {b.category}
                    </p>
                    <h3 className="mt-3 font-[family-name:var(--font-jakarta)] text-[15px] font-medium leading-relaxed text-[#0b1a33]">
                      {b.title}
                    </h3>
                    <p className="mt-4 flex items-center gap-2 font-[family-name:var(--font-jakarta)] text-[11px] font-medium text-gray-500">
                      <span>{b.publishedOn}</span>
                      {b.readTime ? (
                        <>
                          <span className="h-1 w-1 rounded-full bg-gray-300" />
                          <span>{b.readTime}</span>
                        </>
                      ) : null}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* ===== Pagination (Figma jaisa) ===== */}
          {totalPages > 1 && (
            <div className="mt-14 flex items-center justify-center gap-4 md:gap-6">
              <button
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={page === 0}
                aria-label="Previous page"
                className="text-black transition hover:text-[#3B5998] disabled:opacity-30"
              >
                <ArrowLeft />
              </button>

              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i)}
                  aria-current={page === i ? "page" : undefined}
                  className={`flex h-12 w-12 items-center justify-center rounded-full border text-[18px] font-bold transition md:h-14 md:w-14 md:text-[20px] ${
                    page === i
                      ? "border-[#3B5998] bg-[#3B5998] text-white"
                      : "border-[#3B5998] bg-transparent text-black hover:bg-[#3B5998]/10"
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                disabled={page === totalPages - 1}
                aria-label="Next page"
                className="text-black transition hover:text-[#3B5998] disabled:opacity-30"
              >
                <ArrowRight />
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}