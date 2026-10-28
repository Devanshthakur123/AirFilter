import Image from "next/image";

type Props = {
  title: string;
  text: string;
  image: string;
};

export default function PageBanner({ title, text, image }: Props) {
  return (
    <section className="relative flex min-h-[340px] items-center justify-center bg-[#0b1a33] lg:h-[24vw] lg:min-h-0">
      <Image
        src={image}
        alt={title}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-[#0b1a33]/20" />

      <div className="relative z-10 px-5 pt-28 text-center md:px-12 lg:pt-[8vw]">
        <h1 className="text-3xl font-bold uppercase text-white sm:text-4xl lg:text-[3vw]">
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-3xl font-[family-name:var(--font-jakarta)] text-sm leading-relaxed text-white/90 md:text-base lg:mt-[1.2vw] lg:max-w-[48vw] lg:text-[1.35vw]">
          {text}
        </p>
      </div>
    </section>
  );
}