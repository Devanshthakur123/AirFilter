import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center bg-[#0b1a33] lg:h-[50vw] lg:min-h-0">
      <Image
        src="/hero.png"
        alt="Factory"
        fill
        priority
        className="object-cover object-[80%_center]"
      />

      {/* Left dark, right halka overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b1a33]/75 via-[#0b1a33]/45 to-[#0b1a33]/10" />

      <div className="relative z-10 w-full px-5 pt-28 md:px-12 lg:px-[4vw] lg:pt-[7vw]">
        <h1 className="text-3xl font-bold uppercase leading-tight tracking-[-0.025em] text-white sm:text-4xl md:text-5xl lg:text-[5vw] lg:leading-[1.1]">
          Filtration Solutions Across Industries
        </h1>

        <div className="my-5 h-[3px] w-16 bg-white lg:my-[2vw] lg:h-[0.25vw] lg:w-[5vw]" />

        <p className="max-w-2xl font-medium text-base leading-relaxed text-white/90 md:text-lg lg:max-w-[68%] lg:text-[1.35vw]">
          We deliver dependable filtration and air treatment solutions designed to help industrial facilities protect equipment, improve process reliability, and maintain cleaner operating environments across demanding applications.							
        </p>

        <Link
          href="/contact"
          className="mt-8 inline-block rounded bg-[#3f5aa8] px-6 py-3 font-Plus Jakarta Sans font-semibold text-#FFFFFF transition hover:bg-[#344b8c] lg:mt-[2.5vw] lg:px-[2vw] lg:py-[0.9vw] lg:text-[1.1vw]"
        >
          Learn More →
        </Link>
      </div>
    </section>
  );
}