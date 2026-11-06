import Image from "next/image";
import Link from "next/link";

const posts = [
  {
    category: "Technology",
    title: "Understanding Industrial Gas Filtration and Its Importance in Modern Manufacturing",
    date: "August 2026",
    read: "4 min read",
    image: "/blog/blog1.jpg",
    href: "/blog/select-right-air-filter",
  },
  {
    category: "Industry",
    title: "How Advanced Air Filtration Improves Efficiency Across Chemical and Power Industries",
    date: "August 2026",
    read: "5 min read",
    image: "/blog/blog2.jpg",
    href: "/blog/air-quality-pharmaceutical",
  },
  {
    category: "Engineering",
    title: "Choosing the Right Industrial Filter for Reliable Performance and Long-Term Equipment Protection",
    date: "July 2026",
    read: "7 min read",
    image: "/blog/blog3.jpg",
    href: "/blog/hepa-vs-ulpa",
  },
];

export default function BlogPreview() {
  return (
    <section className="bg-[#f5f6f7] px-5 py-12 md:px-12 md:py-16">
      <div className="mx-auto max-w-[1200px]">
        {/* Heading */}
        <div className="text-center">
          <p className="text-[12px] font-semibold uppercase tracking-wide text-[#3B5998]">
            Insights &amp; Knowledge
          </p>
          <h2 className="mt-2 text-2xl font-Montserrat font-extrabold uppercase text-black sm:text-3xl md:text-4xl lg:text-[40px]">
            Blogs &amp; Industry Insights
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-[family-name:var(--font-jakarta)] text-sm leading-relaxed text-gray-500 md:text-base">
            Explore expert insights, filtration technologies, industry trends, and practical guidance to support cleaner processes and reliable industrial operations.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {posts.map((post) => (
            <Link
              key={post.title}
              href={post.href}
              className="group overflow-hidden rounded-lg border border-gray-200 bg-white transition hover:shadow-lg"
            >
              <div className="relative h-[180px] w-full md:h-[200px]">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
              </div>

              <div className="px-5 pb-6 pt-4">
                <p className="text-[10px] font-bold uppercase tracking-wide text-[#0e6a8c]">
                  {post.category}
                </p>
                <h3 className="mt-3 text-[15px] font-semibold leading-snug text-[#0b1a33]">
                  {post.title}
                </h3>
                <p className="mt-4 font-[family-name:var(--font-jakarta)] text-[11px] text-gray-500">
                  {post.date} <span className="mx-1">·</span> {post.read}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Button */}
        <div className="mt-10 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-md bg-[#3B5998] px-6 py-3 font-[family-name:var(--font-jakarta)] text-[13px] font-semibold text-white shadow-md transition hover:bg-[#2f4a82]"
          >
            Learn More <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}