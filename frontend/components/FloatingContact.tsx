import Image from "next/image";

export default function FloatingContact() {
  return (
    <div className="fixed right-0 top-1/2 z-50 hidden -translate-y-1/2 flex-col md:flex">
      {/* Contact */}
      <a
        href="tel:+919743877433"
        className="flex h-[149px] w-[50px] flex-col items-center justify-center gap-3 rounded-tl-lg bg-[#353535] text-sm font-bold text-white"
      >
        <Image src="/callend.png" alt="Phone" width={16} height={16} />
        <span className="[writing-mode:vertical-rl]">CONTACT</span>
      </a>

      {/* Mail */}
      <a
        href="mailto:thinkboticm@gmail.com"
        className="flex h-[50px] w-[50px] items-center justify-center bg-[#3B5998]"
      >
        <Image src="/messageicon.png" alt="Mail" width={24} height={24} />
      </a>

      {/* WhatsApp */}
      <a
        href="https://wa.me/919743877433"
        target="_blank"
        className="flex h-[50px] w-[50px] items-center justify-center rounded-bl-lg bg-[#3B5998]"
      >
        <Image src="/whatsicon.png" alt="WhatsApp" width={24} height={24} />
      </a>
    </div>
  );
}