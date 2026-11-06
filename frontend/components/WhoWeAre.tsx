import Image from "next/image";
import Link from "next/link";

const points = ["Industry Expertise", "Quality-Focused Solutions", "Customer-Centric Support",];

export default function WhoWeAre() {
  return (
    <section className="bg-[#f5f6f7] px-5 py-12 md:px-12 md:py-16">
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 md:grid-cols-2 lg:gap-16">
        {/* Photo */}
        <div className="rounded-2xl bg-white/60 p-2 shadow-lg">
          <div className="relative aspect-square w-full overflow-hidden rounded-xl">
            <Image
              src="/about/who-we-are.jpg"
              alt="Engineer working on filtration unit"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Text */}
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-wide text-[#3B5998]">
            Who We Are
          </p>
          <h2 className="mt-3 font-Montserrat text-3xl font-extrabold leading-tight text-[#0b1a33] md:text-4xl lg:text-[44px]">
            Your Trusted Partner for Industrial Excellence.
          </h2>
          <p className="mt-5 max-w-xl font-Plus Jakarta Sans text-sm leading-relaxed text-gray-500 md:text-base">
            We believe every industrial challenge deserves a practical,and well-engineered solution.Our approach combines technical understanding,quality commitment and-focused service to deliver sulutions that meet real-world industrial requirements.							
          </p>

          <ul className="mt-6 flex flex-col gap-4">
            {points.map((p) => (
              <li
                key={p}
                className="flex items-center gap-3 font-[family-name:var(--font-jakarta)] text-[13px] font-semibold text-[#0b1a33]"
              >
                <Image src="/about/check.png" alt="" width={16} height={16} />
                {p}
              </li>
            ))}
          </ul>

          <Link
            href="/about"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#3B5998] px-6 py-3 font-[family-name:var(--font-jakarta)] text-[13px] font-semibold text-white shadow-md transition hover:bg-[#2f4a82]"
          >
            Discover Our Solutions <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}