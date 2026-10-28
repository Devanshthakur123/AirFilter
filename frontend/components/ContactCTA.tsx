"use client";

import Link from "next/link";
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

const label =
  "mb-1 block text-[10px] font-semibold uppercase tracking-wide text-gray-500";
const field =
  "w-full rounded-md border border-gray-200 bg-[#f1f2f4] px-3 py-2 text-[13px] text-black outline-none focus:border-[#3B5998]";

export default function ContactCTA() {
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
    <section id="contact" className="bg-[#3a3a3a] px-5 py-12 md:px-12 md:py-16 lg:px-[4.7vw]">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-[4vw]">
        {/* Left text */}
        <div>
          <h2 className="text-3xl font-extrabold uppercase leading-tight text-white md:text-4xl lg:max-w-[30vw] lg:text-[2.8vw]">
            Let&apos;s engineer a cleaner environment.
          </h2>
          <p className="mt-6 max-w-md font-[family-name:var(--font-jakarta)] text-sm leading-relaxed text-white/80">
            Tell us about your application and our technical team will help
            identify the right filtration or purification solution.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-md bg-[#3B5998] px-6 py-3 font-[family-name:var(--font-jakarta)] text-[12px] font-semibold text-white hover:bg-[#2f4a82]"
            >
              Talk to an Expert
            </Link>
            <Link
              href="/quote"
              className="rounded-md border border-white/40 px-6 py-3 font-[family-name:var(--font-jakarta)] text-[12px] font-semibold text-white hover:bg-white hover:text-black"
            >
              Request a Quote
            </Link>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="rounded-lg bg-white p-6 shadow-xl">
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
            <select name="industry" className={field} defaultValue="Pharmaceutical">
              {industries.map((i) => (
                <option key={i}>{i}</option>
              ))}
            </select>
          </div>

          <div className="mb-5">
            <label className={label}>Requirement</label>
            <textarea name="requirement" rows={4} required className={field} />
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
    </section>
  );
}