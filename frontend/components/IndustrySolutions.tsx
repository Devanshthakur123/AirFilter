import Image from "next/image";
import Link from "next/link";

const industries = [
  {
    title: "Industrial/Transportation",
    image: "/industry/image1.png",
    icon: "/icons/aeroplane.png",
    href: "/industry/transportation",
  },
  {
    title: "Commercial/Residential",
    image: "/industry/image2.png",
    icon: "/icons/resendital.png",
    href: "/industry/commercial",
  },
  {
    title: "Electronics",
    image: "/industry/image3.jpg",
    icon: "/icons/data-center.png",
    href: "/industry/electronics",
  },
  {
    title: "Water/Wastewater",
    image: "/industry/image4.jpg",
    icon: "/icons/school.png",
    href: "/industry/water",
  },
  {
    title: "Healthcare",
    image: "/industry/image5.jpg",
    icon: "/icons/hospital.png",
    href: "/industry/healthcare",
  },
  {
    title: "Metals & Mining",
    image: "/industry/image6.jpg",
    icon: "/icons/bending.png",
    href: "/industry/mining",
  },
];

export default function IndustrySolutions() {
  return (
    <section className="bg-[#f3f3f3] px-5 py-12 md:px-12 md:py-16">
      <div className="mx-auto max-w-[1200px]">
        {/* Heading */}
        <div className="text-center">
          <p className="text-[12px] font-semibold uppercase tracking-wide text-[#3B5998]">
            Industry Solutions
          </p>
          <h2 className="mt-2 text-2xl font-Montserrat font-extrabold uppercase text-black sm:text-3xl md:text-4xl lg:text-[40px]">
            Solutions designed for your environment
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-Plus Jakarta Sans text-sm leading-relaxed text-gray-500 md:text-base">
            Every industry has unique air quality challenges. We deliver
            filtration solutions that ensure performance, compliance, and
            protection where it matters most.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {industries.map((item) => (
            <div
              key={item.title}
              className="overflow-hidden rounded-lg bg-white shadow-sm"
            >
              {/* Photo + round icon */}
              <div className="relative h-[180px] w-full md:h-[200px]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute bottom-0 left-4 flex h-10 w-10 translate-y-1/2 items-center justify-center rounded-full bg-[#3B5998]">
                  <Image src={item.icon} alt="" width={20} height={20} />
                </div>
              </div>

              {/* Text */}
              <div className="px-4 pb-5 pt-8">
                <h3 className="text-[12px] font-bold  font-Montserrat uppercase text-black">
                  {item.title}
                </h3>
                <p className="mt-3 font-Plus Jakarta Sans text-[13px] leading-relaxed text-gray-600">
                  With advanced filtration technology and engineering
                  expertise, we develop reliable solutions.
                </p>
                <Link
                  href={item.href}
                  className="mt-4 inline-flex items-center gap-2 font-[family-name:var(--font-jakarta)] text-[11px] font-bold text-[#3B5998]"
                >
                  View Solution <span>→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}