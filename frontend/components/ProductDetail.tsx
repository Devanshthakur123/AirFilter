"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type Spec = {
  id: number;
  specType: string;
  label: string;
  detail: string | null;
  standard: string | null;
};

type Product = {
  id: number;
  name: string;
  category: string | null;
  productType: string | null;
  application: string | null;
  filterClass: string | null;
  features: string | null;
  imageUrl: string | null;
  description: string | null;
  modelNumber: string | null;
  gallery: string | null;
  brochureUrl: string | null;
  certification: string | null;
  specs: Spec[];
};

type KeySpec = { id: number; label: string; detail: string | null };

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export default function ProductDetail({ id }: { id: string }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [all, setAll] = useState<Product[]>([]);
  const [status, setStatus] = useState<"loading" | "ok" | "notfound" | "error">("loading");
  const [active, setActive] = useState(0);

  useEffect(() => {
    setStatus("loading");
    setActive(0);
    Promise.all([
      fetch(`${API}/api/products/${id}`),
      fetch(`${API}/api/products`),
    ])
      .then(async ([one, list]) => {
        if (one.status === 404) return setStatus("notfound");
        if (!one.ok || !list.ok) throw new Error("failed");
        setProduct(await one.json());
        setAll(await list.json());
        setStatus("ok");
      })
      .catch(() => setStatus("error"));
  }, [id]);

  if (status === "loading") {
    return <p className="bg-[#f5f6f7] px-6 pb-20 pt-48 text-gray-500">Loading...</p>;
  }
  if (status === "notfound") {
    return <p className="bg-[#f5f6f7] px-6 pb-20 pt-48 text-gray-700">Product nahi mila.</p>;
  }
  if (status === "error" || !product) {
    return (
      <p className="bg-[#f5f6f7] px-6 pb-20 pt-48 text-red-600">
        Product load nahi hua. Backend chal raha hai ya nahi check karo.
      </p>
    );
  }

  // ===== Gallery images =====
  const images = product.gallery
    ? product.gallery.split(",").map((s) => s.trim()).filter(Boolean)
    : product.imageUrl
    ? [product.imageUrl]
    : [];

  // ===== Key specs: DB mein KEY specs hon to wahi, warna product ke fields se auto =====
  const savedKey: KeySpec[] = product.specs
    .filter((s) => s.specType === "KEY")
    .map((s) => ({ id: s.id, label: s.label, detail: s.detail }));

  const autoKey: KeySpec[] = [
    { label: "Filtration Class", detail: product.filterClass },
    { label: "Product Type", detail: product.productType },
    { label: "Application", detail: product.application },
    { label: "Features", detail: product.features },
  ]
    .filter((s) => s.detail)
    .map((s, i) => ({ id: i, ...s }));

  const keySpecs = savedKey.length > 0 ? savedKey : autoKey;
  const techSpecs = product.specs.filter((s) => s.specType === "TECH");

  // ===== Related: pehle alag-alag category ke products, phir baaki, max 3 =====
  const others = all.filter((p) => p.id !== product.id);
  const seen = new Set<string | null>([product.category]);
  const diverse: Product[] = [];
  for (const p of others) {
    if (!seen.has(p.category)) {
      seen.add(p.category);
      diverse.push(p);
    }
  }
  const rest = others.filter((p) => !diverse.includes(p));
  const related = [...diverse, ...rest].slice(0, 3);

  return (
    <>
      {/* ===== Product Detail ===== */}
      <section className="bg-[#f5f6f7] px-5 pb-12 pt-40 md:px-12 md:pb-16 md:pt-48">
        <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Gallery */}
          <div>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white shadow-sm">
              {images[active] && (
                <Image
                  src={images[active]}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              )}
              {product.modelNumber && (
                <span className="absolute left-3 top-3 rounded bg-black/80 px-2 py-1 text-[10px] font-semibold text-white">
                  Model: {product.modelNumber}
                </span>
              )}
              <span className="absolute bottom-3 right-3 rounded bg-white/90 px-3 py-1.5 text-[10px] font-semibold text-[#0b1a33] shadow">
                🔍 Click to zoom high-res view
              </span>
            </div>

            {images.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-3">
                {images.map((src, i) => (
                  <button
                    key={src}
                    onClick={() => setActive(i)}
                    className={`relative aspect-[4/3] overflow-hidden rounded-lg border-2 bg-white ${
                      active === i ? "border-[#3B5998]" : "border-transparent"
                    }`}
                  >
                    <Image src={src} alt="" fill sizes="120px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <p className="text-[11px] font-bold  font-Plus Jakarta Sans uppercase tracking-wide text-[#0e6a8c]">
              {product.category}
            </p>
            <h1 className="mt-2 text-3xl font-Montserrat font-extrabold text-[#0b1a33] md:text-[34px]">
              {product.name}
            </h1>
            <p className="mt-4 font-Plus Jakarta Sans text-[14px] leading-relaxed text-gray-600">
              {product.description}
            </p>

            {keySpecs.length > 0 && (
              <div className="mt-6 rounded-xl border border-gray-200 bg-white/70 px-5 py-2">
                {keySpecs.map((s, i) => (
                  <div
                    key={s.id}
                    className={`flex items-center justify-between gap-4 py-3 font-Plus Jakarta Sans text-[12px] ${
                      i !== keySpecs.length - 1 ? "border-b border-gray-100" : ""
                    }`}
                  >
                    <span className="text-gray-500">{s.label}</span>
                    <span className="text-right font-semibold text-[#0b1a33]">{s.detail}</span>
                  </div>
                ))}
              </div>
            )}

            <a
              href="#contact"
              className="mt-6 block rounded-md bg-[#3B5998] py-3.5 text-center text-[13px] font-bold text-white transition hover:bg-[#2f4a82]"
            >
              Request Product Information
            </a>

            {product.certification && (
              <p className="mt-3 flex items-center gap-2 font-Plus Jakarta Sans text-[11px] text-gray-500">
                <span className="text-[#3B5998]">✔</span> {product.certification}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ===== Technical Specifications ===== */}
      {techSpecs.length > 0 && (
        <section className="bg-[#f5f6f7] px-5 pb-12 md:px-12 md:pb-16">
          <div className="mx-auto max-w-[1200px]">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wide text-[#0e6a8c]">
                  Data Sheet
                </p>
                <h2 className="mt-1 text-2xl font-extrabold text-[#0b1a33] md:text-3xl">
                  Technical Specifications
                </h2>
              </div>
              {product.brochureUrl && (
                <a
                  href={product.brochureUrl}
                  download
                  className="w-fit rounded-md bg-[#3B5998] px-5 py-3 text-[12px] font-semibold text-white transition hover:bg-[#2f4a82]"
                >
                  ⬇ Download Brochure
                </a>
              )}
            </div>

            <div className="mt-6 overflow-x-auto rounded-xl bg-white shadow-sm">
              <table className="w-full min-w-[640px] text-left font-[family-name:var(--font-jakarta)] text-[12px]">
                <thead className="bg-[#eceef1] text-[11px] font-semibold text-[#0b1a33]">
                  <tr>
                    <th className="px-6 py-3">Parameter</th>
                    <th className="px-6 py-3">Specification Details</th>
                    <th className="px-6 py-3">Testing Standard</th>
                  </tr>
                </thead>
                <tbody>
                  {techSpecs.map((s) => (
                    <tr key={s.id} className="border-t border-gray-100">
                      <td className="px-6 py-3.5 font-semibold text-[#0b1a33]">{s.label}</td>
                      <td className="px-6 py-3.5 text-gray-500">{s.detail}</td>
                      <td className="px-6 py-3.5 text-gray-500">{s.standard}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* ===== Related Products ===== */}
      {related.length > 0 && (
        <section className="bg-[#f5f6f7] px-5 pb-16 md:px-12 md:pb-20">
          <div className="mx-auto max-w-[1200px]">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wide text-[#0e6a8c]">
                  Complementary Systems
                </p>
                <h2 className="mt-1 text-2xl font-extrabold text-[#0b1a33] md:text-3xl">
                  Related Filtration Products
                </h2>
              </div>
              <p className="max-w-sm font-[family-name:var(--font-jakarta)] text-[12px] leading-relaxed text-gray-500">
                Explore our full catalog of high-efficiency particulate and molecular air
                purification solutions.
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <Link
                  key={p.id}
                  href={`/products/${p.id}`}
                  className="group overflow-hidden rounded-lg bg-white shadow-sm transition hover:shadow-lg"
                >
                  <div className="relative h-[190px] w-full bg-gray-100">
                    {p.imageUrl && (
                      <Image
                        src={p.imageUrl}
                        alt={p.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition duration-300 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="px-5 pb-5 pt-4">
                    <p className="text-[9px] font-bold uppercase text-[#0e6a8c]">{p.category}</p>
                    <h3 className="mt-2 text-[15px] font-semibold text-[#0b1a33]">{p.name}</h3>
                    <p className="mt-3 text-[11px] font-semibold text-[#3B5998]">View Details →</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}