import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
  variable: "--font-lato",
});

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";



export const metadata: Metadata = {
  title: "Sinom Coffee & Space",
  description: "Elegant coffee shop and space in town",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${playfair.variable} ${lato.variable} font-sans overflow-x-hidden bg-white text-neutral-900`}>
        <Navbar />
        <main className="flex-grow w-full overflow-hidden">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
