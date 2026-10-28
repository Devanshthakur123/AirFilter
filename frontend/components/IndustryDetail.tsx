"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import PageBanner from "@/components/PageBanner";

type Challenge = { id: number; iconUrl: string | null; title: string };
type Solution = {
  id: number;
  title: string;
  description: string | null;
  imageUrl: string | null;
  tags: string | null;
};
type Industry = {
  slug: string;
  title: string;
  bannerText: string | null;
  bannerImage: string | null;
  challengeLabel: string | null;
  challengeHeading: string | null;
  challengeText: string | null;
  challengeImage: string | null;
  noteText: string | null;
  solutionLabel: string | null;
  solutionHeading: string | null;
  solutionText: string | null;
  standardsText: string | null;
  ctaLabel: string | null;
  ctaHeading: string | null;
  ctaText: string | null;
  ctaImage: string | null;
  challenges: Challenge[];
  solutions: Solution[];
};

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

const pad = (n: number) => String(n).padStart(2, "0");
const openQuote = () => window.dispatchEvent(new Event("open-quote-popup"));

export default function IndustryDetail({ slug }: { slug: string }) {
  const [data, setData] = useState<Industry | null>(null);
  const [status, setStatus] = useState<"loading" | "ok" | "notfound" | "error">("loading");

  useEffect(() => {
    setStatus("loading");
    fetch(`${API}/api/industries/${slug}`)
      .then(async (r) => {
        if (r.status === 404) return setStatus("notfound");
        if (!r.ok) throw new Error("failed");
        setData(await r.json());
        setStatus("ok");
      })
      .catch(() => setStatus("error"));
  }, [slug]);

  if (status === "loading") {
    return <p className="bg-[#f5f6f7] px-6 pb-20 pt-48 text-center text-gray-500">Loading...</p>;
  }
  if (status === "notfound") {
    return <p className="bg-[#f5f6f7] px-6 pb-20 pt-48 text-center text-gray-700">Page nahi mila.</p>;
  }
  if (status === "error" || !data) {
    return (
      <p className="bg-[#f5f6f7] px-6 pb-20 pt-48 text-center text-red-600">
        Page load nahi hua. Backend chal raha hai ya nahi check karo.
      </p>
    );
  }

  return (
    <>
      <PageBanner
        title={data.title}
        text={data.bannerText ?? ""}
        image={data.bannerImage ?? "/banners/products-hero.png"}
      />

      {/* ===== The Challenge ===== */}
      <section className="bg-[#f5f6f7] px-5 py-12 md:px-12 md:py-20">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="relative h-[280px] w-full overflow-hidden rounded-2xl shadow-xl md:h-[360px] lg:h-[420px]">
            {data.challengeImage && (
              <Image
                src={data.challengeImage}
                alt={data.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            )}
          </div>

          <div>
            <p className="font-[family-name:var(--font-jakarta)] text-[10px] font-bold uppercase tracking-wide text-[#0e6a8c]">
              {data.challengeLabel}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-jakarta)] text-2xl font-bold leading-snug text-[#0b1a33] md:text-[28px]">
              {data.challengeHeading}
            </h2>
            <p className="mt-3 font-[family-name:var(--font-jakarta)] text-[12px] leading-relaxed text-gray-500">
              {data.challengeText}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4">
              {data.challenges.map((c, i) => (
                <div key={c.id} className="rounded-lg bg-white p-4 shadow-sm">
                  <div className="flex h-8 w-8 items-center justify-center rounded bg-[#eef3f6]">
                    {c.iconUrl && <Image src={c.iconUrl} alt="" width={16} height={16} />}
                  </div>
                  <p className="mt-3 font-[family-name:var(--font-jakarta)] text-[10px] text-gray-400">
                    {pad(i + 1)}
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-jakarta)] text-[12px] font-semibold text-[#0b1a33]">
                    {c.title}
                  </p>
                </div>
              ))}
            </div>

            {data.noteText && (
              <div className="mt-5 flex items-center gap-2 rounded-lg border border-[#cfe3ec] bg-[#e8f3f8] px-4 py-3 font-[family-name:var(--font-jakarta)] text-[12px] font-medium text-[#0b1a33]">
                <span className="text-[#0e6a8c]">ⓘ</span> {data.noteText}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ===== Systems & Products ===== */}
      <section className="bg-[#f5f6f7] px-5 pb-14 md:px-12 md:pb-20">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-[family-name:var(--font-jakarta)] text-[10px] font-bold uppercase tracking-wide text-[#0e6a8c]">
                {data.solutionLabel}
              </p>
              <h2 className="mt-1 font-[family-name:var(--font-jakarta)] text-2xl font-bold text-[#0b1a33] md:text-[28px]">
                {data.solutionHeading}
              </h2>
              <p className="mt-2 max-w-xl font-[family-name:var(--font-jakarta)] text-[12px] leading-relaxed text-gray-500">
                {data.solutionText}
              </p>
            </div>
            {data.standardsText && (
              <p className="font-[family-name:var(--font-jakarta)] text-[11px] font-semibold text-[#0e6a8c]">
                {data.standardsText} ✔
              </p>
            )}
          </div>

          <div className="mt-8 flex flex-col gap-6">
            {data.solutions.map((s, i) => (
              <div
                key={s.id}
                className="overflow-hidden rounded-xl bg-[#f1f2f4] shadow-md md:grid md:grid-cols-[44%_1fr]"
              >
                <div className="relative h-[220px] w-full md:h-full md:min-h-[200px]">
                  {s.imageUrl && (
                    <Image
                      src={s.imageUrl}
                      alt={s.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 44vw"
                      className="object-cover"
                    />
                  )}
                </div>
                <div className="px-6 py-6 md:px-8">
                  <p className="font-[family-name:var(--font-jakarta)] text-[10px] font-bold uppercase tracking-wide text-[#0e6a8c]">
                    {pad(i + 1)} — Solution
                  </p>
                  <h3 className="mt-2 text-[20px] font-bold text-[#0b1a33]">{s.title}</h3>
                  <p className="mt-2 font-[family-name:var(--font-jakarta)] text-[11px] leading-relaxed text-gray-500">
                    {s.description}
                  </p>

                  {s.tags && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {s.tags
                        .split(",")
                        .map((t) => t.trim())
                        .filter(Boolean)
                        .map((t) => (
                          <span
                            key={t}
                            className="rounded border border-gray-200 bg-white px-2 py-1 font-[family-name:var(--font-jakarta)] text-[9px] text-gray-600"
                          >
                            {t}
                          </span>
                        ))}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={openQuote}
                    className="mt-4 font-[family-name:var(--font-jakarta)] text-[11px] font-semibold uppercase text-[#0e6a8c] hover:underline"
                  >
                    Request Info →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="relative isolate flex min-h-[320px] items-center justify-center overflow-hidden px-5 py-16 text-center">
        {data.ctaImage && (
          <Image src={data.ctaImage} alt="" fill sizes="100vw" className="-z-20 object-cover" />
        )}
        <div className="absolute inset-0 -z-10 bg-[#0b1a33]/70" />

        <div className="mx-auto max-w-[620px]">
          <p className="font-[family-name:var(--font-jakarta)] text-[10px] font-bold uppercase tracking-wide text-[#6ec1e4]">
            {data.ctaLabel}
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-jakarta)] text-3xl font-bold leading-tight text-white md:text-[38px]">
            {data.ctaHeading}
          </h2>
          <p className="mt-4 font-[family-name:var(--font-jakarta)] text-[12px] text-white/80">
            {data.ctaText}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="rounded bg-white px-5 py-2.5 font-[family-name:var(--font-jakarta)] text-[12px] font-semibold text-[#0b1a33] transition hover:bg-gray-100"
            >
              Talk to an Expert →
            </Link>
            <button
              type="button"
              onClick={openQuote}
              className="rounded border border-white/50 px-5 py-2.5 font-[family-name:var(--font-jakarta)] text-[12px] font-semibold text-white transition hover:bg-white/10"
            >
              Request Information
            </button>
          </div>
        </div>
      </section>
    </>
  );
}