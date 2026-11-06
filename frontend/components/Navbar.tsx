// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { useEffect, useRef, useState } from "react";

// type SubItem = { name: string; href: string };
// type IndustryItem = { name: string; href: string; children?: SubItem[] };

// const links = [
//   { name: "Home", href: "/" },
//   { name: "Products", href: "/products" },
//   { name: "About Us", href: "/about" },
//   { name: "Blog", href: "/blog" },
//   { name: "Contact Us", href: "/contact" },
// ];

// // Yahan apne hisaab se items badlo
// const industryMenu: IndustryItem[] = [
//   {
//     name: "Electronics",
//     href: "/industry/electronics",
//     children: [
//       { name: "Data Centers/Telecom", href: "/industry/electronics/data-centers" },
//       { name: "Semiconductor Fabrication Facility", href: "/industry/electronics/semiconductor" },
//     ],
//   },
//   {
//     name: "Healthcare",
//     href: "/industry/healthcare",
//     children: [
//       { name: "Hospitals", href: "/industry/healthcare/hospitals" },
//       { name: "Pharmaceutical", href: "/industry/healthcare/pharmaceutical" },
//     ],
//   },
//   {
//     name: "Commercial/Residential",
//     href: "/industry/commercial",
//     children: [
//       { name: "Office Buildings", href: "/industry/commercial/offices" },
//       { name: "Residential", href: "/industry/commercial/residential" },
//     ],
//   },
//   {
//     name: "Industrial/Transportation",
//     href: "/industry/transportation",
//     children: [
//       { name: "Airports", href: "/industry/transportation/airports" },
//       { name: "Manufacturing", href: "/industry/transportation/manufacturing" },
//     ],
//   },
//   { name: "Water/Wastewater", href: "/industry/water" },
// ];

// const topBarText =
//   "flex items-center gap-2 font-[family-name:var(--font-jakarta)] text-[12px] font-semibold leading-[24px] tracking-[0px]";

// export default function Navbar() {
//   const [open, setOpen] = useState(false); // mobile menu
//   const [industryOpen, setIndustryOpen] = useState(false); // desktop dropdown
//   const [activeSub, setActiveSub] = useState<number | null>(null); // kaunsa submenu khula hai
//   const [mobileIndustry, setMobileIndustry] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const industryRef = useRef<HTMLLIElement>(null);

//   // Bahar click karne pe dropdown band
//   useEffect(() => {
//     function handleClick(e: MouseEvent) {
//       if (industryRef.current && !industryRef.current.contains(e.target as Node)) {
//         setIndustryOpen(false);
//         setActiveSub(null);
//       }
//     }
//     document.addEventListener("mousedown", handleClick);
//     return () => document.removeEventListener("mousedown", handleClick);
//   }, []);

//   // Scroll karne pe header ko solid banao
//   useEffect(() => {
//     function handleScroll() {
//       setScrolled(window.scrollY > 50);
//     }
//     handleScroll();
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const solid = industryOpen || scrolled;
//   const barColor = solid ? "bg-[#0b1a33]" : "bg-white";

//   return (
//     <header
//       className={`fixed left-0 top-0 z-50 w-full transition-colors duration-300 ${
//         solid ? "bg-white text-[#0b1a33] shadow-md" : "text-white"
//       }`}
//     >
//       {/* Top bar */}
//       <div
//         className={`hidden items-center justify-between px-6 pb-4 pt-2 text-white md:flex ${
//           solid ? "bg-[#3B5998]" : "border-b border-white/25"
//         }`}
//       >
//         <span className="font-[family-name:var(--font-jakarta)] text-[14px] font-semibold leading-[24px]">
//           Thinkbotic Technology Pvt. Ltd.
//         </span>
//         <div className="flex gap-6">
//           <span className={topBarText}>
//             <Image src="/mail.png" alt="" width={16} height={16} />
//             +91 9743877433
//           </span>
//           <span className={topBarText}>
//             <Image src="/mail.png" alt="" width={16} height={16} />
//             thinkboticm@gmail.com
//           </span>
//         </div>
//       </div>

//       <nav className="flex items-center justify-between px-6 py-4 lg:py-0">
//         <Link href="/" className="lg:py-4">
//           <Image
//             src="/logo.png"
//             alt="Thinkbotic"
//             width={195}
//             height={65}
//             priority
//             className="h-auto w-[130px] md:w-[160px] lg:w-[195px]"
//           />
//         </Link>

//         {/* Desktop menu */}
//         <ul className="hidden items-stretch gap-2 self-stretch text-[15px] font-extrabold uppercase lg:flex">
//           <li className="flex items-center">
//             <Link href="/" className="px-4 hover:text-blue-400 focus:outline-none">
//               Home
//             </Link>
//           </li>

//           {/* Industry dropdown */}
//           <li ref={industryRef} className="relative flex">
//             <button
//               onClick={() => {
//                 setIndustryOpen(!industryOpen);
//                 setActiveSub(null);
//               }}
//               className={`flex h-full items-center px-4 font-[inherit] uppercase transition ${
//                 industryOpen ? "bg-[#3B5998] text-white" : "hover:text-blue-400"
//               }`}
//             >
//               Industry
//             </button>

//             {industryOpen && (
//               <ul className="absolute left-0 top-full w-[240px] border border-gray-200 bg-white text-[12px] font-semibold uppercase text-[#0b1a33] shadow-lg">
//                 {industryMenu.map((item, i) => (
//                   <li key={item.name} className="relative">
//                     <div
//                       className={`flex items-center justify-between ${
//                         activeSub === i ? "bg-[#3B5998] text-white" : "hover:bg-gray-100"
//                       }`}
//                     >
//                       <Link
//                         href={item.href}
//                         onClick={() => {
//                           setIndustryOpen(false);
//                           setActiveSub(null);
//                         }}
//                         className="flex-1 px-3 py-3"
//                       >
//                         {item.name}
//                       </Link>

//                       {item.children && (
//                         <button
//                           onClick={() => setActiveSub(activeSub === i ? null : i)}
//                           aria-label={`Open ${item.name} submenu`}
//                           className="px-3 py-3 text-[14px]"
//                         >
//                           ›
//                         </button>
//                       )}
//                     </div>

//                     {/* Submenu: sirf arrow click pe */}
//                     {item.children && activeSub === i && (
//                       <ul className="absolute left-full top-0 w-[200px] bg-[#dcdcdc] text-[12px] font-semibold uppercase text-[#0b1a33] shadow-lg">
//                         {item.children.map((c) => (
//                           <li key={c.name}>
//                             <Link
//                               href={c.href}
//                               onClick={() => {
//                                 setIndustryOpen(false);
//                                 setActiveSub(null);
//                               }}
//                               className="block px-4 py-3 hover:bg-[#3B5998] hover:text-white"
//                             >
//                               {c.name}
//                             </Link>
//                           </li>
//                         ))}
//                       </ul>
//                     )}
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </li>

//           {links
//             .filter((l) => l.name !== "Home")
//             .map((l) => (
//               <li key={l.href} className="flex items-center">
//                 <Link href={l.href} className="px-4 hover:text-blue-400 focus:outline-none">
//                   {l.name}
//                 </Link>
//               </li>
//             ))}
//         </ul>

//         <Link
//           href="/quote"
//           className="hidden rounded-[6px] bg-[#3B5998] px-[24px] py-[8.5px] text-[16px] font-semibold text-white transition hover:bg-[#2f4a82] lg:block"
//         >
//           Free Quote
//         </Link>

//         {/* Mobile button */}
//         <button
//           className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] lg:hidden"
//           onClick={() => setOpen(!open)}
//           aria-label="Menu"
//         >
//           <span className={`h-[2px] w-6 transition ${barColor} ${open ? "translate-y-[7px] rotate-45" : ""}`} />
//           <span className={`h-[2px] w-6 transition ${barColor} ${open ? "opacity-0" : ""}`} />
//           <span className={`h-[2px] w-6 transition ${barColor} ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
//         </button>
//       </nav>

//       {/* Mobile menu */}
//       {open && (
//         <ul className="flex max-h-[80vh] flex-col gap-4 overflow-y-auto bg-[#0b1a33] px-6 py-6 text-sm font-semibold uppercase text-white lg:hidden">
//           <li>
//             <Link href="/" onClick={() => setOpen(false)}>Home</Link>
//           </li>

//           <li>
//             <button
//               className="flex w-full items-center justify-between uppercase"
//               onClick={() => setMobileIndustry(!mobileIndustry)}
//             >
//               Industry <span>{mobileIndustry ? "−" : "+"}</span>
//             </button>
//             {mobileIndustry && (
//               <ul className="mt-3 flex flex-col gap-3 border-l border-white/30 pl-4 text-[13px] normal-case">
//                 {industryMenu.map((item) => (
//                   <li key={item.name}>
//                     <Link href={item.href} onClick={() => setOpen(false)}>
//                       {item.name}
//                     </Link>
//                     {item.children && (
//                       <ul className="mt-2 flex flex-col gap-2 pl-3 text-white/70">
//                         {item.children.map((c) => (
//                           <li key={c.name}>
//                             <Link href={c.href} onClick={() => setOpen(false)}>
//                               {c.name}
//                             </Link>
//                           </li>
//                         ))}
//                       </ul>
//                     )}
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </li>

//           {links
//             .filter((l) => l.name !== "Home")
//             .map((l) => (
//               <li key={l.href}>
//                 <Link href={l.href} onClick={() => setOpen(false)}>{l.name}</Link>
//               </li>
//             ))}

//           <li>
//             <Link
//               href="/quote"
//               onClick={() => setOpen(false)}
//               className="block rounded-[6px] bg-[#3B5998] px-[24px] py-[8.5px] text-center text-[16px] font-semibold"
//             >
//               Free Quote
//             </Link>
//           </li>
//         </ul>
//       )}
//     </header>
//   );
// }
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type SubItem = { name: string; href: string };
type IndustryItem = { name: string; href: string; children?: SubItem[] };

const links = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "About Us", href: "/about" },
  { name: "Blog", href: "/blog" },
  { name: "Contact Us", href: "/contact" },
];

// Yahan apne hisaab se items badlo
const industryMenu: IndustryItem[] = [
  {
    name: "Electronics",
    href: "/industry/electronics",
    children: [
      { name: "Data Centers/Telecom", href: "/industry/electronics/data-centers" },
      { name: "Semiconductor Fabrication Facility", href: "/industry/electronics/semiconductor" },
    ],
  },
  {
    name: "Healthcare",
    href: "/industry/healthcare",
    children: [
      { name: "Hospitals", href: "/industry/healthcare/hospitals" },
      { name: "Pharmaceutical", href: "/industry/healthcare/pharmaceutical" },
    ],
  },
  {
    name: "Commercial/Residential",
    href: "/industry/commercial",
    children: [
      { name: "Office Buildings", href: "/industry/commercial/offices" },
      { name: "Residential", href: "/industry/commercial/residential" },
    ],
  },
  {
    name: "Industrial/Transportation",
    href: "/industry/transportation",
    children: [
      { name: "Airports", href: "/industry/transportation/airports" },
      { name: "Manufacturing", href: "/industry/transportation/manufacturing" },
    ],
  },
  // { name: "Water/Wastewater", href: "/industry/water" },
];

const topBarText =
  "flex items-center gap-2 font-[family-name:var(--font-jakarta)] text-[12px] font-semibold leading-[24px] tracking-[0px]";

export default function Navbar() {
  const pathname = usePathname();
  const forceSolid = pathname.startsWith("/products/"); // detail page pe hamesha white

  const [open, setOpen] = useState(false); // mobile menu
  const [industryOpen, setIndustryOpen] = useState(false); // desktop dropdown
  const [activeSub, setActiveSub] = useState<number | null>(null); // kaunsa submenu khula hai
  const [mobileIndustry, setMobileIndustry] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const industryRef = useRef<HTMLLIElement>(null);

  // Bahar click karne pe dropdown band
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (industryRef.current && !industryRef.current.contains(e.target as Node)) {
        setIndustryOpen(false);
        setActiveSub(null);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Scroll karne pe header ko solid banao
  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 50);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const solid = industryOpen || scrolled || forceSolid;
  const barColor = solid ? "bg-[#0b1a33]" : "bg-white";

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-colors duration-300 ${
        solid ? "bg-white text-[#0b1a33] shadow-md" : "text-white"
      }`}
    >
      {/* Top bar */}
      <div
        className={`hidden items-center justify-between px-6 pb-4 pt-2 text-white md:flex ${
          solid ? "bg-[#3B5998]" : "border-b border-white/25"
        }`}
      >
        <span className="font-[family-name:var(--font-jakarta)] text-[14px] font-semibold leading-[24px]">
          Thinkbotic Technology Pvt. Ltd.
        </span>
        <div className="flex gap-6">
          <span className={topBarText}>
            <Image src="/mail.png" alt="" width={16} height={16} />
            +91 9743877433
          </span>
          <span className={topBarText}>
            <Image src="/mail.png" alt="" width={16} height={16} />
            thinkboticm@gmail.com
          </span>
        </div>
      </div>

      <nav className="flex items-center justify-between px-6 py-4 lg:py-0">
        <Link href="/" className="lg:py-2">
          <Image
            src="/logo.png"
            alt="Thinkbotic"
            width={195}
            height={65}
            priority
            className="h-auto w-[130px] md:w-[160px] lg:w-[195px]"
          />
        </Link>

        {/* Desktop menu */}
        <ul className="hidden items-stretch gap-2 self-stretch text-[15px] font-extrabold uppercase lg:flex">
          <li className="flex items-center">
            <Link href="/" className="px-4 hover:text-blue-400 focus:outline-none">
              Home
            </Link>
          </li>

          {/* Industry dropdown */}
          <li ref={industryRef} className="relative flex">
            <button
              onClick={() => {
                setIndustryOpen(!industryOpen);
                setActiveSub(null);
              }}
              className={`flex h-full items-center px-4 font-[inherit] uppercase transition ${
                industryOpen ? "bg-[#3B5998] text-white" : "hover:text-blue-400"
              }`}
            >
              Industry
            </button>

            {industryOpen && (
              <ul className="absolute left-0 top-full w-[240px] border border-gray-200 bg-white text-[12px] font-semibold uppercase text-[#0b1a33] shadow-lg">
                {industryMenu.map((item, i) => (
                  <li key={item.name} className="relative">
                    {item.children ? (
                      <button
                        type="button"
                        onClick={() => setActiveSub(activeSub === i ? null : i)}
                        className={`flex w-full items-center justify-between px-3 py-3 text-left uppercase ${
                          activeSub === i ? "bg-[#3B5998] text-white" : "hover:bg-gray-100"
                        }`}
                      >
                        <span>{item.name}</span>
                        <span className="text-[14px]">›</span>
                      </button>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={() => {
                          setIndustryOpen(false);
                          setActiveSub(null);
                        }}
                        className="block px-3 py-3 hover:bg-gray-100"
                      >
                        {item.name}
                      </Link>
                    )}

                    {item.children && activeSub === i && (
                      <ul className="absolute left-full top-0 w-[200px] bg-[#dcdcdc] text-[12px] font-semibold uppercase text-[#0b1a33] shadow-lg">
                        {item.children.map((c) => (
                          <li key={c.name}>
                            <Link
                              href={c.href}
                              onClick={() => {
                                setIndustryOpen(false);
                                setActiveSub(null);
                              }}
                              className="block px-4 py-3 hover:bg-[#3B5998] hover:text-white"
                            >
                              {c.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </li>

          {links
            .filter((l) => l.name !== "Home")
            .map((l) => (
              <li key={l.href} className="flex items-center">
                <Link href={l.href} className="px-4 hover:text-blue-400 focus:outline-none">
                  {l.name}
                </Link>
              </li>
            ))}
        </ul>

        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("open-quote-popup"))}
          className="hidden rounded-[6px] bg-[#3B5998] px-[24px] py-[8.5px] text-[16px] font-semibold text-white transition hover:bg-[#2f4a82] lg:block"
        >
          Free Quote
        </button>

        {/* Mobile button */}
        <button
          className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <span className={`h-[2px] w-6 transition ${barColor} ${open ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`h-[2px] w-6 transition ${barColor} ${open ? "opacity-0" : ""}`} />
          <span className={`h-[2px] w-6 transition ${barColor} ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <ul className="flex max-h-[80vh] flex-col gap-4 overflow-y-auto bg-[#0b1a33] px-6 py-6 text-sm font-semibold uppercase text-white lg:hidden">
          <li>
            <Link href="/" onClick={() => setOpen(false)}>Home</Link>
          </li>

          <li>
            <button
              className="flex w-full items-center justify-between uppercase"
              onClick={() => setMobileIndustry(!mobileIndustry)}
            >
              Industry <span>{mobileIndustry ? "−" : "+"}</span>
            </button>
            {mobileIndustry && (
              <ul className="mt-3 flex flex-col gap-3 border-l border-white/30 pl-4 text-[13px] normal-case">
                {industryMenu.map((item) => (
                  <li key={item.name}>
                    {item.children ? (
                      <span className="font-semibold">{item.name}</span>
                    ) : (
                      <Link href={item.href} onClick={() => setOpen(false)}>
                        {item.name}
                      </Link>
                    )}
                    {item.children && (
                      <ul className="mt-2 flex flex-col gap-2 pl-3 text-white/70">
                        {item.children.map((c) => (
                          <li key={c.name}>
                            <Link href={c.href} onClick={() => setOpen(false)}>
                              {c.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </li>

          {links
            .filter((l) => l.name !== "Home")
            .map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)}>{l.name}</Link>
              </li>
            ))}

          <li>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                window.dispatchEvent(new Event("open-quote-popup"));
              }}
              className="block w-full rounded-[6px] bg-[#3B5998] px-[24px] py-[8.5px] text-center text-[16px] font-semibold"
            >
              Free Quote
            </button>
          </li>
        </ul>
      )}
    </header>
  );
}