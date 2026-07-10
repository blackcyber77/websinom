import Link from "next/link";
import { Camera, Globe, MapPin, Phone, Clock } from "lucide-react";
import { SECTION_PADDING } from "@/lib/theme";

export default function Footer() {
  return (
    <footer className="bg-primary text-secondary">
      <div className={`${SECTION_PADDING.x} py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8`}>
        {/* Brand & Socials */}
        <div className="flex flex-col space-y-4 md:col-span-5 lg:col-span-4">
          <h2 className="font-playfair text-2xl font-bold text-white">Sinom Coffee & Space</h2>
          <p className="font-lato text-secondary-dark max-w-sm leading-relaxed">
            Menyajikan pengalaman ngopi terbaik dengan suasana ruang yang nyaman dan elegan, cocok untuk bekerja maupun bersantai.
          </p>
          <div className="flex space-x-2 pt-2">
              <Link href="#" className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-neutral-400 hover:bg-accent hover:text-white transition-all duration-300">
                <Globe size={20} />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-neutral-400 hover:bg-accent hover:text-white transition-all duration-300">
                <Camera size={20} />
              </Link>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col space-y-2 md:col-span-3 lg:col-span-4 lg:pl-12">
          <h3 className="font-playfair text-xl font-bold text-white mb-2">Navigasi</h3>
          <Link href="/" className="font-lato min-h-[44px] flex items-center hover:text-accent transition-colors w-fit">Home</Link>
          <Link href="/menu" className="font-lato min-h-[44px] flex items-center hover:text-accent transition-colors w-fit">Menu</Link>
          <Link href="/galeri" className="font-lato min-h-[44px] flex items-center hover:text-accent transition-colors w-fit">Galeri</Link>
          <Link href="/lokasi" className="font-lato min-h-[44px] flex items-center hover:text-accent transition-colors w-fit">Lokasi & Kontak</Link>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col space-y-4 md:col-span-4 lg:col-span-4">
          <h3 className="font-playfair text-xl font-bold text-white mb-2">Hubungi Kami</h3>
          <div className="flex items-start space-x-3">
            <MapPin className="shrink-0 mt-1" size={20} />
            <p className="font-lato text-secondary-dark leading-relaxed">
              Jl. Kopi Harum No. 123<br />
              Jakarta Selatan, 12345
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <Phone className="shrink-0" size={20} />
            <p className="font-lato text-secondary-dark">+62 812 3456 7890</p>
          </div>
          <div className="flex items-start space-x-3">
            <Clock className="shrink-0 mt-1" size={20} />
            <p className="font-lato text-secondary-dark leading-relaxed">
              Buka Setiap Hari<br />
              08:00 - 22:00 WIB
            </p>
          </div>
        </div>
      </div>
      
      {/* Copyright */}
      <div className="border-t border-primary-light">
        <div className={`${SECTION_PADDING.x} py-6 text-center md:text-left flex flex-col md:flex-row justify-between items-center`}>
          <p className="font-lato text-sm text-secondary-dark">
            &copy; {new Date().getFullYear()} Sinom Coffee & Space. All rights reserved.
          </p>
          <p className="font-lato text-sm text-secondary-dark mt-2 md:mt-0">
            Didesain dengan hati.
          </p>
        </div>
      </div>
    </footer>
  );
}
