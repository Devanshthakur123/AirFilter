"use client";

import Image from "next/image";
import { useState } from "react";

const industries = [
  "Pharmaceutical",
  "Healthcare",
  "Electronics",
  "Industrial/Transportation",
  "Commercial/Residential",
  "Water/Wastewater",
  "Metals & Mining",
];

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

// Yahan apna asli phone/email likho
const PHONE = "+91 9743877433";
const EMAIL = "thinkboticm@gmail.com";

// Map label me jo address dikhana hai
const ADDRESS = "760 Market Street, San Francisco, CA 94102";

const label =
  "mb-1 block text-[10px] font-semibold uppercase tracking-wide text-gray-500";
const field =
  "w-full rounded-md border border-gray-200 bg-[#f1f2f4] px-3 py-2 text-[13px] text-black outline-none focus:border-[#3B5998]";

export default function ContactSection() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("loading");
    try {
      const res = await fetch(`${API}/api/quotes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="bg-[#f5f6f7] px-5 py-12 md:px-12 md:py-16">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left */}
          <div>
            <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-wide text-[#0b1a33]">
              <span className="text-[#3B5998]">🎧</span> Support
            </p>
            <div className="mt-3 h-px w-full bg-gray-300" />

            <h2 className="mt-8 text-4xl font-extrabold leading-tight text-[#0b1a33] md:text-5xl">
              Let&apos;s Build Something Better Together.
            </h2>
            <p className="mt-5 max-w-sm font-[family-name:var(--font-jakarta)] text-[14px] leading-relaxed text-gray-600">
              Expert assistance for your industrial automation and engineering
              requirements.
            </p>

            <p className="mt-10 text-[12px] font-bold uppercase tracking-wide text-[#0b1a33]">
              Get Support
            </p>
            <ul className="mt-5 flex flex-col gap-4 font-[family-name:var(--font-jakarta)] text-[13px] text-[#0b1a33]">
              <li className="flex items-center gap-3">
                <a
                  href={`tel:${PHONE.replace(/\s/g, "")}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3B5998] text-white"
                >
                  📞
                </a>
                {PHONE}
              </li>
              <li className="flex items-center gap-3">
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3B5998] text-white"
                >
                  ✉
                </a>
                {EMAIL}
              </li>
            </ul>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="h-fit rounded-lg bg-white p-6 shadow-xl">
            <div className="mb-4">
              <label className={label}>Name</label>
              <input name="name" required className={field} />
            </div>

            <div className="mb-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className={label}>Email</label>
                <input name="email" type="email" required className={field} />
              </div>
              <div>
                <label className={label}>Phone</label>
                <input name="phone" type="tel" className={field} />
              </div>
            </div>

            <div className="mb-4">
              <label className={label}>Industry</label>
              <select name="industry" defaultValue="Pharmaceutical" className={field}>
                {industries.map((i) => (
                  <option key={i}>{i}</option>
                ))}
              </select>
            </div>

            <div className="mb-5">
              <label className={label}>Requirement</label>
              <textarea name="requirement" rows={5} required className={field} />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full rounded-md bg-[#3B5998] py-3 font-[family-name:var(--font-jakarta)] text-[12px] font-bold text-white transition hover:bg-[#2f4a82] disabled:opacity-60"
            >
              {status === "loading" ? "Sending..." : "Submit Request"}
            </button>

            {status === "success" && (
              <p className="mt-3 text-center text-[12px] text-green-600">
                Thank you! We will contact you soon.
              </p>
            )}
            {status === "error" && (
              <p className="mt-3 text-center text-[12px] text-red-600">
                Something went wrong. Please try again.
              </p>
            )}
            <p className="mt-3 text-center text-[10px] text-gray-500">
              Your technical requirements are handled confidentially.
            </p>
          </form>
        </div>

        {/* Map */}
        <div className="relative mt-12 h-[260px] w-full overflow-hidden rounded-lg md:h-[320px] lg:h-[360px]">
          <Image
            src="/contact/map.png"
            alt="Office location map"
            fill
            sizes="(max-width: 1200px) 100vw, 1200px"
            className="object-cover object-center"
          />

          {/* Map pin */}
          <div className="absolute left-[23%] top-[42%] -translate-x-1/2 -translate-y-full text-3xl">
            📍
          </div>

          {/* Address label */}
          <span className="absolute left-[50%] top-[36%] -translate-x-1/2 rounded bg-black/80 px-2 py-1 text-[10px] font-semibold text-white">
            {ADDRESS}
          </span>
        </div>
      </div>
    </section>
  );
}