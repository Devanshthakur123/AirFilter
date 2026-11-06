import Image from "next/image";
import Link from "next/link";

const products = [
  { title: "Industrial Gas Filters", image: "/products/equipment.png", href: "/products" },
  { title: "Compressed Air Filters", image: "/products/monitoring.png", href: "/products" },
  { title: "Gas Filter Housings", image: "/products/media.png", href: "/products" },
  { title: "Industrial Dust Collectors", image: "/products/filters.png", href: "/products" },
  { title: "HVAC Air Filters", image: "/products/accessories.png", href: "/products" },
  { title: "Replacement Filter Cartridges", image: "/products/replacement-parts.png", href: "/products" },
];

export default function ProductCenter() {
  return (
    <section className="bg-[#1f1f1f] px-5 py-12 md:px-12 md:py-16">
      <div className="mx-auto max-w-[1200px]">
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-3xl font-extrabold uppercase text-white md:text-4xl lg:text-[40px]">
            Our Filtration Products
          </h2>
          <div className="mx-auto mt-4 h-[3px] w-16 bg-white" />
        </div>

        {/* Cards */}
        <div className="mt-20 grid gap-x-8 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((item) => (
            <div
              key={item.title}
              className="relative h-[130px] rounded-lg bg-gradient-to-b from-[#2b2b2b] to-[#1a1a1a]"
            >
              {/* Product image: card se upar nikalta hai */}
              <div className="absolute -top-12 right-0 h-[140px] w-[55%]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 50vw, 20vw"
                  className="object-contain object-right-top"
                />
              </div>

              {/* Text */}
              <div className="relative flex h-full flex-col justify-center gap-4 px-4">
                <h3 className="text-[14px] font-bold text-white">
                  {item.title}
                </h3>
                <Link
                  href={item.href}
                  className="w-fit rounded-full  border border-white/70 px-3 py-1 font-Montserrat text-[11px] font-medium text-white transition hover:bg-white hover:text-black"
                >
                  View Product
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}