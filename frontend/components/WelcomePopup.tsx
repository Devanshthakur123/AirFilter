"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Inter, Montserrat } from "next/font/google";

const inter = Inter({ subsets: ["latin"], weight: ["600"] });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["700"] });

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

const label = `${inter.className} mb-1 block text-[10px] font-semibold uppercase tracking-wide text-gray-500`;
const field =
  "w-full rounded-md border border-gray-200 bg-[#f1f2f4] px-3 py-2 text-[13px] text-black outline-none focus:border-[#3B5998]";

export default function WelcomePopup() {
  const [show, setShow] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  // Page khulne (ya refresh) ke 1 second baad popup dikhao
  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Navbar ke "Free Quote" button se popup kholo
  useEffect(() => {
    const openPopup = () => {
      setStatus("idle");
      setShow(true);
    };
    window.addEventListener("open-quote-popup", openPopup);
    return () => window.removeEventListener("open-quote-popup", openPopup);
  }, []);

  // Popup khula ho to background scroll band
  useEffect(() => {
    document.body.style.overflow = show ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [show]);

  // Popup band karne ka function
  function closePopup() {
    setShow(false);
  }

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
      setTimeout(closePopup, 2000);
    } catch {
      setStatus("error");
    }
  }

  if (!show) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4"
      onClick={closePopup}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-[420px] overflow-y-auto rounded-xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
       <button
          onClick={closePopup}
          aria-label="Close"
          className="absolute right-4 top-4 transition hover:opacity-70"
         >
         <Image src="/close.png" alt="" width={14} height={14} />
        </button>

        <h2 className="mb-5 text-center text-[20px]  font-Montserrat font-bold text-[#0b1a33]">
          Request Product Information
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className={label}>Name</label>
            <input name="name" required className={field} />
          </div>

          <div className="mb-3 grid grid-cols-2 gap-3">
            <div>
              <label className={label}>Email</label>
              <input name="email" type="email" required className={field} />
            </div>
            <div>
              <label className={label}>Phone</label>
              <input name="phone" type="tel" className={field} />
            </div>
          </div>

          <div className="mb-3">
            <label className={label}>Industry</label>
            <select name="industry" defaultValue="Pharmaceutical" className={field}>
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
            className={`${montserrat.className} w-full rounded-md bg-[#3B5998] py-3 text-[12px] font-bold text-white transition hover:bg-[#2f4a82] disabled:opacity-60`}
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
    </div>
  );
}