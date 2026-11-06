"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Review = {
  id: number;
  name: string;
  imageUrl: string | null;
  rating: number | null;
  message: string;
};

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

// Kitni der baad (milliseconds) next card aaye. 3000 = 3 second
const AUTO_DELAY = 3000;

export default function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [paused, setPaused] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Backend se reviews lao
  useEffect(() => {
    fetch(`${API}/api/reviews`)
      .then((r) => {
        if (!r.ok) throw new Error("failed");
        return r.json();
      })
      .then((data: Review[]) => setReviews(data))
      .catch(() => setReviews([]))
      .finally(() => setLoaded(true));
  }, []);

  const getStep = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return 360;
    const card = el.querySelector<HTMLElement>("[data-card]");
    return card ? card.offsetWidth + 32 : 360;
  }, []);

  const scroll = useCallback(
    (direction: "left" | "right") => {
      const el = scrollRef.current;
      if (!el) return;
      const step = getStep();
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 10;
      const atStart = el.scrollLeft <= 10;

      if (direction === "right" && atEnd) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else if (direction === "left" && atStart) {
        el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
      } else {
        el.scrollBy({ left: direction === "left" ? -step : step, behavior: "smooth" });
      }
    },
    [getStep]
  );

  // Automatic rotate
  useEffect(() => {
    if (paused || reviews.length < 2) return;
    const timer = setInterval(() => scroll("right"), AUTO_DELAY);
    return () => clearInterval(timer);
  }, [paused, scroll, reviews.length]);

  // Reviews nahi hain ya backend band hai to section chhupa do
  if (loaded && reviews.length === 0) return null;

  return (
    <section className="bg-[#3352b8] px-5 py-12 md:px-12 md:py-16">
      <div className="mx-auto max-w-[1200px]">
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl lg:text-[40px]">
            Trusted By Industry Professionals
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-[family-name:var(--font-jakarta)] text-sm leading-relaxed text-white/90 md:text-base">
            We aim to build lasting customer relationships through reliable filtration solutions, responsive technical support, and a commitment to meeting the evolving needs of industrial operations across diverse sectors.															
          </p>
        </div>

        {!loaded && <p className="mt-10 text-center text-white/80">Loading...</p>}

        {/* Slider */}
        {reviews.length > 0 && (
          <div
            className="relative mt-10"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
            onTouchEnd={() => setTimeout(() => setPaused(false), 4000)}
          >
            <div
              ref={scrollRef}
              className="flex snap-x snap-mandatory gap-8 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {reviews.map((r) => {
                const stars = Math.min(5, Math.max(0, r.rating ?? 5));
                return (
                  <div
                    key={r.id}
                    data-card
                    className="w-full shrink-0 snap-start rounded-2xl bg-white p-6 shadow-md md:w-[calc((100%-32px)/2)] lg:w-[calc((100%-64px)/3)]"
                  >
                    {/* Profile */}
                    <div className="flex items-center gap-3">
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-gray-200">
                        {r.imageUrl && (
                          <Image
                            src={r.imageUrl}
                            alt={r.name}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        )}
                      </div>
                      <div>
                        <h3 className="text-[17px] font-semibold leading-tight text-black">
                          {r.name}
                        </h3>
                        <p className="mt-1 flex items-center gap-1 font-[family-name:var(--font-jakarta)] text-[10px] text-[#3B5998]">
                          <span className="flex h-3 w-3 items-center justify-center rounded-full bg-[#3B5998] text-[7px] text-white">
                            ✓
                          </span>
                          Verified Purchase
                        </p>
                      </div>
                    </div>

                    {/* Stars */}
                    <div className="mt-4 text-[18px] leading-none tracking-wide">
                      <span className="text-[#fbbf24]">{"★".repeat(stars)}</span>
                      <span className="text-gray-300">{"★".repeat(5 - stars)}</span>
                    </div>

                    {/* Review text */}
                    <p className="mt-4 font-[family-name:var(--font-jakarta)] text-[13px] leading-relaxed text-gray-700">
                      {r.message}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Arrow buttons */}
            {reviews.length > 3 && (
              <div className="mt-6 flex justify-center gap-3">
                <button
                  onClick={() => scroll("left")}
                  aria-label="Previous reviews"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg text-[#3352b8] shadow transition hover:bg-gray-100"
                >
                  ←
                </button>
                <button
                  onClick={() => scroll("right")}
                  aria-label="Next reviews"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg text-[#3352b8] shadow transition hover:bg-gray-100"
                >
                  →
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}