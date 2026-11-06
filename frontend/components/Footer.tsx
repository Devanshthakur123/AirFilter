import Image from "next/image";
import Link from "next/link";

const nav = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Products", href: "/products" },
  { name: "Contact Us", href: "/contact" },
];

const products = ["Product 1", "Product 1", "Product 1"];

const heading = "text-[20px] font-medium text-white lg:text-[1.45vw]";
const item =
  "text-[13px] font-semibold uppercase text-white hover:text-blue-300 lg:whitespace-nowrap lg:text-[0.9vw]";
// Address ke liye: nowrap nahi hai, taaki text neeche wrap ho
const addressItem =
  "text-[13px] font-semibold uppercase text-white break-words lg:text-[0.9vw]";
const list = "mt-6 flex flex-col gap-5 lg:mt-[2vw] lg:gap-[1.7vw]";

export default function Footer() {
  return (
    <footer className="bg-[#3a3a3a] text-white">
      <div className="grid gap-10 px-5 py-12 md:grid-cols-2 md:px-12 lg:grid-cols-[32.9vw_21vw_20.1vw_1fr] lg:gap-0 lg:py-[4vw] lg:pl-[4.7vw] lg:pr-[3vw]">
        {/* About */}
        <div>
          <Image
            src="/logo.png"
            alt="Thinkbotic"
            width={195}
            height={65}
            className="h-auto w-[130px] lg:w-[118px]"
        />
          <p className="mt-4 max-w-xs font-[family-name:var(--font-jakarta)] text-[12px] leading-relaxed text-white/90 lg:mt-[1.2vw] lg:max-w-[19vw] lg:text-[0.85vw]">
            Smart Robo Solution Delivers Advanced Robotic Automation And Spray
            Painting Solutions Engineered For Precision, Efficiency,
            Consistency, And Smarter Industrial Production.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className={heading}>Navigation</h3>
          <ul className={list}>
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={item}>
                  {n.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Products */}
        <div>
          <h3 className={heading}>Products</h3>
          <ul className={list}>
            {products.map((p, i) => (
              <li key={i}>
                <Link href="/products" className={item}>
                  {p}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="min-w-0">
          <h3 className={heading}>Contact</h3>
          <ul className="mt-6 flex flex-col gap-4 lg:mt-[2vw] lg:gap-[1vw]">
            <li className={item}>📞 +91 9743877433</li>
            <li className={item}>✉️ thinkboticm@gmail.com</li>
            <li className={addressItem}>
              📍 3rd Floor, E-14, Block E, Noida Sector 3, Noida, Uttar Pradesh
              201301
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/20">
        <div className="flex flex-col items-center justify-between gap-2 px-5 py-4 font-[family-name:var(--font-jakarta)] text-[12px] text-white md:flex-row md:px-12 lg:px-[4.7vw] lg:py-[1.3vw] lg:text-[0.85vw]">
          <p>All Rights Reserved For @ Air Filter</p>
          <Link href="/privacy">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}