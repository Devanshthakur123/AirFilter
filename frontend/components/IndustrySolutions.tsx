import Image from "next/image";
import Link from "next/link";

const industries = [
  {
    title: "Chemical Processing",
    description:
      "We provide filtration solutions for process air and gas streams, helping industrial plants maintain equipment performance and reliable operations.",
    image: "/industry/image1.png",
    icon: "/icons/aeroplane.png",
    href: "/industry/transportation",
  },
  {
    title: "Power & HVDC",
    description:
      "We support power infrastructure with application-specific filtration for ventilation, cooling, and auxiliary systems, subject to equipment requirements.",
    image: "/industry/image2.png",
    icon: "/icons/resendital.png",
    href: "/industry/commercial",
  },
  {
    title: "Oil & Gas",
    description:
      "Our gas and process filtration options help manage contaminants in industrial gas streams and support dependable operations across oil and gas facilities.",
    image: "/industry/image3.jpg",
    icon: "/icons/data-center.png",
    href: "/industry/electronics",
  },
  {
    title: "HVAC & Air Treatment",
    description:
      "We offer air filtration and treatment solutions designed to improve indoor air quality, control airborne particles, and support efficient building operations.",
    image: "/industry/image4.jpg",
    icon: "/icons/school.png",
    href: "/industry/water",
  },
  {
    title: "Manufacturing & Engineering",
    description:
      "Our industrial filtration solutions help manage dust, fumes, and airborne contaminants across manufacturing processes and demanding production environments.",
    image: "/industry/image5.jpg",
    icon: "/icons/hospital.png",
    href: "/industry/healthcare",
  },
  {
    title: "Food & Pharmaceuticals",
    description:
      "We offer application-focused air, gas, and liquid filtration options to support cleanliness requirements and process consistency in regulated production environments.",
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
            Solutions For Every Industry
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-[family-name:var(--font-jakarta)] text-sm leading-relaxed text-gray-500 md:text-base">
            From chemical processing to power infrastructure, we support diverse operations with application-focused filtration products, dependable technical guidance, and solutions tailored to each facility’s needs.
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
                <h3 className="text-[12px] font-bold font-Montserrat uppercase text-black">
                  {item.title}
                </h3>
                <p className="mt-3 font-[family-name:var(--font-jakarta)] text-[13px] leading-relaxed text-gray-600">
                  {item.description}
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