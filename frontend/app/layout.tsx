import type { Metadata } from "next";
import { Suspense } from "react";
import { Montserrat, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import FloatingContact from "@/components/FloatingContact";
import Footer from "@/components/Footer";
import WelcomePopup from "@/components/WelcomePopup";

const montserrat = Montserrat({ subsets: ["latin"] });

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Thinkbotic Technology Pvt. Ltd.",
  description: "Air filter and color steel sandwich panel manufacturer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${montserrat.className} ${jakarta.variable}`}>
        <Suspense fallback={null}>
          <Navbar />
        </Suspense>
        <FloatingContact />
        {children}
        <Footer />
        <WelcomePopup />
      </body>
    </html>
  );
}