"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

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
};

type FilterKey = "productType" | "application" | "filterClass" | "features";

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";
const PAGE_SIZE = 12;

const emptyFilters: Record<FilterKey, string[]> = {
  productType: [],
  application: [],
  filterClass: [],
  features: [],
};

function splitFeatures(f: string | null) {
  return f ? f.split(",").map((s) => s.trim()).filter(Boolean) : [];
}

function unique(values: (string | null | undefined)[]) {
  return Array.from(new Set(values.filter((v): v is string => !!v)));
}

// Pagination ke numbers (5 se zyada pages ho to "…" dikhata hai)
function getPages(current: number, total: number): (number | string)[] {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 3) return [1, 2, 3, 4, 5, "…"];
  if (current >= total - 2) return ["…", total - 4, total - 3, total - 2, total - 1, total];
  return ["…", current - 1, current, current + 1, "…"];
}

export default function ProductsCatalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(emptyFilters);
  const [page, setPage] = useState(1);

  // Backend se products lao
  useEffect(() => {
    fetch(`${API}/api/products`)
      .then((r) => {
        if (!r.ok) throw new Error("failed");
        return r.json();
      })
      .then((data: Product[]) => setProducts(data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  // Filter ke options data se apne aap bante hain
  const options = useMemo(
    () => ({
      productType: unique(products.map((p) => p.productType)),
      application: unique(products.map((p) => p.application)),
      filterClass: unique(products.map((p) => p.filterClass)),
      features: unique(products.flatMap((p) => splitFeatures(p.features))),
    }),
    [products]
  );

  // Search + filters lagao
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (q && !`${p.name} ${p.description ?? ""} ${p.category ?? ""}`.toLowerCase().includes(q)) {
        return false;
      }
      if (filters.productType.length && !filters.productType.includes(p.productType ?? "")) return false;
      if (filters.application.length && !filters.application.includes(p.application ?? "")) return false;
      if (filters.filterClass.length && !filters.filterClass.includes(p.filterClass ?? "")) return false;
      if (filters.features.length) {
        const pf = splitFeatures(p.features);
        if (!filters.features.some((f) => pf.includes(f))) return false;
      }
      return true;
    });
  }, [products, search, filters]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE;
  const visible = filtered.slice(start, start + PAGE_SIZE);

  function toggle(key: FilterKey, value: string) {
    setFilters((f) => ({
      ...f,
      [key]: f[key].includes(value) ? f[key].filter((v) => v !== value) : [...f[key], value],
    }));
    setPage(1);
  }

  function clearFilters() {
    setFilters(emptyFilters);
    setSearch("");
    setPage(1);
  }

  const groupTitle = "mb-3 mt-6 text-[11px] font-bold uppercase tracking-wide text-[#0b1a33]";

  function CheckGroup({ title, k }: { title: string; k: FilterKey }) {
    if (!options[k].length) return null;
    return (
      <div>
        <h4 className={groupTitle}>{title}</h4>
        <ul className="flex flex-col gap-3">
          {options[k].map((o) => (
            <li key={o}>
              <label className="flex cursor-pointer items-start gap-2 font-[family-name:var(--font-jakarta)] text-[12px] text-gray-600">
                <input
                  type="checkbox"
                  checked={filters[k].includes(o)}
                  onChange={() => toggle(k, o)}
                  className="mt-[2px] h-3.5 w-3.5 accent-[#3B5998]"
                />
                {o}
              </label>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <section className="bg-[#f5f6f7] px-5 py-12 md:px-12 md:py-16">
      <div className="mx-auto max-w-[1200px]">
        {/* Heading + search */}
        <div className="flex flex-col gap-4 border-b border-gray-200 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl  font-Plus Jakarta Sans font-extrabold uppercase text-[#0b1a33] md:text-3xl">
              EXPLORE OUR FILTRATION PRODUCTS
            </h2>
            <p className="mt-1 font-[family-name:var(--font-jakarta)] text-[12px] text-gray-500">
              Showing {visible.length} of {filtered.length} products
            </p>
          </div>
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search products..."
            className="w-full rounded-md border border-gray-200 bg-white px-4 py-2 text-[13px] text-[#0b1a33] outline-none focus:border-[#3B5998] md:w-[260px]"
          />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[230px_1fr]">
          {/* Sidebar */}
          <aside className="h-fit rounded-lg bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <span className="text-[13px] font-Plus Jakarta Sans font-semibold text-[#0b1a33]">Filter Systems</span>
              <button onClick={clearFilters} className="text-[10px] font-semibold text-[#0e6a8c]">
                Clear Filters
              </button>
            </div>

            <CheckGroup title="Product Type" k="productType" />
            <CheckGroup title="Application" k="application" />

            {options.filterClass.length > 0 && (
              <div>
                <h4 className={groupTitle}>Filter Class</h4>
                <div className="flex flex-wrap gap-2">
                  {options.filterClass.map((c) => (
                    <button
                      key={c}
                      onClick={() => toggle("filterClass", c)}
                      className={`rounded px-2 py-1 text-[10px] font-semibold ${
                        filters.filterClass.includes(c)
                          ? "bg-[#0e6a8c] text-white"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <CheckGroup title="Features" k="features" />
          </aside>

          {/* Products */}
          <div>
            {loading && <p className="text-gray-500">Loading products...</p>}
            {error && (
              <p className="text-red-600">Products load nahi hue. Backend chal raha hai ya nahi check karo.</p>
            )}
            {!loading && !error && filtered.length === 0 && (
              <p className="text-gray-500">Koi product nahi mila.</p>
            )}

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((p) => (
                <div key={p.id} className="flex flex-col rounded-lg bg-white p-4 shadow-sm">
                  <div className="relative h-[170px] w-full">
                    {p.imageUrl && (
                      <Image
                        src={p.imageUrl}
                        alt={p.name}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-contain"
                      />
                    )}
                  </div>

                  <p className="mt-4 text-[10px] font-bold uppercase text-[#0e6a8c]">{p.category}</p>
                  <h3 className="mt-1 text-[15px] font-semibold leading-snug text-[#0b1a33]">{p.name}</h3>
                  <p className="mt-2 line-clamp-2 border-b border-gray-100 pb-3 font-[family-name:var(--font-jakarta)] text-[11px] leading-relaxed text-gray-500">
                    {p.description}
                  </p>

                  <Link
                    href={`/products/${p.id}`}
                    className="mt-4 block rounded-full bg-[#3B5998] py-2 text-center text-[12px] font-semibold text-white transition hover:bg-[#2f4a82]"
                  >
                    View More +
                  </Link>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {filtered.length > 0 && (
              <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-6 md:flex-row">
                <p className="font-[family-name:var(--font-jakarta)] text-[12px] text-gray-500">
                  Showing {start + 1}–{Math.min(start + PAGE_SIZE, filtered.length)} of {filtered.length} products
                </p>

                <div className="flex flex-wrap items-center gap-2 text-[12px]">
                  <button
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                    className="rounded border border-gray-200 bg-white px-3 py-1.5 text-[#0b1a33] disabled:text-gray-400"
                  >
                    ← Previous
                  </button>

                  {getPages(page, totalPages).map((n, i) =>
                    typeof n === "string" ? (
                      <span key={`dots-${i}`} className="px-1 text-gray-400">
                        {n}
                      </span>
                    ) : (
                      <button
                        key={n}
                        onClick={() => setPage(n)}
                        className={`h-8 w-8 rounded border ${
                          page === n
                            ? "border-[#3B5998] bg-[#3B5998] text-white"
                            : "border-gray-200 bg-white text-[#0b1a33]"
                        }`}
                      >
                        {n}
                      </button>
                    )
                  )}

                  <button
                    disabled={page === totalPages}
                    onClick={() => setPage(page + 1)}
                    className="rounded border border-gray-200 bg-white px-3 py-1.5 text-[#0b1a33] disabled:text-gray-400"
                  >
                    Next →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}