"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { SECTION_PADDING } from "@/lib/theme";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Menu", href: "/menu" },
  { name: "Galeri", href: "/galeri" },
  { name: "Lokasi", href: "/lokasi" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    // Check initial scroll position
    handleScroll();
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHomePage = pathname === "/";
  const showSolidNav = !isHomePage || isScrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        showSolidNav ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className={`flex items-center justify-between h-20 ${SECTION_PADDING.x}`}>
        {/* Logo */}
        <Link href="/" className={`font-playfair text-2xl font-bold transition-colors ${showSolidNav ? "text-primary" : "text-primary md:text-white"}`}>
          Sinom
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-lato text-sm uppercase tracking-wider transition-colors hover:text-accent ${
                  isActive 
                    ? "text-accent font-bold" 
                    : showSolidNav ? "text-neutral-800" : "text-white"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className={`md:hidden p-2 -mr-2 flex items-center justify-center min-h-[44px] min-w-[44px] transition-colors ${
            showSolidNav ? "text-primary" : "text-white"
          }`}
          onClick={() => setIsMobileMenuOpen(true)}
          aria-label="Buka menu navigasi"
        >
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Overlay Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-neutral-900/60 backdrop-blur-sm z-40 md:hidden"
              aria-hidden="true"
            />

            {/* Slide-in Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-3/4 max-w-sm bg-white z-50 shadow-2xl flex flex-col md:hidden"
            >
              <div className="flex justify-end p-6">
                <button
                  className="p-2 -mr-2 flex items-center justify-center min-h-[44px] min-w-[44px] text-primary hover:text-accent transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Tutup menu navigasi"
                >
                  <X size={28} />
                </button>
              </div>

              <nav className="flex flex-col items-center space-y-6 mt-12 px-6">
                {NAV_LINKS.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`font-playfair text-2xl min-h-[44px] flex items-center w-full justify-center ${
                        isActive ? "text-accent font-bold" : "text-primary"
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
